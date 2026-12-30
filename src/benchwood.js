// #2098: weathered outdoor bench slats. Each slat geometry carries its own frame as two vertex attributes, written in the
// slat's local frame before it is turned and placed: `benchSlat` = (along + a per-slat offset, across, thick, 1) and
// `benchHalf` = (half width, half thickness), packed as 16-bit integers (along in ALONG m, the rest in CROSS m units: 12 bytes a
// vertex, also for the padded rest of a batch).
// #383: decode these into Foundry's metric frame on the GPU. Its five constant uniforms
// are shared across benches. The steel and timber without slat tags keep their finish.
import { weathered } from './realism-foundry-3d/timber.js';
import * as THREE from 'three';
import { BENCH_WOOD as W } from './config.js';
import { rememberFragmentCompile } from './vertexcompile.js';

const f = (x) => (Number.isInteger(x) ? x.toFixed(1) : String(x)); // GLSL float literal
const ALONG = 0.002, CROSS = 0.00025; // m per integer step: ±65 m along (seeds × seedSpan + half a slat), ±8 m across
const SEEDS = 8; // per-slat offsets cycle through this many (consecutive slats always differ)

/** Decode a packed tag (the vertex shader's step, for tests): [along + offset, across, thick, mask, half width, half thickness] in m. */
export function benchTag(g, i) {
  const s = g.attributes.benchSlat, h = g.attributes.benchHalf;
  return [s.getX(i) * ALONG, s.getY(i) * CROSS, s.getZ(i) * CROSS, s.getW(i), h.getX(i) * CROSS, h.getY(i) * CROSS];
}
/** Tag a slat in its own frame (before any rotate/translate): `along`, `across`, `thick` = axis indices (0 x, 1 y, 2 z),
 * `seed` = a small integer giving the slat its own grain. Returns the geometry. Custom attributes survive applyMatrix4. */
export function benchSlat(g, along, across, thick, seed = 0) {
  g.computeBoundingBox();
  const bb = g.boundingBox, mid = bb.getCenter(new THREE.Vector3()).toArray(), lo = bb.min.toArray(), hi = bb.max.toArray();
  const p = g.attributes.position, n = p.count, slat = new Int16Array(n * 4), half = new Uint16Array(n * 2), off = (seed % SEEDS) * W.seedSpan;
  if ((hi[along] - lo[along]) / 2 >= W.seedSpan / 2) throw new Error('benchwood: a slat longer than seedSpan');
  for (let i = 0; i < n; i++) {
    const a = [p.getX(i), p.getY(i), p.getZ(i)];
    slat.set([Math.round((a[along] - mid[along] + off) / ALONG), Math.round((a[across] - mid[across]) / CROSS), Math.round((a[thick] - mid[thick]) / CROSS), 1], i * 4);
    half.set([Math.round((hi[across] - lo[across]) / 2 / CROSS), Math.round((hi[thick] - lo[thick]) / 2 / CROSS)], i * 2);
  }
  g.setAttribute('benchSlat', new THREE.BufferAttribute(slat, 4));
  g.setAttribute('benchHalf', new THREE.BufferAttribute(half, 2));
  return g;
}

/** Give every untagged geometry of a batch zero bench attributes (mask 0), so mergeGeometries sees one attribute set. */
export function padBenchSlats(list) {
  if (!list.some((g) => g.attributes.benchSlat)) return list;
  for (const g of list) if (!g.attributes.benchSlat) {
    const n = g.attributes.position.count;
    g.setAttribute('benchSlat', new THREE.BufferAttribute(new Int16Array(n * 4), 4));
    g.setAttribute('benchHalf', new THREE.BufferAttribute(new Uint16Array(n * 2), 2));
  }
  return list;
}

// Foundry v0.3.0 reads board.x only as the presence mask. Supply full width and
// thickness in yz and recover the small integer seed BEFORE interpolation.
const unpack = `float benchAlong = benchSlat.x * ${f(ALONG)};
float benchSeed = floor(benchAlong / ${f(W.seedSpan)} + 0.5);
vTimberPlace = vec3(benchAlong - benchSeed * ${f(W.seedSpan)}, benchSlat.yz * ${f(CROSS)});
vTimberBoard = vec4(benchSlat.w, benchHalf * ${f(2 * CROSS)}, benchSeed);`;
const timber = weathered(new THREE.Material(), {
  grain: 1 / W.grainFreq, fade: W.weather, wearWidth: W.edge, wear: W.wear, roughness: W.roughness,
});

function replace(source, anchor, code) {
  if (!source.includes(anchor)) throw new Error(`benchwood: missing ${anchor}`);
  return source.replace(anchor, code);
}

/** Apply to Three's physical shader. Both the wood map and vertex tint are linear
 * by color_fragment. Use that result as the fresh colour, not material.color alone. */
export function benchWoodShader(shader) {
  timber.onBeforeCompile(shader);
  shader.vertexShader = replace(replace(shader.vertexShader,
    'attribute vec3 timberPlace;\nattribute vec4 timberBoard;', 'attribute vec4 benchSlat;\nattribute vec2 benchHalf;'),
    'vTimberPlace = timberPlace;\nvTimberBoard = timberBoard;', unpack);
  shader.fragmentShader = replace(replace(shader.fragmentShader,
    'timberColor(diffuse,', 'timberColor(diffuseColor.rgb,'),
    '#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nif (timbered) metalnessFactor = 0.;');
  return shader;
}

const KEY = 'bench-wood-2098';
/** Patch a MeshStandardMaterial in place, after its existing onBeforeCompile (if any), and return it. */
export function benchWood(material) {
  const before = material.onBeforeCompile, beforeKey = material.customProgramCacheKey;
  const own = before === THREE.Material.prototype.onBeforeCompile;
  // Both insert immediately after color_fragment. Insert timber first so railMetal's
  // saturation test runs on the original colours. snowCap wraps this pair later.
  const compile = own ? benchWoodShader : (shader, renderer) => { benchWoodShader(shader); before.call(material, shader, renderer); };
  if (!own) rememberFragmentCompile(compile, before);
  const base = beforeKey === THREE.Material.prototype.customProgramCacheKey ? '' : beforeKey.call(material) + '|';
  material.onBeforeCompile = compile;
  material.customProgramCacheKey = () => base + KEY;
  material.userData.benchWood = true;
  return material;
}
rememberFragmentCompile(benchWoodShader); // fragment-only: vertex positions stay native (detail.js phone culling)
