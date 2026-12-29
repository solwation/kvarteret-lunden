// Two locally served public builds: node tools/street382browser.cjs BEFORE_URL AFTER_URL OUT
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const [before, after, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    for (const [phase, url] of [['before', before], ['after', after]]) {
      const page = await browser.newPage({ viewport: { width: 960, height: 600 } });
      const errors = [];
      await page.route('**/*', route => {
        if (route.request().url().startsWith(url + '/')) return route.continue();
        errors.push('external request'); return route.abort();
      });
      page.on('pageerror', e => errors.push(e.message));
      await page.clock.setFixedTime(new Date('2026-06-15T10:00:00Z'));
      await page.goto(url + '/?keepgeo&month=6', { waitUntil: 'commit' });
      await page.waitForFunction(() => window.lundenViewer?.renderer.info.render.frame > 2, null, { timeout: 240000 });
      const heights = await page.evaluate(() => {
        const { geometry } = lundenViewer.scene.getObjectByName('street-asphalt-patches');
        const p = geometry.attributes.position;
        return Array.from({ length: p.count / 6 }, (_, i) =>
          Array.from({ length: 6 }, (_, j) => +p.getY(6 * i + j).toFixed(5)));
      });
      console.log(phase, heights);
      assert.equal(heights.length, 9);
      for (const [i, ys] of heights.entries()) {
        if (phase === 'after' && i === 7) assert(ys.every(y => y < -0.2) && Math.max(...ys) - Math.min(...ys) > .05);
        else assert(ys.every(y => y === .016));
      }
      for (const [name, eye, target] of [
        ['shop', [21.7, .14, -5.8], [25.2, -.09, -3.8]],
        ['flat', [26, 1.5, -8.7], [26, 0, -12]],
      ]) {
        await page.evaluate(([x, y, z]) => lundenViewer.navigation.teleport(x, y, z), eye);
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
        const jpg = await page.evaluate(({eye, target}) => {
          const { renderer, camera, scene } = lundenViewer;
          camera.position.set(...eye); camera.lookAt(...target);
          renderer.render(scene, camera);
          return renderer.domElement.toDataURL('image/jpeg', .94).split(',')[1];
        }, {eye, target});
        fs.writeFileSync(out + '/' + name + '-' + phase + '.jpg', Buffer.from(jpg, 'base64'));
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
