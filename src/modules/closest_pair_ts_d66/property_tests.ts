import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 660005;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const bruteForce = (points: Array<{ x: number; y: number }>): number => {
  let best = Infinity;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const value = dx * dx + dy * dy;
      if (value < best) best = value;
    }
  }
  return best;
};
for (let trial = 0; trial < 50; trial++) {
  const n = 2 + (rnd() % 39);
  const points: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < n; i++) {
    points.push({ x: (rnd() % 41) - 20, y: (rnd() % 41) - 20 });
  }
  const result = Core.closestPair(points);
  const expected = Math.sqrt(bruteForce(points));
  assert.equal(result.distance, expected);
  ensureTrue(result.left >= 0 && result.left < n, "left index in range");
  ensureTrue(result.right >= 0 && result.right < n, "right index in range");
  ensureTrue(result.left !== result.right, "pair uses distinct points");
  const dx = points[result.left].x - points[result.right].x;
  const dy = points[result.left].y - points[result.right].y;
  const realised = Math.sqrt(dx * dx + dy * dy);
  ensureTrue(Math.abs(realised - result.distance) < 1e-9, "reported pair realises the reported distance");
}
