// Run on a locally served production build: node tools/bench383route.cjs URL OUT
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const [url, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    for (const phone of [false, true]) {
      const mode = phone ? 'phone' : 'desktop';
      const page = await browser.newPage(phone ?
        { viewport: { width: 852, height: 393 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } :
        { viewport: { width: 960, height: 600 } });
      const errors = [];
      await page.route('**/*', route => {
        if (route.request().url().startsWith(url + '/')) return route.continue();
        errors.push('external request'); return route.abort();
      });
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
      await page.clock.setFixedTime(new Date('2026-06-15T10:00:00Z'));
      await page.goto(url + '/?month=6' + (phone ? '&lowmem' : ''), { waitUntil: 'commit' });
      await page.waitForFunction(() => window.lundenViewer?.renderer.info.render.frame > 2, null, { timeout: 240000 });
      const floor = await page.evaluate(() => {
        const g = lundenViewer.scene.getObjectByName('bus-stop-furniture').geometry;
        if (!g.boundingBox) g.computeBoundingBox();
        return g.boundingBox.min.y;
      });
      for (const [name, eye, target] of [
        ['court', [-35.8, 1.53, 22.88], [-37.3, .48, 22.2]],
        ['pergola', [-18, 1.3, 22.25], [-17, .46, 23.7]],
        ['bus', [36.38, floor + 1.49, 191.46], [37.18, floor + .626, 189.52]],
      ]) {
        await page.evaluate(([x, y, z]) => lundenViewer.navigation.teleport(x, y, z), eye);
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
        const { jpg, metrics } = await page.evaluate(({eye, target}) => {
          const { renderer, camera, scene } = lundenViewer;
          camera.position.set(...eye); camera.lookAt(...target);
          renderer.render(scene, camera);
          const { calls, triangles } = renderer.info.render;
          return { jpg: renderer.domElement.toDataURL('image/jpeg', .94).split(',')[1],
            metrics: { calls, triangles, programs: renderer.info.programs.length, eye, target } };
        }, {eye, target});
        assert(jpg.length > 9000);
        fs.writeFileSync(out + '/' + name + '-' + mode + '.jpg', Buffer.from(jpg, 'base64'));
        console.log(name, mode, JSON.stringify(metrics));
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
