// Public #399 (original #3552, src/catnuzzlepose.js and src/catclimb.js): the two places where a cat touches something.
import * as THREE from 'three';
import { OUTDOOR_CATS as C } from './config.js';
const v = new THREE.Vector3(), q = new THREE.Vector3();
/** Where the nose of the standing cat is in its group (m), measured on the model when it has just been made. */
export function noseShape(p, model) {
  model.setPose({}); model.root.position.set(0, 0, 0); model.root.updateMatrixWorld(true);
  p.object.worldToLocal(model.nose(v)); const shape = { y: v.y, z: v.z, radius: .006 };
  if (p.figure.pose) p.figure.apply(model);
  return shape;
}
/** The small head rub of a greeting pair (before the pose is taken). */
export function rubHeads(c, pair) {
  const t = pair.contact - C.nuzzle.settle; if (t < 0) return;
  const side = pair.cats.indexOf(c) ? 1 : -1;
  c.p.head.rotation.set(0, side * C.nuzzle.rub * Math.sin(t * C.nuzzle.rubHz[0]), side * C.nuzzle.rub * Math.sin(t * C.nuzzle.rubHz[1]));
}
/** Keep both real noses together: the whole cat shifts by the millimetres the head's turn has left (after the pose is taken). */
export function joinNoses(c, pair) {
  const t = pair.contact - C.nuzzle.settle, m = c.p.figure.current; if (t < 0 || !m) return;
  const side = pair.cats.indexOf(c) ? 1 : -1, r = side * c.nuzzleShape.radius, k = Math.min(1, t / .3);
  m.root.updateWorldMatrix(true, true);
  c.p.object.worldToLocal(q.set(pair.point.x + pair.unit.x * r, pair.point.y, pair.point.z + pair.unit.z * r)); c.p.object.worldToLocal(m.nose(v));
  m.root.position.addScaledVector(q.sub(v), k); m.root.updateMatrixWorld(true);
}
/** The climbing model keeps its paws and its belly on the plane z = 0 of its own frame: move the cat until that plane lies on the brick. */
export function alignClimb(c, s) {
  const E = C.exploration; if (c.st !== 'route' || !s.climbing || !Number.isFinite(s.wallZ) || s.contactBlend <= 0) return;
  const offset = Math.max(-E.climbMaxOffset, Math.min(E.climbMaxOffset, s.wallZ - E.climbPawInset - c.group.position.z));
  c.group.position.z += offset * s.contactBlend;
}
