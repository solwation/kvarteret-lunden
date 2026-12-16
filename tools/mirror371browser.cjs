// Public #371 (upstream #3138, solwation/lunden-3d-apartment 8d9fd6da7): sharp mirror images. node tools/mirror371browser.cjs
// <before base> <after base> [out]. Real public app (built dist/), Chromium/SwiftShader, 1280×720 at pixel ratio 1.5. For
// each L1007 mirror and L1004's entry-level bathroom mirror: stand 1.0 m in front, look straight at it, and record which
// mirror is active, the pixels its image was drawn at (`userData.mirrorPx`, after) and a picture. Then step half a turn
// sideways so only part of the glass is on screen: the mirror must still be active (after).
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright'), fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const [before, after, out = 'docs/verification/371'] = process.argv.slice(2);
const W = 1280, H = 720, DPR = 1.5, BACK = 1.0;
(async () => {
  fs.mkdirSync(path.join(out, 'before'), { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const report = { viewport: [W, H], dpr: DPR, back: BACK, phases: {}, errors: [], external: [] };
  try {
    for (const [phase, base] of [['before', before], ['after', after]].filter(([, b]) => b !== '-')) {
      const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DPR });
      await ctx.route('**/*', (r) => { const u = r.request().url(); if (!u.startsWith(base + '/')) { report.external.push(u); return r.abort(); } return r.continue(); });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => report.errors.push(phase + ': ' + e.message));
      page.on('console', (m) => { if (m.type() === 'error' || /THREE\.WebGLProgram/.test(m.text())) report.errors.push(phase + ': ' + m.text()); });
      await page.clock.setFixedTime(new Date('2026-06-15T10:00:00Z'));
      await page.goto(base + '/?keepgeo');
      await page.waitForFunction(() => window.lundenViewer?.renderer.info.render.frame > 0, null, { timeout: 300000, polling: 1000 });
      await page.evaluate(() => { document.getElementById('start')?.click(); document.exitPointerLock?.(); const r = document.getElementById('resume'); if (r) r.hidden = true; });
      const keys = await page.evaluate(() => lundenViewer.reflectors().map((m, i) => ({ i, name: m.name, level: String(m.level) })));
      const pick = keys.filter((k) => /^\d+$/.test(k.level) || k.level === 'L1004:0');
      const shoot = (i, side) => page.evaluate(([i, back, side]) => new Promise((ok) => {
        const a = lundenViewer, m = a.reflectors()[i];
        const p = m.r.getWorldPosition(m.r.position.clone()), n = m.r.position.clone().set(0, 0, 1).transformDirection(m.r.matrixWorld);
        a.navigation.teleport(p.x + n.x * back, p.y - 1.55, p.z + n.z * back);
        a.camera.rotation.set(-0.03, Math.atan2(n.x, n.z) + side, 0, 'YXZ');
        let k = 0; const tick = () => { if (++k < 40) return requestAnimationFrame(tick);
          const active = a.reflectors().filter((x) => x.r.visible).map((x) => x.name || String(x.level));
          ok({ active, px: m.r.userData.mirrorPx ?? null, target: a.reflectors()[0].r.getRenderTarget().width, jpg: a.renderer.domElement.toDataURL('image/jpeg', 0.88) });
        }; requestAnimationFrame(tick);
      }), [i, BACK, side]);
      const views = {};
      for (const k of pick) {
        const id = `${k.name || 'mirror'}-${k.level.replace(':', '-')}`;
        const at = await shoot(k.i, 0), edge = await shoot(k.i, 0.75); // ~43° aside: part of the glass at the screen's edge
        fs.writeFileSync(path.join(out, phase === 'before' ? 'before' : '', `${id}.jpg`), Buffer.from(at.jpg.split(',')[1], 'base64'));
        delete at.jpg; delete edge.jpg;
        views[id] = { name: k.name, level: k.level, at, edge };
        console.log(phase, id, JSON.stringify(views[id]));
      }
      report.phases[phase] = views;
      await ctx.close();
    }
    fs.writeFileSync(path.join(out, before === '-' ? 'browser-after.json' : 'browser.json'), JSON.stringify(report, null, 1));
    const A = report.phases.after;
    for (const [id, v] of Object.entries(A)) {
      assert.equal(v.at.active.length, 1, id + ': one mirror reflects');
      assert(v.at.px && v.at.px[1] > 300, id + ': the image is drawn at screen density (' + JSON.stringify(v.at.px) + ')');
    }
    assert.deepEqual(report.errors, []); assert.deepEqual(report.external, []);
    console.log('PASS');
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
