// Public #325 (original #2128 e5784ceb): node --test tools/squirrellifetest.mjs
// The original's pure tests for src/squirrellife.js (seasons, tail, scan head, eating paws) plus the public consumers: the ambient brain's
// seasonal ground pauses, the joints and the real Squirrels host. No browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { SQUIRRELS as C, SQUIRREL_LIFE as L, SEASON } from '../src/config.js';
import { SquirrelBrain } from '../src/squirrelbrain.js';
import { squirrelSeason, seasonLife, tailWave, scanHead, eatPaws, TAIL_JOINTS } from '../src/squirrellife.js';
import { squirrelFigure, squirrelGeometry } from '../src/squirrelmodel.js';
import { Squirrels } from '../src/squirrels.js';

const rng = (seed) => () => ((seed = seed * 16807 % 2147483647) / 2147483647);
const trees = Array.from({ length: 4 }, (_, i) => ({ x: i * 6, z: 0, y: 0, cy: 5, r: 2, g: 'river', near: [(i + 1) % 4] }));
const env = (seed, month) => ({ trees, ground: () => 0, walkable: () => true, rnd: rng(seed), player: { x: 500, z: 500 }, month: month == null ? undefined : () => month });
const GROUND = ['forage', 'search', 'scan', 'eat', 'bury', 'dig'];
/** One squirrel kept on the ground for `seconds`: what it did (state counts, entries). */
const life = (seed, month, seconds = 1800) => {
  const e = env(seed, month), b = new SquirrelBrain(C.animals[0], e, 0), seen = {}, log = [];
  let last = '', yOff = 0, riseScan = 0;
  for (let t = 0; t < seconds; t += 0.1) {
    if (!GROUND.includes(b.state)) { Object.assign(b, { x: b.tr.x, z: b.tr.z, y: 0, pitch: 0 }); b.left = 1e9; b.pickGoal(); }
    b.update(0.1);
    if (b.state === 'scan') { yOff = Math.max(yOff, Math.abs(b.y)); riseScan = Math.max(riseScan, b.rise); }
    if (b.state !== last) { seen[b.state] = (seen[b.state] ?? 0) + 1; last = b.state; log.push(b.state); }
  }
  return { seen, log, yOff, riseScan, b };
};

test('#2128: seasons: autumn buries, winter digs up, summer keeps the old cache chance', () => {
  assert.equal(squirrelSeason(10), 'autumn'); assert.equal(squirrelSeason(3), 'winter'); assert.equal(squirrelSeason(7), 'summer'); assert.equal(squirrelSeason(4), 'spring');
  assert.equal(seasonLife(7).bury, 0.4, 'summer = the original\'s old all-year chance');
  assert.equal(seasonLife(0).bury, 0.4, 'no month: summer');
  assert.ok(seasonLife(10).bury > seasonLife(7).bury && seasonLife(7).bury > seasonLife(3).bury, 'autumn buries most, winter least');
  assert.ok(seasonLife(3).dig > seasonLife(4).dig && seasonLife(10).dig === 0 && seasonLife(7).dig === 0, 'digging up is a winter / early-spring thing');
  for (const m of SEASON.snowMonths) assert.equal(squirrelSeason(m), 'winter', 'the snow months count as winter (hidden there anyway)');
});

test('#325: the public brain\'s ground pauses per season: autumn buries, winter digs then eats, everybody scans sitting up', () => {
  const autumn = life(5, 10), winter = life(5, 3), summer = life(5, 7);
  const finds = (r) => r.log.filter((s, i) => (s === 'bury' || s === 'eat') && r.log[i - 1] === 'forage');
  const buryRate = (r) => { const f = finds(r); return f.filter((s) => s === 'bury').length / Math.max(1, f.length); };
  assert.ok(finds(autumn).length >= 20 && finds(winter).length >= 20, 'it finds something now and then');
  assert.ok(buryRate(autumn) > 0.6, `autumn: most finds buried (${buryRate(autumn).toFixed(2)})`);
  assert.ok(buryRate(winter) < 0.25, `winter: finds eaten (${buryRate(winter).toFixed(2)})`);
  assert.ok(buryRate(autumn) > buryRate(summer) && buryRate(summer) > buryRate(winter), 'summer in between');
  const digs = (r) => r.log.filter((s, i) => s === 'dig' && r.log[i - 1] === 'forage').length;
  assert.ok(digs(winter) >= 3 && digs(autumn) === 0 && digs(summer) === 0, `winter stops to dig (${digs(winter)}), autumn/summer do not`);
  assert.ok(winter.log.some((s, i) => s === 'eat' && winter.log[i - 1] === 'dig'), 'and eats what it dug up');
  for (const r of [autumn, winter, summer]) assert.ok((r.seen.scan ?? 0) >= 5, `stops to scan (${r.seen.scan})`);
  assert.equal(winter.yOff, 0, 'scans on the ground'); assert.ok(winter.riseScan > 0.99, 'sat right up');
  assert.deepEqual(life(5, 10, 600).log, life(5, 10, 600).log, 'deterministic');
  // pauses keep the old passive escape: a visitor close by sends it up a tree from any of them
  for (const st of ['scan', 'eat', 'bury', 'dig']) {
    const e = env(2, 10), b = new SquirrelBrain(C.animals[0], e, 0); Object.assign(b, { x: 1, z: 1, y: 0, left: 99 }); b.goal = { x: 2, z: 2 }; b.set(st, 2); b.rise = 1; b.pitch = -0.4;
    e.player.x = 1.5; e.player.z = 1.2; b.update(0.05); assert.ok(['flee', 'search'].includes(b.state), st); assert.equal(b.pitch, 0); assert.equal(b.rise, 0);
  }
});

test('#2128: scan sits right up and goes back to the same forage goal; bury/dig nose down, eat sits up', () => {
  const e = env(9, 7), b = new SquirrelBrain(C.animals[0], e, 0);
  Object.assign(b, { x: 0, z: 0, y: 0 }); b.left = 30; b.pickGoal(); const goal = { ...b.goal }, left = b.left; b.set('scan', 2);
  for (let i = 0; i < 6; i++) b.update(0.1);
  assert.equal(b.state, 'scan'); assert.ok(b.rise > 0.9 && b.run === 0, 'sat up, still');
  for (let i = 0; i < 50 && b.state === 'scan'; i++) b.update(0.1);
  assert.equal(b.state, 'forage'); assert.deepEqual(b.goal, goal); assert.ok(b.left <= left);
  b.set('dig', 2); let minP = 0; for (let i = 0; i < 15; i++) { b.update(0.1); minP = Math.min(minP, b.pitch); }
  assert.ok(minP < -0.4 && b.rise === 0, 'nose down, scrabbling');
  for (let i = 0; i < 20 && b.state === 'dig'; i++) b.update(0.1);
  assert.equal(b.state, 'eat'); assert.equal(b.rise, 1); assert.equal(b.pitch, 0);
});

test('#2128: the tail moves in a bounded S, swings against the hops, opens in a leap and is deterministic', () => {
  const out = [], M = L.tail.max; let n = 0;
  for (let t = 0; t < 20; t += 0.037) for (const run of [0, 0.5, 1]) for (const leap of [null, 0, 0.5, 1]) for (const wind of [-1, 0, 1]) {
    tailWave(out, { t, phase: 1.3, run, hop: t * 28, leap, rise: (t % 3) / 3, wind });
    assert.equal(out.length, TAIL_JOINTS);
    for (const o of out) { assert.ok(Math.abs(o.x) <= M + 1e-12 && Math.abs(o.y) <= M + 1e-12, 'bounded'); assert.ok(Number.isFinite(o.x) && Number.isFinite(o.y)); n++; }
  }
  assert.ok(n > 10000);
  let s = 0, k = 0; for (let t = 0; t < 10; t += 0.1, k++) { tailWave(out, { t }); for (let j = 1; j < TAIL_JOINTS; j++) if (Math.sign(out[j].x) !== Math.sign(out[j - 1].x)) { s++; break; } }
  assert.ok(s / k > 0.6, `S-shaped (${(s / k).toFixed(2)})`);
  let c = 0; for (let h = 0; h < 2 * Math.PI; h += 0.1) { tailWave(out, { t: 0, run: 1, hop: h }); const r = tailWave([], { t: 0, run: 0, hop: h }); c += (out[0].x - r[0].x) * Math.sin(h); }
  assert.ok(c < -0.5, `counter-swing ${c.toFixed(2)}`);
  const mean = (a) => a.reduce((v, o) => v + o.x, 0) / a.length;
  assert.ok(mean(tailWave([], { t: 0, leap: 0.5 })) < mean(tailWave([], { t: 0 })) - 0.1, 'opens in a leap');
  assert.ok(mean(tailWave([], { t: 0, rise: 1 })) > mean(tailWave([], { t: 0 })), 'curls tighter sitting up');
  assert.deepEqual(tailWave([], { t: 3.3, phase: 2, run: 0.7, hop: 5, leap: 0.2, rise: 0.4, wind: 0.6 }), tailWave([], { t: 3.3, phase: 2, run: 0.7, hop: 5, leap: 0.2, rise: 0.4, wind: 0.6 }));
});

test('#2128: the scanning head holds still and snaps (jerky), within bounds; eating paws are bounded', () => {
  let moving = 0, steps = 0, jumps = 0; const dt = 1 / 120;
  for (let seed = 0; seed < 20; seed++) {
    let prev = scanHead(0, seed);
    assert.deepEqual(prev, { yaw: 0, pitch: 0 }, 'starts looking ahead');
    for (let t = dt; t < 4; t += dt) {
      const h = scanHead(t, seed); assert.ok(Math.abs(h.yaw) <= L.scan.yaw && Math.abs(h.pitch) <= L.scan.pitch);
      const d = Math.hypot(h.yaw - prev.yaw, h.pitch - prev.pitch); if (d > 1e-9) moving++; if (d / dt > 4) jumps++; steps++; prev = h;
    }
    assert.deepEqual(scanHead(1.234, seed), scanHead(1.234, seed), 'deterministic');
  }
  assert.ok(moving / steps < 0.3, `mostly still holds (${(moving / steps).toFixed(2)} of the time moving)`);
  assert.ok(jumps > 50, 'the moves are quick snaps');
  for (let t = 0; t < 5; t += 0.01) { const e = eatPaws(t, 3); for (const v of Object.values(e)) assert.ok(Number.isFinite(v) && Math.abs(v) < 2.5); }
});

test('#397: Foundry\'s squirrel has every joint the life details turn, stands on the ground near and far, and keeps its colours', () => {
  const { bones, root } = squirrelFigure(C.animals[0]); root.updateMatrixWorld(true);
  for (const n of ['Head', 'Forearm_L', 'Forearm_R', 'Paw_L', 'Paw_R', 'Tail_0', 'Tail_1', 'Tail_2', 'Tail_3', 'Tail_4', 'Tail_5', 'Tail_Tip']) assert.ok(bones['Joint_' + n]?.isBone, n);
  // +x curls the tail forward over the back: the tip goes forward (+z)
  const tip = () => { root.updateMatrixWorld(true); return bones.Joint_Tail_Tip.getWorldPosition(new THREE.Vector3()).z; }, before = tip();
  bones.Joint_Tail_2.rotateX(0.25); assert.ok(tip() > before, 'curls forward');
  for (const far of [false, true]) {
    const looks = C.animals.map((a) => squirrelGeometry(a, far)), lowest = looks.map((g) => { g.computeBoundingBox(); return g.boundingBox.min.y; });
    assert.ok(lowest.every((y) => Math.abs(y) < 0.01), `feet at ${lowest}`); assert.equal(looks[0], looks[3], 'the same look is shared'); assert.equal(new Set(looks).size, 3);
    assert.ok(looks[0].index.count / 3 < (far ? 3000 : 12000), `${looks[0].index.count / 3} triangles`);
  }
  assert.notEqual(squirrelGeometry(C.animals[0], false, true), squirrelGeometry(C.animals[0]), 'a winter coat of its own');
});

test('#325: the real Squirrels host: the joints per state, sitting up, the month tilts the brain, still passive', () => {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(), feet = [{ x: -150, z: 215, y: 0 }], crowns = [{ x: -150, z: 215, y: 5, r: 2 }];
  const s = new Squirrels({ scene, camera, feet, crowns, southFeet: [], ground: () => 0, rnd: rng(4) }); s.winter = false; s.month = 10;
  const a = s.animals[0], b = a.brain; assert.equal(b.life(), seasonLife(10));
  camera.position.set(-150, 1.6, 226); // (within drawDist, beyond its shy distance)
  const drawsBefore = scene.children.length;
  Object.assign(b, { x: -150, z: 216, y: 0 }); b.goal = { x: -149, z: 217 }; b.left = 99;
  const run = (st, n = 30) => { b.set(st, 99); if (st === 'eat') b.rise = 1; for (let i = 0; i < n; i++) s.update(1 / 30); };
  const paw = () => { a.group.updateMatrixWorld(true); return a.bones.Joint_Paw_L.getWorldPosition(new THREE.Vector3()); }, head = () => a.bones.Joint_Head.getWorldPosition(new THREE.Vector3());
  run('eat'); const up = paw(); assert.ok(up.distanceTo(head()) < 0.14 * a.spec.scale, `paws at the mouth (${up.distanceTo(head())})`);
  assert.ok(Math.abs(a.group.rotation.x + 1.05) < 1e-9, 'sat right up on the haunches');
  assert.ok(a.food.visible && a.food.getWorldPosition(new THREE.Vector3()).distanceTo(up) < 0.05 * a.spec.scale, 'a morsel between the paws');
  run('scan', 60); assert.ok(b.rise > 0.99); assert.ok(!a.food.visible, 'nothing in them');
  const turns = []; for (let i = 0; i < 90; i++) { s.update(1 / 30); turns.push(a.bones.Joint_Head.quaternion.y); }
  assert.ok(Math.max(...turns) - Math.min(...turns) > 0.1 && turns.every((v) => Math.abs(v) < 0.6), 'the head snaps round');
  run('dig', 5); assert.ok(a.group.rotation.x > 0.3, 'nose down'); assert.ok(!a.food.visible);
  for (let i = 0; i < 300; i++) s.update(1 / 30); // the joints' turns never pile up
  for (const [bone, q] of a.rest) assert.ok(bone.quaternion.angleTo(q) < 1.2, bone.name);
  assert.equal(scene.children.length, drawsBefore, 'no new objects');
  for (const n of ['squirrels', 'squirrelbrain', 'squirrelhabitat', 'squirrelmodel', 'squirrellife'])
    assert.ok(!/NutField|holdable|pingping|audio|sfx|squirrelsync|localStorage|sessionStorage|WebSocket|fetch\(|targets\(|pickable|onFeed|hasNut/.test(readFileSync(`src/${n}.js`, 'utf8')), n);
});
