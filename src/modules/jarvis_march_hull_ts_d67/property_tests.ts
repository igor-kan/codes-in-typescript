import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 670002;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const referenceArea2 = (points: Array<{ x: number; y: number }>): number => {
  const unique: Array<{ x: number; y: number }> = [];
  const seen = new Set<string>();
  for (const point of points) {
    const key = `${point.x}:${point.y}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(point);
    }
  }
  if (unique.length < 3) return 0;
  unique.sort((a, b) => a.x - b.x || a.y - b.y);
  const build = (src: Array<{ x: number; y: number }>): Array<{ x: number; y: number }> => {
    const out: Array<{ x: number; y: number }> = [];
    for (const point of src) {
      while (out.length >= 2) {
        const o = out[out.length - 2];
        const a = out[out.length - 1];
        const turn = (a.x - o.x) * (point.y - o.y) - (a.y - o.y) * (point.x - o.x);
        if (turn <= 0) out.pop();
        else break;
      }
      out.push(point);
    }
    out.pop();
    return out;
  };
  const lower = build(unique);
  const upper = build(unique.slice().reverse());
  const chain = lower.concat(upper);
  let area = 0;
  for (let i = 0; i < chain.length; i++) {
    const a = chain[i];
    const b = chain[(i + 1) % chain.length];
    area += a.x * b.y - a.y * b.x;
  }
  return Math.abs(area);
};
for (let trial = 0; trial < 60; trial++) {
  const count = 1 + (rnd() % 30);
  const points: Array<{ x: number; y: number }> = [];
  const seen = new Set<string>();
  for (let i = 0; i < count; i++) {
    const x = (rnd() % 41) - 20;
    const y = (rnd() % 41) - 20;
    const key = `${x}:${y}`;
    if (!seen.has(key)) {
      seen.add(key);
      points.push({ x, y });
    }
  }
  const result = Core.jarvisHull(points);
  const expected = referenceArea2(points);
  ensureTrue(
    Math.abs(result.area2 - expected) < 1e-9,
    "doubled hull area matches the monotone-chain reference",
  );
  ensureTrue(result.hull.length <= points.length, "hull cannot exceed the point count");
  const used = new Set<number>();
  for (const index of result.hull) {
    ensureTrue(index >= 0 && index < points.length, "hull index in range");
    ensureTrue(!used.has(index), "hull indices are distinct");
    used.add(index);
  }
  if (result.hull.length >= 3) {
    let signed = 0;
    for (let i = 0; i < result.hull.length; i++) {
      const a = points[result.hull[i]];
      const b = points[result.hull[(i + 1) % result.hull.length]];
      signed += a.x * b.y - a.y * b.x;
    }
    ensureTrue(signed >= -1e-9, "hull orientation is counter-clockwise");
    for (let i = 0; i < result.hull.length; i++) {
      const a = points[result.hull[i]];
      const b = points[result.hull[(i + 1) % result.hull.length]];
      for (const point of points) {
        const turn = (b.x - a.x) * (point.y - a.y) - (b.y - a.y) * (point.x - a.x);
        ensureTrue(turn >= -1e-9, "every point lies on the inner side of each hull edge");
      }
    }
  }
}
