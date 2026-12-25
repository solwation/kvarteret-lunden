// #378 (original #3320): walk every menu place with a frozen clock, measure the CPU geometry copies, catch canary reports and
// reads of freed attributes (getX..getW), and save fixed canvas views. Compare a run with `keepgeo` (nothing freed) against one without.
// node tools/geofree378browser.cjs http://127.0.0.1:8378 "" OUTDIR [mobile]   (FRAMES_MS: fake ms drawn per place, default 330)
const { chromium, devices } = require(process.env.PW || 'playwright');
const fs = require('fs');
const [base, query, out, mobile] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--enable-unsafe-swiftshader'] });
  const ctx = await browser.newContext(mobile ? { ...devices['Pixel 7'] } : { viewport: { width: 640, height: 400 } });
  const page = await ctx.newPage();
  const logs = [], errors = [];
  page.on('console', (m) => { if (m.type() === 'error' || /freeGeometryAfterUpload|FREED-READ/.test(m.text())) logs.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.clock.install({ time: new Date('2026-06-15T12:00:00') });
  const t0 = Date.now();
  await page.goto(`${base}/?${query}`);
  for (let i = 0; i < 4000; i++) {
    if (await page.evaluate(() => (window.lundenViewer?.renderer.info.render.frame ?? 0) > 2)) break;
    await page.clock.runFor(100);
  }
  const startup = Date.now() - t0; console.error(`[${(startup / 1000).toFixed(0)} s] ready`);
  await page.evaluate(() => { for (const id of ['intro', 'resume']) { const e = document.getElementById(id); if (e) e.hidden = true; } });
  // Report any read of a freed attribute through getX..getW / fromBufferAttribute (direct .array reads are not seen).
  await page.evaluate(() => {
    let p = Object.getPrototypeOf(window.lundenViewer.scene.getObjectByProperty('isMesh', true).geometry.attributes.position);
    while (p && !Object.prototype.hasOwnProperty.call(p, 'getX')) p = Object.getPrototypeOf(p);
    window.qaFreedReads = new Map();
    for (const k of ['getX', 'getY', 'getZ', 'getW', 'getComponent']) {
      const f = p[k]; if (!f) continue;
      p[k] = function (...a) { if (this.cpuFreed) { const key = `${this.cpuFreedName}@${this.cpuFreedLabel}`; if (!qaFreedReads.has(key)) { qaFreedReads.set(key, new Error().stack.split('\n').slice(2, 5).join(' | ')); console.error('FREED-READ ' + key); } } return f.apply(this, a); };
    }
  });
  const places = await page.evaluate(() => Object.keys(window.lundenViewer.locations));
  const shots = ['area', 'home', 'courtyard', 'garage', 'clocktower', 'l1201'];
  const stats = [];
  for (const id of places) {
    await page.evaluate((id) => window.lundenViewer.moveTo(id), id);
    await page.clock.runFor(Number(process.env.FRAMES_MS || 330)); // ~20 frames of fake time; each is drawn
    const s = await page.evaluate(() => { const i = window.lundenViewer.renderer.info; return { calls: i.render.calls, tris: i.render.triangles, geos: i.memory.geometries }; });
    stats.push({ id, ...s });
    if (shots.includes(id)) {
      const url = await page.evaluate(() => { const v = window.lundenViewer; v.renderer.render(v.scene, v.camera); return v.renderer.domElement.toDataURL('image/png'); });
      fs.writeFileSync(`${out}/${id}.png`, Buffer.from(url.split(',')[1], 'base64'));
    }
    console.error(`[${((Date.now() - t0) / 1000).toFixed(0)} s] ${id}`);
  }
  const mem = await page.evaluate(() => {
    const seen = new Set(), by = {}; let total = 0, freed = 0, hooked = 0;
    window.lundenViewer.scene.traverse((o) => {
      const g = o.geometry; if (!g?.attributes) return;
      for (const [n, a] of [...Object.entries(g.attributes), ['index', g.index]]) {
        if (!a || seen.has(a)) continue; seen.add(a);
        const arr = a.isInterleavedBufferAttribute ? a.data.array : a.array; const b = arr?.byteLength ?? 0;
        total += b; by[n] = (by[n] ?? 0) + b; if (a.cpuFreed) freed++; if (a.onUploadCallback && a.onUploadCallback.toString().length > 20) hooked++;
      }
    });
    const mb = (x) => +(x / 1048576).toFixed(1);
    return { totalMB: mb(total), byMB: Object.fromEntries(Object.entries(by).filter(([, v]) => v > 1048576).map(([k, v]) => [k, mb(v)])), freedAttributes: freed, heapMB: performance.memory ? mb(performance.memory.usedJSHeapSize) : null };
  });
  const freedReads = await page.evaluate(() => [...window.qaFreedReads.entries()]);
  const res = { query, mobile: !!mobile, startupMs: startup, wallMs: Date.now() - t0, mem, stats, canary: logs.filter((l) => /freeGeometryAfterUpload/.test(l)), freedReads, consoleErrors: logs.filter((l) => !/freeGeometryAfterUpload|FREED-READ/.test(l)).slice(0, 20), errors };
  fs.writeFileSync(`${out}/result.json`, JSON.stringify(res, null, 2));
  console.log(JSON.stringify({ ...res, stats: res.stats.map((s) => `${s.id}:${s.calls}/${s.tris}`).join(' ') }, null, 1));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
