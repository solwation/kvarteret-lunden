// Public #322: node --test tools/catlifetest.mjs  (living outdoor cats, original #2125 6bbfb282: the pure catlife.js tests unchanged, then
// the public's own consumers: the puppet on Foundry's cat (#399), the loop/exploration rest clock and passive-only use)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { CAT_LIFE as L, CAT_MODEL as M, OUTDOOR_CATS as C } from '../src/config.js';
import { sitChoice, groomKind, TailMotion, earYaw, earTwitch, stretchPose, bumps, moodOf, seedOf, approach } from '../src/catlife.js';
import { CatPuppet } from '../src/catpuppet.js';
import { figurePose } from '../src/catfigure.js';
import { OutdoorCats } from '../src/outdoorcats.js';

const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

test('sitting: the first block grooms, later blocks follow the weights, the same seed and clock give the same choice', () => {
  assert.equal(L.sit.block % 6, 0, 'blocks start at the beginning of a washing cycle');
  for (const seed of [1, 77, seedOf('public-cat-0')]) for (const t of [0, 3, L.sit.block - 0.01]) assert.equal(sitChoice(seed, t), 'groom');
  const n = { groom: 0, wrap: 0, look: 0 }, N = 6000, w = L.sit.weights, sum = w.groom + w.wrap + w.look;
  for (let b = 1; b <= N; b++) { const c = sitChoice(1234, b * L.sit.block + 1); n[c]++; assert.equal(c, sitChoice(1234, b * L.sit.block + L.sit.block - 0.5)); }
  for (const k in n) assert.ok(Math.abs(n[k] / N - w[k] / sum) < 0.03, `${k} ${n[k] / N}`);
  assert.notDeepEqual([...Array(30)].map((_, b) => sitChoice(1, (b + 1) * L.sit.block)), [...Array(30)].map((_, b) => sitChoice(2, (b + 1) * L.sit.block)), 'cats differ');
  assert.equal(groomKind(5, 1), 'face', 'the first washing cycle is the face, as before');
  let flank = 0; for (let c = 1; c <= 4000; c++) flank += groomKind(5, c * 6 + 1) === 'flank';
  assert.ok(Math.abs(flank / 4000 - L.sit.flank) < 0.03);
});

test('tail: bounded for any input, deterministic, trails a turn and settles', () => {
  const r = rng(9), a = new TailMotion(42), b = new TailMotion(42);
  let t = 0;
  for (let i = 0; i < 20000; i++) {
    const dt = [r() * 0.05, 0, 1e6, NaN, -1, r() * 0.5][i % 6], turn = [(r() - 0.5) * 40, Infinity, NaN, 1e9][i % 4];
    const mood = Object.keys(L.tail.moods)[i % 7];
    t += Number.isFinite(dt) && dt > 0 ? Math.min(dt, 1) : 0;
    a.step(dt, { turn, mood, t }); b.step(dt, { turn, mood, t });
    for (const v of [a.bend, a.lift, a.x, a.v]) assert.ok(Number.isFinite(v));
    assert.ok(Math.abs(a.bend) <= L.tail.max + 1e-12 && Math.abs(a.lift) <= L.tail.maxLift + 1e-12);
    assert.equal(a.bend, b.bend); assert.equal(a.lift, b.lift);
  }
  // turning left (+yaw rate) swings the tail out the other way; it settles once the turn stops (asleep: hardly any flicks)
  const s = new TailMotion(3);
  for (let i = 0; i < 60; i++) s.step(1 / 60, { turn: 2, mood: 'sleep', t: 0 });
  assert.ok(s.x < -0.2, `trails ${s.x}`);
  for (let i = 0; i < 240; i++) s.step(1 / 60, { turn: 0, mood: 'sleep', t: 0 });
  assert.ok(Math.abs(s.x) < 0.02, `settles ${s.x}`);
  // mood flicks: a pure function of the clock, more often when cross than calm, none before the clock starts
  const count = (mood) => { let k = 0, was = 0; const M = L.tail.moods[mood]; for (let i = 1; i < 60000; i++) { const v = bumps(7, i / 100, M.rate, M.len) !== 0; if (v && !was) k++; was = v; } return k; };
  assert.ok(count('cross') > 4 * count('calm') && count('calm') > 0);
  assert.equal(bumps(7, 0, 1, 0.3), 0); assert.equal(bumps(7, 12.3, 1, 0.3), bumps(7, 12.3, 1, 0.3));
  assert.equal(moodOf('creep'), 'stalk'); assert.equal(moodOf('flee'), 'cross'); assert.equal(moodOf('look'), 'calm');
});

test('ears: towards the stimulus, bounded, twitches bounded and pure', () => {
  for (let a = -10; a <= 10; a += 0.01) for (const s of [-1, 1]) {
    const y = earYaw(a, s); assert.ok(Math.abs(y) <= L.ears.max + 1e-12);
    const rel = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(rel) > 0.05 && Math.abs(rel) < 3) assert.equal(Math.sign(y), Math.sign(rel), 'turns towards it');
    const tw = earTwitch(11, s, a + 10); assert.ok(Math.abs(tw) <= L.ears.twitchAmp + 1e-12); assert.equal(tw, earTwitch(11, s, a + 10));
  }
  for (const v of [null, NaN, Infinity]) assert.equal(earYaw(v, 1), 0);
  assert.equal(earTwitch(11, 1, 0), 0);
  assert.equal(approach(0, 5, 0.1), 0.1); assert.equal(approach(0, NaN, 0.1), 0);
  const ends = [stretchPose(0), stretchPose(1), stretchPose(-3), stretchPose(NaN)];
  for (const e of ends) assert.equal(e.k, 0);
  const mid = stretchPose(0.5); assert.equal(mid.k, 1); assert.ok(mid.bow === L.stretch.bow && mid.chest === L.stretch.chest);
});

const cats = (now) => new OutdoorCats({ scene: new THREE.Scene(), camera: new THREE.PerspectiveCamera(), ground: () => 0, now: () => now });

test('the public puppet: tail round its paws in a wrap block, ears twitch within bounds, the stretch bows it, sleep curls it up', () => {
  const p = new CatPuppet('grey', seedOf('public-cat-3'));
  let t0 = L.sit.block; while (sitChoice(p.lifeSeed, t0 + 1) !== 'wrap') t0 += L.sit.block;
  for (let i = 0; i < 90; i++) { p.atEase(); p.lifeT = t0 + i / 30; p.sitLook(p.lifeT, true); p.pose(1 / 30); }
  assert.ok(p.tailWrap > 0.99 && figurePose(p).wrap > 0.99, 'wrapped');
  let twitched = 0;
  for (let i = 0; i < 3000; i++) { p.atEase(); p.lifeT = 100 + i / 30; p.pose(1 / 30); for (const e of p.earCur) { assert.ok(Math.abs(e) <= L.ears.twitchAmp + 1e-9); twitched = Math.max(twitched, Math.abs(e)); } }
  assert.ok(twitched > 0.05, `ears twitch ${twitched}`);
  p.atEase(); p.wantStand = 1; p.pose(0); const up = figurePose(p); p.bow = stretchPose(0.5); const bowed = figurePose(p);
  assert.ok(up.chest === 1 && up.hips === 1 && bowed.chest < 0.3 && bowed.hips === 1, 'the chest goes down, the hips stay up');
  p.atEase(); p.shut = p.asleep = true; p.pose(0); const s = figurePose(p, p.figure); assert.ok(s.curl === 1 && s.eyes === 0 && s.hips === 0, 'curled up, eyes shut');
});

test('#399: every cat is a Foundry body of its own coat, made near the visitor, walking with its own steps', async () => {
  let t = C.epoch + 5000; const o = cats(t), c = o.cats[4]; o.now = () => t; o.nuzzle.next = Infinity; for (const b of o.cats) b.now = () => t;
  const near = (d) => { const s = c.scheduled(t); o.camera.position.set(s.x + d, 0.5, s.z); };
  near(C.drawDist + 20); o.update(); assert.ok(!c.group.visible && !Object.keys(c.p.figure.waiting).length, 'nothing is made far away');
  near(20); o.update(); await c.p.figure.want('distant'); assert.ok(c.group.visible && !c.p.figure.models.light, 'the lighter body at a distance');
  near(4); o.update(); await c.p.figure.want('light'); o.update();
  const f = c.p.figure, tris = (d) => f.models[d].meshes.reduce((n, m) => n + m.geometry.index.count / 3, 0);
  assert.equal(f.current, f.models.light); assert.ok(tris('distant') < tris('light') && tris('light') < 18000, `${tris('distant')} ${tris('light')}`);
  assert.ok(c.nuzzleShape.y > 0.15 && c.nuzzleShape.z > 0.1, JSON.stringify(c.nuzzleShape));
  while (!c.scheduled(t).walking) t += 1; near(4); o.update(); let phase = 0, last = null; const from = c.scheduled(t);
  for (let i = 0; i < 40; i++) { t += 0.05; near(4); o.update(); if (last != null) phase += (c.p.gaitPhase - last + 2 * Math.PI) % (2 * Math.PI); last = c.p.gaitPhase; }
  const to = c.scheduled(t); if (to.walking) assert.ok(phase > 2, `legs move with the way walked (${phase.toFixed(2)} rad over ${Math.hypot(to.x - from.x, to.z - from.z).toFixed(2)} m)`);
  assert.ok([...Object.values(f.pose)].every(Number.isFinite)); assert.ok(M.spare > 0);
  near(C.drawDist + 20); o.update(); assert.ok(!f.current && !Object.keys(f.models).length, 'let go again');
  assert.equal(new Set([...C.cats, ...C.loops].map((s) => s.fur)).size, 12, 'twelve coats');
});

test('the rest clock: a loop cat stretches in the last seconds of a long ground rest and walks on, never while walking', () => {
  const o = cats(C.epoch), c = o.cats[5];
  let stretched = 0, walkingStretch = 0, last = null;
  for (let T = 0; T < c.loop.period * 2; T += 0.25) {
    const s = c.scheduled(C.epoch + T - c.spec.phase);
    assert.ok(Number.isFinite(s.restDone) && s.restDone >= 0);
    if (s.walking) { assert.equal(s.restDone, 0); continue; }
    if (s.restLeft <= L.stretch.secs && s.restDone >= L.stretch.after) stretched++;
    last = s;
  }
  assert.ok(stretched > 10, `stretch samples ${stretched}`); assert.equal(walkingStretch, 0); assert.ok(last);
  const e = o.cats[0].scheduled(C.epoch + 3000);
  assert.ok(Number.isFinite(e.restDone) && (e.walking ? e.restDone === 0 : e.restDone === Math.max(0, e.elapsed)));
});

test('passive scenery only: the public consumers read no visitor, sound or prey stimulus', () => {
  for (const f of ['src/outdoorcats.js', 'src/catpuppet.js', 'src/catfigure.js', 'src/outdoorcatbrain.js'])
    assert.ok(!/earAt|\.hear\(|wantCrouch|sfx|fish|toy|onPet|localStorage/.test(readFileSync(f, 'utf8')), f);
  assert.equal(moodOf('nuzzle'), 'happy'); assert.equal(moodOf('wash'), 'calm'); assert.equal(moodOf('sleep'), 'sleep');
});
