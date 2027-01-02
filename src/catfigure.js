import * as THREE from 'three';
import { CAT_MODEL as M, CAT_WALK } from './config.js';
import { lowMemory as phone } from './lowmemory.js';

// Public #399 (original #3552, src/catfigure.js; petting, carrying, breeds and personal coats left out): every outdoor cat is Realism Foundry
// 3D's cat (src/foundry-cat.js, loaded when the first one is needed). outdoorcats.js says what a cat does as a few numbers (how far up it
// stands, where the head turns, whether it licks a paw); this file turns them into the model's own movements, makes the model a few
// milliseconds at a time and keeps the ones just used. The model stands life-size on y = 0 and faces +z. `figurePose` is pure.

export const modelOptions = (fur, detail = 'light') => ({ breed: 'shorthair', age: 'adult', coat: fur, eyes: 'usual', detail, meshes: 'merged' });

const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = (t) => t * t * (3 - 2 * t);

/** What a cat (catpuppet.js) is doing → the model's numbers. `asleep` 0 … 1: how far it has curled up. */
export function figurePose(cat, { asleep = 0, run = 0 } = {}) {
  const a = cat.act, h = cat.head.rotation, k = smooth(clamp(cat.stand, 0, 1)), bow = cat.bow?.k ?? 0;
  const curl = clamp(2 * asleep - 1, 0, 1), down = clamp(2 * asleep, 0, 1);
  return {
    hips: k * (1 - down), chest: (1 - .85 * bow) * (1 - down), look: 1, turn: h.y / .9, nod: h.x, tilt: h.z / .4,
    eyes: cat.shut ? 0 : 1, jaw: a.jaw, run, strides: 1 + cat.gaitPhase / (2 * Math.PI), halt: 1 - cat.gaitAmp,
    groom: a.groom, lick: a.lick, climb: a.climb, curl,
    wrap: cat.tailWrap * (1 - k), tail: clamp(cat.tailLift + .7 * bow, -1, 1), wag: (cat.tailGroup.rotation.y + cat.tailBend) * (1 - curl),
    earLeft: cat.earCur[1], earRight: -cat.earCur[0], breath: M.breath[0] * (.5 + .5 * Math.sin(cat.lifeT * M.breath[1])),
  };
}
// Phases, and what the behaviours have already eased themselves.
const DIRECT = new Set(['strides', 'halt', 'hips', 'chest', 'curl', 'wrap', 'tail', 'breath', 'look', 'climb']);
const QUICK = new Set(['eyes', 'jaw', 'lick']);

// --- making the models -----------------------------------------------------------------------------------------------------------------
let library;
const loadLibrary = () => (library ??= import('./foundry-cat.js'));
const jobs = [], spare = new Map(); // `spare`: models nobody shows just now, newest last
let working = false;

const turn = () => new Promise((done) => (typeof requestAnimationFrame === 'function' && !document.hidden ? requestAnimationFrame(() => done()) : setTimeout(done, 0)));
async function work() {
  working = true;
  for (let job; (job = jobs.shift());) {
    if (job.dropped) continue;
    try {
      const { catSteps } = await loadLibrary();
      let until = 0;
      const steps = catSteps(job.options, () => !job.whole && performance.now() > until);
      for (;;) {
        until = performance.now() + M.buildMs[phone ? 1 : 0];
        const { done, value } = steps.next();
        if (done) { job.resolve(prepare(value, job.options)); break; }
        await turn();
      }
    } catch (error) { job.reject(error); }
  }
  working = false;
}
/** A model with these options: one kept from before, or a new one. `first`: before the others that wait; `whole`: without a break. */
function make(options, { first = false, whole = false } = {}) {
  const key = JSON.stringify(options), kept = spare.get(key)?.pop();
  if (kept) { if (!spare.get(key).length) spare.delete(key); return { promise: Promise.resolve(kept), model: kept, drop() {} }; }
  const job = { options, whole };
  job.promise = new Promise((resolve, reject) => Object.assign(job, { resolve, reject }));
  job.drop = () => { job.dropped = true; };
  if (first) jobs.unshift(job); else jobs.push(job);
  if (!working) work();
  return job;
}
function keep(model) {
  model.root.removeFromParent();
  const list = spare.get(model.key) ?? [];
  spare.delete(model.key); list.push(model); spare.set(model.key, list);
  for (let n = [...spare.values()].reduce((s, l) => s + l.length, 0); n > M.spare; n--) {
    const [key, old] = spare.entries().next().value;
    discard(old.shift()); if (!old.length) spare.delete(key);
  }
}
function discard(model) {
  model.root.traverse((o) => {
    o.geometry?.dispose(); o.skeleton?.dispose();
    if (o.material) { for (const v of Object.values(o.material)) if (v?.isTexture && !v.userData.shared) v.dispose(); o.material.dispose(); }
  });
}

function prepare(made, options) {
  const model = { ...made, key: JSON.stringify(options), detail: options.detail, meshes: [] };
  made.root.updateMatrixWorld(true);
  made.root.traverse((o) => { if (o.isMesh) { model.meshes.push(o); o.material.transparent = true; } }); // (a cat fades in and out; one program for both)
  return model;
}

const a = new THREE.Vector3(), b = new THREE.Vector3();

/** One cat's body under `parent`. `want(detail)` makes it ready, `show(detail)` picks what is drawn: that one, or else the best there is. */
export class CatFigure {
  constructor(parent, fur) { Object.assign(this, { parent, fur, models: {}, waiting: {}, pose: null, asleep: 0, run: 0, level: null, fresh: 0 }); }
  want(detail, how) {
    if (this.models[detail]) return Promise.resolve(this);
    if (this.waiting[detail]) return this.waiting[detail].promise.then(() => this);
    const job = this.waiting[detail] = make(modelOptions(this.fur, detail), how);
    const take = (model) => {
      if (this.waiting[detail] !== job) { keep(model); return this; } // not wanted any more
      delete this.waiting[detail];
      this.models[detail] = model;
      this.fresh = this.current ? 1 : 0;
      for (const m of model.meshes) { m.raycast = () => {}; m.userData.noDetail = true; m.receiveShadow = true; } // scenery only, never a target; outdoorcats.js has its own distance rule
      model.root.visible = false;
      this.parent.add(model.root);
      this.parent.updateWorldMatrix(true, true);
      if (this.pose) this.apply(model);
      this.show(this.level ?? detail);
      this.onReady?.(model);
      return this;
    };
    if (job.model) { take(job.model); return Promise.resolve(this); }
    job.promise = job.promise.then(take, (error) => { delete this.waiting[detail]; console.warn('cat model failed', error); return this; });
    return job.promise;
  }
  /** Let go of one level of detail, or of the whole body. */
  release(detail) {
    for (const d of detail ? [detail] : [...Object.keys(this.models), ...Object.keys(this.waiting)]) {
      if (this.waiting[d]) { const job = this.waiting[d]; delete this.waiting[d]; job.drop?.(); }
      if (this.models[d]) { keep(this.models[d]); delete this.models[d]; }
    }
    if (this.level) this.show(this.level);
  }
  show(detail) {
    this.level = detail;
    const order = [detail, 'light', 'distant'], best = order.find((d) => this.models[d]);
    for (const [d, m] of Object.entries(this.models)) m.root.visible = d === best;
    this.current = this.models[best] ?? null;
    if (this.current) this.fade();
  }
  fade() { const o = smooth(clamp(this.fresh, 0, 1)); for (const m of this.current?.meshes ?? []) { m.material.opacity = o; m.visible = o > .004; } }
  /** Metres in one stride, at a walk or a run. */
  stride() { return this.current?.stride(this.run) ?? CAT_WALK.stride; }
  /** Move the body to what `cat` does now. `dt` 0 takes the pose at once. */
  update(cat, dt) {
    const toSleep = cat.asleep ? 1 : 0, step = dt / (toSleep ? M.curl[0] : M.curl[1]);
    this.asleep = dt > 0 ? this.asleep + clamp(toSleep - this.asleep, -step, step) : toSleep;
    const speed = dt > 0 ? cat.stepped / dt : 0;
    this.run += (clamp((speed - M.run[0]) / (M.run[1] - M.run[0]), 0, 1) - this.run) * (dt > 0 ? 1 - Math.exp(-dt * 5) : 1);
    const next = figurePose(cat, { asleep: this.asleep, run: this.run }), now = this.pose;
    if (!now || !(dt > 0)) this.pose = next;
    else for (const key in next) now[key] = DIRECT.has(key) ? next[key] : now[key] + (next[key] - now[key]) * (1 - Math.exp(-dt * (QUICK.has(key) ? M.quick : M.ease)));
    if (this.fresh < 1 && this.current) { this.fresh = dt > 0 ? Math.min(1, this.fresh + dt / M.appear) : 1; this.fade(); }
    if (this.current) this.apply(this.current);
  }
  apply(model) {
    const p = this.pose, { root, joints } = model;
    model.setPose(p);
    root.position.set(0, 0, 0);
    if (p.climb > 0) { // on a wall the middle of the body is where the cat is
      root.updateMatrixWorld(true);
      const h = this.local(joints.Chest, a.set(0, 0, 0)).y, m = this.local(joints.Hips, b.set(0, 0, 0)).y;
      root.position.y -= p.climb * (h + m) / 2;
    }
  }
  /** A point in a joint's frame, in the cat's own. */
  local(joint, out) { joint.updateWorldMatrix(true, false); return this.parent.worldToLocal(joint.localToWorld(out)); }
}
/** How many models are made, waiting and kept (the tests). */
export const figureStats = () => ({ waiting: jobs.length + (working ? 1 : 0), spare: [...spare.values()].reduce((s, l) => s + l.length, 0) });
