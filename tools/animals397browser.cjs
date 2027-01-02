// #397, #399 (cats): the ducks, squirrels, fish, ponies and cats in the real public app, one picture each and what each group costs to draw (the frame with it
// minus the frame without it). The same camera rules before and after, so two checkouts can be compared.
//   PLAYWRIGHT_MODULE=… node tools/animals397browser.cjs http://127.0.0.1:8157 OUTDIR NAME [phone|desktop] [view]
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright'), fs = require('node:fs'), path = require('node:path');
const [base, out, name, phone, only] = process.argv.slice(2);
const views = {
  'duck-water': { month: 7 }, 'duck-shore': { month: 7 }, squirrel: { month: 7 }, 'squirrel-eat': { month: 7 },
  fish: { month: 7 }, ponies: { month: 7 }, 'ponies-winter': { month: 1 },
  'cat-sit': { month: 7 }, 'cat-walk': { month: 7 }, 'cat-sleep': { month: 7 }, 'cat-climb': { month: 7 }, 'cat-greet': { month: 7 }, 'cat-far': { month: 7 },
};
async function shoot(view) {
  const v = lundenViewer, { camera: c, renderer: R, scene } = v; R.setAnimationLoop(null);
  document.querySelectorAll('body > *:not(canvas)').forEach((e) => { if (!e.querySelector?.('canvas')) e.style.setProperty('display', 'none', 'important'); });
  c.fov = 40; c.updateProjectionMatrix(); c.rotation.order = 'YXZ';
  const look = (x, y, z, tx, ty, tz) => { c.position.set(x, y, z); c.lookAt(tx, ty, tz); c.updateMatrixWorld(true); };
  let group = [], note = {};
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  if (view.startsWith('duck')) {
    const D = v.ducks, wet = view === 'duck-water', ok = (b) => b.swimming === wet && !b.kissing; D.hour = () => 12; let pair = null;
    c.position.set(D.animals[0].brain.x, D.animals[0].brain.y + 2, D.animals[0].brain.z); // near enough that they live and their models are made
    for (let i = 0; i < 6000 && !pair; i++) { D.update(.05, false); if (i % 200 === 0) await wait(1); if (i > 400 && (!('duck' in D.animals[0]) || D.animals.every((a) => a.duck))) for (const k of [0, 2]) if (ok(D.animals[k].brain) && ok(D.animals[k + 1].brain) && !D.animals[k].activity.kind) pair = [D.animals[k], D.animals[k + 1]]; }
    const [a, b] = pair.map((q) => q.brain), x = (a.x + b.x) / 2, z = (a.z + b.z) / 2, s = Math.sin(a.yaw + 1.1), k = Math.cos(a.yaw + 1.1), far = 2.2 + Math.hypot(a.x - b.x, a.z - b.z);
    look(x + s * far, a.y + 1.1, z + k * far, x, a.y + .25, z); D.update(0, false); group = D.animals.map((q) => q.mesh); note = { kinds: pair.map((q) => q.activity.kind), apart: Math.hypot(a.x - b.x, a.z - b.z) };
  } else if (view.startsWith('squirrel')) {
    const S = v.squirrels; S.winter = false; const q = S.animals[1], b = q.brain, tr = b.tr, g = b.env.ground, eat = view === 'squirrel-eat'; for (const o of S.animals) o.brain.update = () => {};
    Object.assign(b, { state: eat ? 'eat' : 'search', x: tr.x - 3.2, z: tr.z + 1.2, yaw: 1.9, pitch: 0, run: 0, rise: eat ? 1 : 0, t: 0 }); b.y = g(b.x, b.z);
    look(b.x + .35, b.y + .42, b.z + 1.05, b.x, b.y + .13, b.z); for (let i = 0; i < 40; i++) S.update(1 / 30); group = S.animals.map((o) => o.group);
  } else if (view === 'fish') {
    const F = v.ambientFish; let t0 = 1793491200, best = null; // (the clock where most fish swim near one another)
    F.now = () => t0 * 1000; const near = (q) => F.shown.filter((f) => Math.hypot(f.x - q.x, f.z - q.z) < 3).length;
    c.position.set(-120, 0, 204); for (let t = 0; t < 2400; t += 20) { t0 = 1793491200 + t; for (const [x, z] of [[-120, 204], [-60, 150], [-170, 235]]) { c.position.set(x, 0, z); F.update(0); for (const f of F.shown) { const n = near(f) + (f.rise > .5 ? .5 : 0); if (!best || n > best.n) best = { n, t, x: f.x, y: f.drawnY, z: f.z, species: f.species }; } } }
    t0 = 1793491200 + best.t; look(best.x + .2, best.y + 1.5, best.z + .8, best.x, best.y, best.z); for (let i = 0; i < 3; i++) F.update(1); group = [F.fish]; note = best;
  } else if (view.startsWith('cat')) {
    const o = v.ambientCats, E = 1793491200, kind = view.slice(4), of = (c) => c.group ?? c.mesh; let t = E + 43200, c = o.cats[{ climb: 0, greet: 0, sleep: 7, walk: 9 }[kind] ?? 6]; o.now = () => t; for (const q of o.cats) { q.delay = 0; q.st = 'route'; }
    const bodies = async () => { for (const q of o.cats) if (q.state?.visible && q.p.figure) for (const d of Object.keys(q.p.figure.waiting)) await q.p.figure.want(d); }, run = (n) => { for (let i = 0; i < n; i++) { t += 1 / 30; o.update(); } };
    if (kind !== 'greet') o.nuzzle.next = Infinity;
    if (kind === 'greet') {
      t = E + 51650; const y = o.ground(-270, -305.45); look(-270, y + .55, -304.1, -270, y + .2, -305.45); o.nuzzle.next = 0; o.update(); await bodies(); for (let i = 0; i < 600 && !(o.nuzzle.pair?.contact > 1.6); i++) { t += .1; o.update(); }
    } else {
      const fits = { sit: (q) => !q.walking && !q.elevated && q.activity === 'look' && q.restLeft > 12 && q.restDone > 20, walk: (q) => q.walking, sleep: (q) => !q.walking && q.activity === 'sleep' && q.restLeft > 12 && q.restDone > 6, climb: (q) => q.climbing && q.pitch < 0 && q.y > 1 }; fits.far = fits.sit;
      if (kind === 'sleep' || kind === 'climb') { let hit = null; for (const q of o.cats) { for (let u = E + 20000; u < E + 86400 && !hit; u += kind === 'climb' ? 1 : 3) if (fits[kind](q.scheduled(u))) hit = [q, u]; if (hit) break; } [c, t] = hit; } else while (!fits[kind](c.scheduled(t))) t += 1;
      const aim = () => { const q = c.scheduled(t), y = q.elevated || q.climbing ? q.y : o.ground(q.x, q.z), a = q.climbing ? Math.PI - .7 : q.yaw + (kind === 'walk' ? 1.2 : .6), d = kind === 'far' ? 12 : 1.35; look(q.x + Math.sin(a) * d, y + (kind === 'far' ? 1.6 : .55), q.z + Math.cos(a) * d, q.x, y + .16, q.z); };
      aim(); o.update(); await bodies(); run(75); aim(); o.update();
    }
    group = o.cats.filter((q) => of(q).visible).map(of); note = { cats: group.length, near: o.cats.filter((q) => q.state?.near).length };
  } else {
    const P = v.paddock, [a, b] = P.ponies, G = P.gate; Object.assign(a, { x: G.x + G.nx * 20, z: G.z + G.nz * 20 }); a.y = P.ground(a.x, a.z); // (out in the field)
    c.position.set(a.x + 6, a.y + 1.6, a.z); for (let i = 0; i < 20; i++) P.update(.05);
    for (const [q, x, yaw] of [[a, 0, .5], [b, 2.1, -.5]]) Object.assign(q, { x: a.x + (q === a ? 0 : x), z: a.z + (q === a ? 0 : .6), yaw, left: 1e9, goal: null, target: null, spot: null, state: 'idle', headYaw: 0 });
    b.y = P.ground(b.x, b.z); const was = P.decide; P.decide = () => {}; b.state = view === 'ponies' ? 'graze' : 'idle'; look(a.x + 1.1, a.y + 1.5, a.z + 5.2, a.x + 1, a.y + .75, a.z);
    for (let i = 0; i < 60; i++) { P.ponies.forEach((q) => { q.left = 1e9; }); P.update(.05); } P.decide = was; group = [P.mesh];
  }
  scene.updateMatrixWorld(true);
  const draw = () => { R.info.reset(); const auto = R.info.autoReset; R.info.autoReset = false; R.render(scene, c); const r = { calls: R.info.render.calls, triangles: R.info.render.triangles }; R.info.autoReset = auto; return r; };
  for (const o of group) o.visible &&= false; draw(); const without = draw(); const shown = group; for (const o of shown) o.visible = true; draw(); const all = draw();
  return { note, cost: { calls: all.calls - without.calls, triangles: all.triangles - without.triangles }, frame: all, image: R.domElement.toDataURL('image/jpeg', .9).split(',')[1] };
}
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), report = { errors: [], views: {} };
  try {
    for (const [view, { month }] of Object.entries(views)) {
      if (only && !view.startsWith(only)) continue;
      const ctx = await browser.newContext({ viewport: { width: 900, height: 560 }, ...(phone === 'phone' && { userAgent: 'Mozilla/5.0 (Linux; Android 14) Mobile', hasTouch: true }) }), page = await ctx.newPage();
      page.on('pageerror', (e) => report.errors.push(view + ': ' + e.message)); page.on('console', (m) => /WebGLProgram|Shader Error/.test(m.text()) && report.errors.push(m.text().slice(0, 400)));
      await page.goto(`${base}/?month=${month}`, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => window.lundenViewer?.squirrels && lundenViewer.renderer.info.render.frame > 0, null, { timeout: 240000, polling: 500 });
      const { image, ...r } = await page.evaluate(shoot, view); fs.writeFileSync(path.join(out, `${view}-${name}.jpg`), Buffer.from(image, 'base64')); report.views[view] = r; console.log(view, JSON.stringify(r)); await ctx.close();
    }
  } finally { await browser.close(); }
  fs.writeFileSync(path.join(out, `cost-${name}.json`), JSON.stringify(report, null, 1) + '\n'); if (report.errors.length) { console.log(report.errors.join('\n')); process.exitCode = 1; }
})();
