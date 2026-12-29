import * as THREE from 'three';
import { recentContextReload } from './updates.js';
// Phones and tablets get a smaller memory footprint (LOW_MEMORY, #585; lighter campus facades, #589): iOS otherwise
// kills the tab after a few steps. iPadOS Safari says "Macintosh", so a Mac with a touch screen counts too.
// `&lowmem` forces it on a desktop.
export const appleTouch = typeof navigator !== 'undefined' && (/iPhone|iPad|iPod/i.test(navigator.userAgent)
  || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1));
// Pick both framebuffer sizes once per page, even if a mirror first appears after the recovery window.
export const recoverGraphics = appleTouch && recentContextReload();
export const lowMemory = typeof navigator !== 'undefined' && (appleTouch || /Mobi|Android/i.test(navigator.userAgent)
  || (typeof location !== 'undefined' && /[?&]lowmem\b/.test(location.search)));

/**
 * Free a canvas texture's CPU copy once it is on the GPU (#628): three keeps the source canvas for as long as the texture
 * lives (the measured phone profile held ~186 MB of them). On phones only; desktop is untouched. Use it ONLY for textures
 * that are drawn once and never redrawn (no later `needsUpdate`) and are not cloned/shared after the upload: the canvas
 * shrinks to 1×1, so a second upload would show a blank texture. Returns `tex`.
 */
export function freeCanvasAfterUpload(tex) {
  if (!lowMemory) return tex;
  tex.onUpdate = () => {
    tex.onUpdate = null;
    const c = tex.image;
    if (typeof HTMLCanvasElement !== 'undefined' && c instanceof HTMLCanvasElement) { c.width = 1; c.height = 1; }
  };
  return tex;
}

/** `&keepgeo` keeps the CPU copies (A/B comparison of #628 step 4; desktops too since #378, original #3320). */
const KEEP_GEO = typeof location !== 'undefined' && /[?&]keepgeo\b/.test(location.search);
const GEO_FREE = ['normal', 'uv', 'uv1', 'color', 'plantWind'];
const noop = () => {};
let canaryOn = false;
const reported = new WeakSet();
/** Report once per attribute through console.error (this project has no crash log; the console line is the trace, #178). */
function reportFreed(attr, what) {
  if (reported.has(attr)) return;
  reported.add(attr);
  console.error(`freeGeometryAfterUpload: a freed vertex attribute was ${what} (#628/#178)`, `attribute=${attr.cpuFreedName || attr.name || '?'}`, `geometry=${attr.cpuFreedLabel || '?'}`);
}
/**
 * Once: a copy of an attribute whose array was freed would upload an empty buffer, and marking one for upload makes three
 * throw "Resizing buffer attributes is not supported" in render (froze phones in the original, #1560, #1595, #1688). Both are
 * bugs to fix at the maker, but the second must never crash: the `needsUpdate` setter reports it once and does NOT raise
 * `version`, so the GPU keeps its stale (still valid) buffer instead of three throwing (original #1691, port #178).
 */
function canary() {
  if (canaryOn) return;
  canaryOn = true;
  const copy = THREE.BufferAttribute.prototype.copy;
  THREE.BufferAttribute.prototype.copy = function (source) {
    if (source.cpuFreed) reportFreed(source, 'cloned');
    return copy.call(this, source);
  };
  const d = Object.getOwnPropertyDescriptor(THREE.BufferAttribute.prototype, 'needsUpdate');
  if (d?.set) Object.defineProperty(THREE.BufferAttribute.prototype, 'needsUpdate', { ...d, set(v) {
    if (v === true && this.cpuFreed) { reportFreed(this, 'marked for upload'); return; }
    d.set.call(this, v);
  } });
}
/**
 * Free a geometry's CPU copies once they are on the GPU (#628 step 4). three keeps every vertex attribute array for as
 * long as the geometry lives (the phone profile held ~138 MB; desktops too since #378, original #3320, without the phone's
 * normal packing). Only the attributes the
 * shader reads and the CPU never does are released (`names`: normals, uv, vertex colours, plant-wind data); `position`
 * and `index` stay because raycasts, TriGrid, DetailCuller bounds and the architecture edges read them. After the upload
 * (three's `onUploadCallback`, fired once when the GL buffer is created) the array becomes an empty typed array of the
 * same kind: `count`/`itemSize` stay, so a raycast's uv/normal interpolation reads NaN instead of throwing. Use it ONLY
 * for geometry that is built once, not deformed, not read back and not cloned
 * AFTER it has been drawn: a clone of a freed attribute would upload an empty buffer (`cloneOfFreedAttribute` warns).
 * Returns `geo`.
 */
export function freeGeometryAfterUpload(geo, names = GEO_FREE) {
  if (KEEP_GEO || !geo?.attributes || geo.userData.keepCpu) return geo;
  if (Object.values(geo.attributes).some((a) => usageOf(a) !== 35044)) return geo; // Dynamic attributes must remain available on the CPU.
  canary();
  for (const n of names) {
    const own = geo.attributes[n], a = own?.data?.packedColor ? own.data : own; // a packed colour's array lives on its own buffer
    if (!a || a.isInterleavedBufferAttribute || !a.array?.length) continue;
    a.onUpload(() => {
      a.array = new a.array.constructor(0); a.cpuFreed = true; a.onUploadCallback = noop;
      a.cpuFreedName = n; a.cpuFreedLabel = geo.name || geo.userData.freeLabel || geo.uuid; // names for the canary's report
    });
  }
  return geo;
}

/**
 * #38 (from the original's reloadOnContextRestore at 903818f): the normals/uv freed after upload (#628) and the
 * 1×1 canvases of `freeCanvasAfterUpload` re-upload empty once a lost WebGL context is restored, so meshes stop drawing and
 * walls look like see-through edges. Reload the page instead (`reload` keeps the place and view). `allow()` is the loop
 * guard: when it refuses (a second restore within 60 s), `onSkip` offers a tap-to-reload notice. Desktops too since #378
 * (original #3320): their geometry copies are freed as well; only `&keepgeo` (nothing freed) leaves a desktop as it was.
 */
export function reloadOnContextRestore(canvas, {allow, reload, onSkip}) {
  if (!lowMemory && KEEP_GEO) return; // #378: desktops free their geometry copies too, so they need the reload as well
  let lost = false;
  canvas.addEventListener('webglcontextlost', (e) => { lost = true; e.preventDefault(); }); // lets the browser restore it
  canvas.addEventListener('webglcontextrestored', () => {
    if (!lost) return;
    if (allow()) { reload(); return; }
    console.warn('WebGL context restored again within 60 s: no second automatic reload (#38)');
    onSkip();
  });
}

/** An attribute's usage; a packed colour keeps it on its buffer. Other interleaved attributes have none, as before. */
const usageOf = (a) => (a.data?.packedColor ? a.data.usage : a.usage);

const handled = new WeakSet();
/**
 * Phones (#628 step 4) and desktops (#378, original #3320; without packing): hook `freeGeometryAfterUpload` on every mesh geometry under `root`, so each one gives its
 * normals / uv / vertex colours / plant-wind data back once it is on the GPU (also later, for things hidden until first
 * shown). Skipped: skinned meshes and morph targets (they are re-read), geometries with a dynamic attribute or a
 * `geometry.userData.keepCpu` flag (geometry that is rewritten or read after the build). Call it once the scene is built, before
 * the first draw (`renderer`: normals are only packed while it holds no geometry yet). Returns the number of geometries hooked.
 */
export function freeSceneGeometryCopies(root, renderer) {
  if (KEEP_GEO) return 0;
  const pack = lowMemory && (!renderer || renderer.info.memory.geometries === 0); // phones only: desktops keep float normals (#378); nothing uploaded yet: replacing a normal attribute would leak its GL buffer otherwise
  let n = 0;
  root.traverse((o) => {
    const g = o.geometry;
    if (!o.isMesh || o.isSkinnedMesh || !g || handled.has(g) || (g.morphAttributes && Object.keys(g.morphAttributes).length)) return;
    handled.add(g);
    if (!g.userData.freeLabel) { let p = o; while (p && !p.name) p = p.parent; g.userData.freeLabel = p?.name ? (p === o ? p.name : `${p.name}>${o.type}`) : o.type; } // a geometry has no name of its own
    if (pack) packNormals(g);
    freeGeometryAfterUpload(g);
    n++;
  });
  return n;
}

const packed = new WeakMap();
/**
 * Phones only: the normals as normalized signed bytes (4 per vertex, 4-byte aligned) instead of 3 floats: 12 → 4 bytes on the
 * GPU. Normalize each direction first (#256, original #1875): r170 LatheGeometry can emit nonunit end normals. Zero normals stay zero.
 * The axis-aligned normals of boxes and planes are exact (±127/127); each unit component is off by < 0.4 %. MUST run before the
 * geometry's first upload (the old GL buffer of an uploaded attribute would leak) — `freeSceneGeometryCopies` runs before the
 * first draw. Skipped for dynamic attributes (their normals are rewritten as floats) and `keepCpu`. Shared attributes stay shared.
 */
function packNormals(geo) {
  const a = geo.attributes.normal;
  if (!a || geo.userData.keepCpu || a.isInterleavedBufferAttribute || a.itemSize !== 3 || !(a.array instanceof Float32Array) || a.usage !== 35044
    || Object.values(geo.attributes).some((x) => x.usage !== 35044)) return;
  let q = packed.get(a);
  if (!q) {
    const out = new Int8Array(a.count * 4);
    for (let i = 0, n = a.count; i < n; i++) {
      const x = a.array[i * 3], y = a.array[i * 3 + 1], z = a.array[i * 3 + 2];
      const lengthSq = x * x + y * y + z * z, scale = lengthSq > 0 ? 127 / Math.sqrt(lengthSq) : 0;
      out[i * 4] = Math.round(x * scale); out[i * 4 + 1] = Math.round(y * scale); out[i * 4 + 2] = Math.round(z * scale);
    }
    q = new THREE.BufferAttribute(out, 4, true);
    packed.set(a, q);
  }
  geo.setAttribute('normal', q);
}

const packedData = new WeakMap(); // source attribute → its packed copy (null = left alone), so shared attributes stay shared
/**
 * Phone only (original #3404): the other data only the shader reads, in fewer bytes per vertex. Same rules as `packNormals`: before the
 * first upload, never dynamic, `keepCpu` or `bedCare` geometry. Every size stays a multiple of 4 bytes.
 * - vertex colours 12 → 8: normalized 16-bit, padded with stride 4 but still three components (a four-component colour would
 *   switch on vertex alpha and double the shader programs). Left alone outside 0…1.
 * - uv / uv1 8 → 4: half floats, only within ±1, where the error (2⁻¹²) is an eighth of a texel in the phones' 512 px textures.
 * - plantWind 16 → 8: half floats.
 */
export function packSceneShaderData(root, renderer) {
  if (!lowMemory || KEEP_GEO || (renderer && renderer.info.memory.geometries !== 0)) return;
  root.traverse((o) => { if (o.isMesh && !o.isSkinnedMesh && o.geometry && !Object.keys(o.geometry.morphAttributes ?? {}).length) packShaderData(o.geometry); });
}
function packShaderData(geo) {
  if (geo.userData.keepCpu || geo.attributes.bedCare || Object.values(geo.attributes).some((x) => usageOf(x) !== 35044)) return;
  for (const [name, make] of [['color', packColor], ['uv', packUnitHalf], ['uv1', packUnitHalf], ['plantWind', packHalf]]) {
    const a = geo.attributes[name];
    if (!a || a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute || !(a.array instanceof Float32Array)) continue;
    if (!packedData.has(a)) packedData.set(a, make(a));
    const q = packedData.get(a);
    if (!q) continue;
    (q.data ?? q).version = a.version;
    geo.setAttribute(name, q);
    freeGeometryAfterUpload(geo, [name]);
  }
}
function packColor(a) {
  if (a.itemSize !== 3 || a.array.some((v) => !(v >= 0 && v <= 1))) return null;
  const out = new Uint16Array(a.count * 4);
  for (let i = 0, n = a.count; i < n; i++) for (let k = 0; k < 3; k++) out[i * 4 + k] = Math.round(a.array[i * 3 + k] * 65535);
  const data = new THREE.InterleavedBuffer(out, 4);
  data.packedColor = true;
  return new THREE.InterleavedBufferAttribute(data, 3, 0, true);
}
function packHalf(a) {
  if (a.itemSize % 2) return null;
  // toHalfFloat cuts the 13 mantissa bits a half lacks: add half a step first, so it rounds to the nearest (0 and 1 stay exact)
  const rounded = Float32Array.from(a.array), bits = new Uint32Array(rounded.buffer);
  for (let i = 0; i < bits.length; i++) bits[i] += 0x1000;
  return new THREE.Float16BufferAttribute(Uint16Array.from(rounded, THREE.DataUtils.toHalfFloat), a.itemSize);
}
function packUnitHalf(a) { return a.array.some((v) => !(Math.abs(v) <= 1)) ? null : packHalf(a); }
