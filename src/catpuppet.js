// Public #399 (original #3552, src/cat.js's silent puppet): what an outdoor cat does with its body, as the few numbers catfigure.js turns into
// the movements of Realism Foundry 3D's cat. No character or interaction state. Living habits (#322, original #2125) come from catlife.js.
import * as THREE from 'three';
import { CAT_LIFE, CAT_WALK } from './config.js';
import { TailMotion, groomKind, flankLick, earTwitch, approach, hash01 } from './catlife.js';
import { CatFigure } from './catfigure.js';
const smooth = (a, b, t) => { const x = THREE.MathUtils.clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => a + (b - a) * k;
/** Besides walking, sitting and turning its head, each 0 … 1. */
const STILL = { groom: 0, lick: 0, climb: 0, jaw: 0 };

export class CatPuppet {
  /** `fur`: one of Foundry's coats. `object` holds the body, which is made when `figure.want` asks. */
  constructor(fur = 'grey', seed = 0) {
    const object = new THREE.Group(), head = new THREE.Object3D(), tailGroup = new THREE.Object3D(); // (head and tail: only their turns)
    Object.assign(this, { object, head, tailGroup, figure: new CatFigure(object, fur), stand: 0, wantStand: 0, gaitAmp: 0, gaitPhase: 0, walked: false, stepped: 0,
      lifeSeed: seed | 0, lifeT: 0, mood: 'calm', yawNow: 0, lastYaw: null, earCur: [0, 0], wantWrap: 0, tailWrap: 0, bow: null, tailMotion: new TailMotion(seed), tailBend: 0, tailLift: 0,
      act: { ...STILL }, shut: false, asleep: false });
  }
  /** Before the behaviour of a frame: sitting, nothing held up, the eyes open. */
  atEase() {
    Object.assign(this, { wantStand: 0, walked: false, shut: false, asleep: false, wantWrap: 0, bow: null });
    Object.assign(this.act, STILL); this.head.rotation.set(0, 0, 0); this.tailGroup.rotation.set(0, 0, 0);
  }
  /** Walked `m` metres this frame: the legs move on in the gait. */
  stride(m) { this.gaitPhase = (this.gaitPhase + m / this.figure.stride() * 2 * Math.PI) % (2 * Math.PI); this.stepped += m; this.walked = true; }

  /** One grooming frame at `t` (the 6 s washing cycle): the face (paw licked, wiped over the face) or, some cycles, the flank. */
  groom(t) {
    const c = t % 6;
    if (groomKind(this.lifeSeed, t) === 'flank') {
      const { turn, lick } = flankLick(c, t), side = hash01(this.lifeSeed, Math.floor(t / 6)) < 0.5 ? -1 : 1;
      this.head.rotation.set(0.5 * turn + 0.12 * lick, 1.2 * turn * side, 0.25 * turn * side);
      this.tailGroup.rotation.y = 0.06 * Math.sin(t * 2.3) * (1 - turn);
      return;
    }
    const up = smooth(0.0, 0.5, c) * (1 - smooth(3.2, 3.7, c)), wipe = smooth(2.0, 2.4, c) * (1 - smooth(2.9, 3.2, c)), lick = Math.sin(t * 13) * 0.5 + 0.5, idle = 1 - up;
    // the paw comes up to the muzzle, the head bends down to it and licks, then the paw wipes over the ear; between: a slow look around
    Object.assign(this.act, { groom: up, lick: Math.max(wipe, 0.18 * lick * up), jaw: 0.25 * lick * up * (1 - wipe) });
    this.head.rotation.set(0.06 * lick * up * (1 - wipe), idle * 0.35 * Math.sin(t * 0.7), 0.15 * wipe);
    this.tailGroup.rotation.y = 0.08 * Math.sin(t * 2.3) * idle;
  }
  /** Sitting idle, not grooming: the tail round the paws (`wrap`) or not, a slow look about. */
  sitLook(t, wrap) {
    this.head.rotation.set(0.04 * Math.sin(t * 0.23), 0.4 * Math.sin(t * 0.5) + 0.12 * Math.sin(t * 1.3), 0.05 * Math.sin(t * 0.4));
    this.wantWrap = wrap ? 1 : 0;
  }
  /** The ears and the tail. The public cats are passive scenery: the ears only twitch, they never turn to the visitor. */
  live(dt, k) {
    const t = this.lifeT, yaw = this.yawNow;
    [-1, 1].forEach((side, i) => { this.earCur[i] = approach(this.earCur[i], this.mood === 'sleep' || !(t > 0) ? 0 : earTwitch(this.lifeSeed, side, t), CAT_LIFE.ears.speed * dt); });
    const turn = this.lastYaw == null || !(dt > 0) ? 0 : Math.atan2(Math.sin(yaw - this.lastYaw), Math.cos(yaw - this.lastYaw)) / dt;
    this.lastYaw = yaw;
    const m = this.tailMotion.step(dt, { turn, mood: this.mood, t });
    // lying round it on the ground the tail only stirs (and less still wrapped round the paws); on its feet it swings
    this.tailBend = m.bend * mix(mix(0.35, 0.15, this.tailWrap), 1, k); this.tailLift = m.lift * k;
  }
  /** Ease what comes and goes and hand it all to the model; runs after the behaviour every frame. `dt` 0 takes the pose at once. */
  pose(dt) {
    const d = (this.wantStand && this.figure.asleep > 0.05 && dt > 0 ? 0 : this.wantStand) - this.stand; // (it uncurls before it gets up)
    this.stand = dt > 0 ? this.stand + Math.sign(d) * Math.min(Math.abs(d), dt / CAT_WALK.rise) : this.wantStand;
    const da = (this.walked ? 1 : 0) - this.gaitAmp;
    this.gaitAmp += dt > 0 ? Math.sign(da) * Math.min(Math.abs(da), dt / 0.2) : da;
    const k = smooth(0, 1, this.stand), wrap = this.wantWrap * (1 - k);
    this.tailWrap = dt > 0 ? approach(this.tailWrap, wrap, dt / CAT_LIFE.sit.wrap) : wrap;
    this.live(dt, k);
    this.figure.update(this, dt);
    this.stepped = 0;
  }
}
