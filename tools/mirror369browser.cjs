// Public #369: the visited flats' bathroom mirrors show the room, through the shared reflections.js (one active mirror at
// most, none drawn while no mirror is in view). node tools/mirror369browser.cjs [base] [out]
// Real public app (built dist/), Chromium/SwiftShader. Per visited-flat mirror (L1004 / L1201, both levels): stand 0.7 m in
// front of it (1.3 m stood behind the opposite wall in the narrow bathrooms), look at it 15° off square, and check that this
// mirror and only it reflects; then turn round (no mirror active) and compare the frame's draw calls with `?nomirror`.
// Also: L1007's own mirrors still use the visitor's level (numbers), and outdoors nothing reflects.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright'), fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const [base = 'http://localhost:8369', out = 'docs/verification/369'] = process.argv.slice(2);
const W = 960, H = 600, BACK = 0.7, SKEW = 15;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const report = { viewport: [W, H], back: BACK, skew: SKEW, phases: {}, errors: [], external: [] };
  try {
    for (const [phase, query] of [['after', ''], ['nomirror', '&nomirror']]) {
      const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
      await ctx.route('**/*', (r) => { const u = r.request().url(); if (!u.startsWith(base + '/')) { report.external.push(u); return r.abort(); } return r.continue(); });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => report.errors.push(phase + ': ' + e.message));
      page.on('console', (m) => { if (m.type() === 'error' || /THREE\.WebGLProgram/.test(m.text())) report.errors.push(phase + ': ' + m.text()); });
      await page.clock.setFixedTime(new Date('2026-06-15T10:00:00Z'));
      const t0 = Date.now();
      await page.goto(base + '/?keepgeo' + query);
      await page.waitForFunction(() => window.lundenViewer?.renderer.info.render.frame > 0, null, { timeout: 300000, polling: 1000 });
      await page.evaluate(() => { document.getElementById('start')?.click(); document.exitPointerLock?.(); const r = document.getElementById('resume'); if (r) r.hidden = true; });
      const info = { loadMs: Date.now() - t0, views: {} };
      // every mirror: name, level, world centre and facing
      info.mirrors = await page.evaluate(() => lundenViewer.reflectors().map((m) => {
        const p = m.r.getWorldPosition(m.r.position.clone()), n = m.r.position.clone().set(0, 0, 1).transformDirection(m.r.matrixWorld);
        return { name: m.name, level: m.level, p: p.toArray().map((v) => +v.toFixed(3)), n: n.toArray().map((v) => +v.toFixed(3)) };
      }));
      const shoot = (key, yawOff) => page.evaluate(([key, back, yawOff]) => new Promise((ok) => {
        const a = lundenViewer, m = a.reflectors().find((x) => String(x.level) === key);
        const p = m.r.getWorldPosition(m.r.position.clone()), n = m.r.position.clone().set(0, 0, 1).transformDirection(m.r.matrixWorld);
        a.navigation.teleport(p.x + n.x * back, p.y - 1.55, p.z + n.z * back);
        a.camera.rotation.set(-0.03, Math.atan2(n.x, n.z) + yawOff * Math.PI / 180, 0, 'YXZ');
        let k = 0; const tick = () => { if (++k < 40) return requestAnimationFrame(tick); // let the main loop pick the mirror
          const r = a.renderer; r.info.autoReset = false; r.info.reset(); r.render(a.scene, a.camera);
          const calls = r.info.render.calls; r.info.autoReset = true;
          const active = a.reflectors().filter((x) => x.r.visible).map((x) => String(x.level));
          ok({ calls, active, pos: a.navigation.pos.toArray().map((v) => +v.toFixed(2)), unit: a.navigation.unit?.id ?? null, jpg: r.domElement.toDataURL('image/jpeg', 0.86) });
        }; requestAnimationFrame(tick);
      }), [key, BACK, yawOff]);
      for (const key of ['L1004:0', 'L1004:1', 'L1201:0', 'L1201:1']) {
        const at = await shoot(key, SKEW), away = await shoot(key, 180);
        if (phase === 'after') fs.writeFileSync(path.join(out, `${key.replace(':', '-')}.jpg`), Buffer.from(at.jpg.split(',')[1], 'base64'));
        delete at.jpg; delete away.jpg;
        info.views[key] = { at, away };
        console.log(phase, key, JSON.stringify(info.views[key]));
      }
      // outdoors, in front of Hus L's street face: nothing reflects
      info.outdoors = await page.evaluate(() => new Promise((ok) => { const a = lundenViewer; a.navigation.teleport(5, 0, -6); a.camera.rotation.set(0, Math.PI, 0, 'YXZ');
        let k = 0; const tick = () => (++k < 20 ? requestAnimationFrame(tick) : ok(a.reflectors().filter((x) => x.r.visible).length)); requestAnimationFrame(tick); }));
      report.phases[phase] = info;
      await ctx.close();
    }
    fs.writeFileSync(path.join(out, 'browser.json'), JSON.stringify(report, null, 1));
    const A = report.phases.after, N = report.phases.nomirror, keys = Object.keys(A.views);
    const visit = A.mirrors.filter((m) => typeof m.level === 'string').map((m) => m.level).sort();
    assert.deepEqual(visit, ['L1004:0', 'L1004:1', 'L1201:0', 'L1201:1'], 'one mirror per visited bathroom');
    assert(A.mirrors.filter((m) => typeof m.level === 'number').length >= 1, "L1007's mirrors keep numeric levels");
    for (const k of keys) {
      const { at, away } = A.views[k];
      assert.equal(at.unit, k.split(':')[0], k + ': standing in its flat');
      assert.deepEqual(at.active, [k], k + ': this mirror and only it reflects');
      assert.deepEqual(away.active, [], k + ': turned away, none');
      assert.equal(away.calls, N.views[k].away.calls, k + ': turned away costs what ?nomirror costs');
      assert(at.calls > N.views[k].at.calls, k + ': the mirror view draws an extra pass');
      assert.deepEqual(N.views[k].at.active, [], k + ': ?nomirror never reflects');
    }
    assert.equal(A.outdoors, 0, 'outdoors: none');
    assert.deepEqual(report.errors, []); assert.deepEqual(report.external, []);
    console.log('PASS', JSON.stringify({ load: [A.loadMs, N.loadMs] }));
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
