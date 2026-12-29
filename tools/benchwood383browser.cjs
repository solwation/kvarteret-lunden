// #383: isolated production bench geometry in grazing light and a metric board comparison.
// Serve the public checkout with node_modules/three available. Run with URL and an output folder.
const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');

async function views() {
  const T = await import('three');
  const { buildCourtyard } = await import('/src/courtyard.js');
  const { buildBusStop } = await import('/src/busstop.js');
  const { across, B } = await import('/src/busstopgeo.js');
  const { COURTYARD, BENCH_WOOD } = await import('/src/config.js');
  const { benchSlat, benchWood } = await import('/src/benchwood.js');
  const r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  const images = {}, stats = {};
  function render(name, group, centre, eye, size, light) {
    const scene = new T.Scene();
    scene.background = new T.Color(0xe5ebee);
    const sun = new T.DirectionalLight(0xfff5e1, 4);
    sun.position.set(...light);
    scene.add(group, sun, new T.HemisphereLight(0xf6faff, 0x9ca7b1, 1.25));
    const camera = new T.OrthographicCamera(-size, size, size / 2, -size / 2, .01, 12);
    camera.position.set(...eye);
    if (name === 'boards') camera.up.set(0, 0, -1);
    camera.lookAt(...centre);
    r.setSize(1200, 600);
    r.render(scene, camera);
    images[name] = r.domElement.toDataURL('image/png').split(',')[1];
    const { calls, triangles } = r.info.render;
    stats[name] = { calls, triangles };
  }
  const b = COURTYARD.benches[0];
  render('court', buildCourtyard().object, [b.x, .48, b.z], [b.x+2, 1.7, b.z+.9], 1.35, [1,.19,.4]);
  const [x,z] = B.shelter.at, [dx,dz] = across;
  render('bus', buildBusStop(() => 0).getObjectByName('bus-stop-furniture'),
    [x+.55*dx, .626, z+.55*dz], [x-1.6*dx+.7*dz, 1.9, z-1.6*dz-.7*dx], 1.32, [-dx,.19,-dz]);

  // A 2 m wide field at 600 px/m. Compare a 400 × 60 mm interior rectangle at equal local coordinates.
  const boards = new T.Group();
  const mat = benchWood(new T.MeshStandardMaterial({ color: 0xb47d46, roughness: .6 }));
  for (const [length, width, centre] of [[1, .10, -.25], [1.5, .20, .25]]) {
    const board = new T.Mesh(benchSlat(new T.BoxGeometry(length, .04, width), 0, 2, 1, 1), mat);
    board.position.z = centre;
    boards.add(board);
  }
  render('boards', boards, [0,0,0], [0,3,0], 1, [1,.19,.4]);
  const gl = r.getContext();
  const samples = [150, 450].map(y => {
    const pixels = new Uint8Array(240 * 36 * 4);
    gl.readPixels(480, y-18, 240, 36, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    return pixels;
  });
  let diff = 0, min = 255, max = 0;
  for (let i=0; i<samples[0].length; i+=4) {
    min = Math.min(min, samples[0][i]); max = Math.max(max, samples[0][i]);
    for (let c=0; c<3; c++) diff += Math.abs(samples[0][i+c] - samples[1][i+c]);
  }
  stats.samples = { min, max, meanAbsoluteError: diff / (240 * 36 * 3), grainFreq: BENCH_WOOD.grainFreq };
  return { images, stats };
}

(async () => {
  const [url, out] = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const errors = [];
  try {
    const page = await browser.newPage();
    await page.route('**/*', route => {
      const u = new URL(route.request().url());
      if (u.origin !== url) { errors.push('external request'); return route.abort(); }
      if (u.pathname !== '/bench383') return route.continue();
      return route.fulfill({ contentType: 'text/html', body: '<link rel="icon" href="data:,"><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script>' });
    });
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.clock.setFixedTime(new Date('2026-06-15T10:00:00Z'));
    await page.goto(url + '/bench383?month=6');
    const { images, stats } = await page.evaluate(views);
    console.log(stats);
    fs.mkdirSync(out, { recursive: true });
    for (const [name, png] of Object.entries(images)) fs.writeFileSync(out + '/' + name + '.png', Buffer.from(png, 'base64'));
    fs.writeFileSync(out + '/stats.json', JSON.stringify(stats, null, 2) + '\n');
    assert.deepEqual(errors, []);
    assert(stats.samples.max - stats.samples.min > 8, 'visible variation');
    assert(stats.samples.meanAbsoluteError < 1, 'same pattern at the same physical scale');
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
