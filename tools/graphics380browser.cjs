// Run against two built public sites served locally. Pass before/after URLs, then output directory.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const [before, after, out, only] = process.argv.slice(2);
fs.mkdirSync(out, {recursive:true});
(async () => {
  const browser = await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try {
    for (const phone of [true,false]) for (const [phase, url] of [['before',before],['after',after]]) {
      const key = (phone ? 'phone-' : 'desktop-') + phase;
      if (only && only !== key) continue;
      const ctx = await browser.newContext({viewport:{width:852,height:393},deviceScaleFactor:phone ? 3 : 1.5,
        ...(phone ? {isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1'} : {})});
      const errors = [];
      await ctx.route('**/*', route => {
        if (route.request().url().startsWith(url + '/')) return route.continue();
        errors.push('external request'); return route.abort();
      });
      const p = await ctx.newPage();
      p.on('console', m => { if (m.text().startsWith('probe:')) console.log(m.text()); });
      p.on('pageerror', e => errors.push(e.message));
      p.setDefaultTimeout(240000);
      await p.clock.setFixedTime(new Date('2026-06-15T10:00:00Z'));
      const ready = () => p.waitForFunction(() => window.lundenViewer?.renderer.info.render.frame > 2);
      const sample = async (label, restored) => {
        await ready();
        const data = await p.evaluate(async restored => {
          const a = lundenViewer, r = a.renderer, gl = r.getContext();
          const m = a.reflectors().find(o => /^\d+$/.test(o.level));
          if (!restored) {
            document.getElementById('start').click(); document.exitPointerLock?.();
            document.getElementById('resume').hidden = true;
            const pos = m.r.getWorldPosition(m.r.position.clone());
            const n = m.r.position.clone().set(0,0,1).transformDirection(m.r.matrixWorld);
            a.navigation.teleport(pos.x+n.x, pos.y-1.55, pos.z+n.z);
            a.camera.rotation.set(-.03,Math.atan2(n.x,n.z),0,'YXZ');
          }
          for(let i=0;i<60;i++) {
            await new Promise(requestAnimationFrame);
            if(i>=12 && m.r.visible && m.r.userData.mirrorPx) break;
          }
          // Read the default framebuffer synchronously before the browser discards it.
          const jpg = await new Promise(resolve => {
            const render = r.render;
            r.render = function(scene,camera) {
              if (scene !== a.scene || camera !== a.camera || this.getRenderTarget()) return render.apply(this,arguments);
              r.render = render;
              render.apply(this,arguments);
              resolve(r.domElement.toDataURL('image/jpeg',.91).split(',')[1]);
            };
          });
          const target = m.r.getRenderTarget();
          return {aa:gl.getContextAttributes().antialias,screen:[gl.drawingBufferWidth,gl.drawingBufferHeight],
            dpr:r.getPixelRatio(),samples:target.samples,mirror:target.width,active:m.r.visible,px:m.r.userData.mirrorPx,
            pose:[...a.navigation.pos.toArray(),a.camera.rotation.x,a.camera.rotation.y],
            jpg};
        }, restored);
        fs.writeFileSync(out+'/'+label+'.jpg',Buffer.from(data.jpg,'base64'));
        if (restored) await p.screenshot({path:out+'/visible.jpg',scale:'css'});
        assert.ok(data.jpg.length > 9000, label+' blank image');
        delete data.jpg;
        console.log(label,JSON.stringify(data));
        assert.ok(data.active && data.px);
        const apple = phone && phase === 'after';
        assert.equal(data.aa,!apple);
        assert.equal(data.samples,apple?0:4);
        assert.equal(data.mirror,restored?128:phone?512:1024);
        assert.equal(data.dpr,restored?1:phone?1.25:1.5);
        return data;
      };
      await p.goto(url+'/');
      const first = await sample(key,false);
      if (process.argv[6] === 'turn') {
        const readings = await p.evaluate(async () => {
          const {renderer:r,camera:c} = lundenViewer, start = c.rotation.y;
          const read = () => ({programs:r.info.programs.length, shadows:r.shadowMap.enabled,
            lost:r.getContext().isContextLost(), calls:r.info.render.calls});
          const result = [read()];
          for (const delta of [Math.PI,0]) {
            c.rotation.y = start + delta;
            for(let i=0;i<8;i++) await new Promise(requestAnimationFrame);
            result.push(read());
          }
          return result;
        });
        console.log('Turn', key, readings);
        assert.ok(readings.every(r => !r.lost && r.calls > 0));
      } else if(phone && phase === 'after') {
        const lose = () => p.evaluate(() => {
          const renderer = lundenViewer.renderer;
          const ext = renderer.getContext().getExtension('WEBGL_lose_context');
          // SwiftShader can still have a long queue of frames when loss is requested.
          renderer.domElement.addEventListener('webglcontextrestored', () => {
            console.log('probe: restored, prompt visible = ' + !document.getElementById('gl-lost').hidden);
          }, {once:true});
          renderer.domElement.addEventListener('webglcontextlost', () => {
            console.log('probe: lost');
            setTimeout(() => ext.restoreContext(), 300);
          }, {once:true});
          ext.loseContext();
        });
        await Promise.all([p.waitForEvent('load'),lose()]);
        const second = await sample('restored',true);
        assert.ok(first.pose.every((x,i)=>Math.abs(x-second.pose[i])<.01));
        await lose();
        await p.locator('#gl-lost').waitFor({state:'visible'});
        console.log('Second restore prompts for manual reload');
      }
      assert.deepEqual(errors,[]);
      await ctx.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
