// #385. Run against dist served over HTTP. One page at a time, fixed time, same places and camera angles.
const {chromium} = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const [url, out, ...profiles] = process.argv.slice(2);
fs.mkdirSync(out, {recursive:true});

function countBuffers() {
  const gl = WebGL2RenderingContext.prototype, sizes = new Map(), bound = new Map();
  for (const op of ['bindBuffer','bufferData','deleteBuffer','bindVertexArray']) {
    const original = gl[op];
    gl[op] = function(a,b,...rest) {
      if (op === 'bindBuffer') bound.set(a,b);
      if (op === 'bindVertexArray') bound.delete(this.ELEMENT_ARRAY_BUFFER);
      if (op === 'deleteBuffer') sizes.delete(a);
      if (op === 'bufferData' && bound.get(a)) sizes.set(bound.get(a), b.byteLength ?? b);
      return original.apply(this, arguments);
    };
  }
  window.bytes = () => [...sizes.values()].reduce((sum,n) => sum+n, 0);
}

async function run(profile) {
  const phone = profile !== 'desktop', enabled = profile === 'mobile';
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH, args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try {
    const ctx = await browser.newContext({viewport:{width:852,height:393},deviceScaleFactor:1,
      ...(phone ? {isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1'} : {})});
    const errors = [];
    await ctx.route('**/*', route => {
      if (route.request().url().startsWith(url+'/')) return route.continue();
      errors.push('external request'); return route.abort();
    });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type()==='error' || /GL_INVALID|WebGL: INVALID/.test(m.text())) errors.push(m.text()); });
    await page.addInitScript(countBuffers);
    await page.clock.setFixedTime(new Date('2026-06-15T10:00:00Z'));
    page.setDefaultTimeout(240000);
    await page.goto(url+'/?wind=0,0'+(profile==='baseline'?'&noidlegpu':''));
    await page.waitForFunction(() => window.lundenViewer?.renderer.info.render.frame > 2);
    assert.equal(await page.evaluate(() => !!lundenViewer.idleGpu),enabled);
    await page.evaluate(() => {
      document.getElementById('start').click(); document.exitPointerLock?.();
      // Drain SwiftShader each frame so long queue stalls do not trigger the inactive-tab guard.
      const {renderer:r, scene, camera} = lundenViewer, render = r.render, gl = r.getContext(), pixel = new Uint8Array(4);
      r.render = function(s,c) {
        const res = render.apply(this,arguments);
        if(s===scene && c===camera && !this.getRenderTarget()) gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
        return res;
      };
      window.disposed = new Set();
      for (const t of lundenViewer.idleGpu?.textures.keys() ?? []) t.addEventListener('dispose', () => disposed.add(t));
    });
    const results = {profile,browser:browser.version()};
    for (const [label,place] of [['area','area'],['yard','courtyard'],['home','home'],['away','garage'],['idle','garage'],['back','home'],['yardBack','courtyard'],['areaBack','area']]) {
      const row = await page.evaluate(async ({place,label}) => {
        const {renderer:r, camera, scene, moveTo, idleGpu:idle} = lundenViewer;
        if(label !== 'idle') moveTo(place);
        else await new Promise(resolve => setTimeout(resolve,24000));
        for (let i=0;i<5;i++) await new Promise(requestAnimationFrame);
        return new Promise(resolve => {
          const render = r.render;
          r.render = function(s,c) {
            if(s !== scene || c !== camera || this.getRenderTarget()) return render.apply(this,arguments);
            r.render = render;
            render.apply(this,arguments);
            const gl = r.getContext();
            resolve({bytes:bytes(), textures:r.info.memory.textures, draws:r.info.render.calls,
              stats:idle && {...idle.stats}, texturesBack:[...disposed].filter(t=>r.properties.has(t) && gl.isTexture(r.properties.get(t).__webglTexture)).length,
              lost:gl.isContextLost(), error:gl.getError(), jpg:r.domElement.toDataURL('image/jpeg',.92).split(',')[1]});
          };
        });
      }, {place,label});
      fs.writeFileSync(out+'/'+profile+'-'+label+'.jpg',Buffer.from(row.jpg,'base64'));
      assert.ok(row.jpg.length>9000);
      delete row.jpg;
      console.log(profile,label,row);
      assert.ok(row.draws && row.bytes && !row.lost && !row.error);
      results[label] = row;
    }
    fs.writeFileSync(out+'/'+profile+'.json',JSON.stringify(results,null,2)+'\n');
    assert.deepEqual(errors,[]);
    const {away,idle,areaBack} = results;
    if(enabled) {
      assert.ok(idle.bytes < away.bytes && idle.textures < away.textures);
      assert.ok(areaBack.stats.restoredBytes > idle.stats.restoredBytes && areaBack.texturesBack>0);
    } else assert.ok(Math.abs(away.bytes-idle.bytes) < 4096);
  } finally { await browser.close(); }
}

(async () => {
  for (const p of profiles.length ? profiles : ['mobile','baseline','desktop']) await run(p);
})().catch(e=>{ console.error(e); process.exitCode=1; });
