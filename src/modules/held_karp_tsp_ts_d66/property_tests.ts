import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 660003;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const bruteForce = (dist: number[][]): number => {
  const n = dist.length;
  if (n <= 1) return 0;
  const order: number[] = [];
  for (let i = 1; i < n; i++) order.push(i);
  let best = Infinity;
  const permute = (start: number): void => {
    if (start === order.length) {
      let cost = dist[0][order[0]];
      for (let i = 0; i + 1 < order.length; i++) cost += dist[order[i]][order[i + 1]];
      cost += dist[order[order.length - 1]][0];
      if (cost < best) best = cost;
      return;
    }
    for (let i = start; i < order.length; i++) {
      const tmp = order[start];
      order[start] = order[i];
      order[i] = tmp;
      permute(start + 1);
      const back = order[start];
      order[start] = order[i];
      order[i] = back;
    }
  };
  permute(0);
  return best;
};
for (let trial = 0; trial < 40; trial++) {
  const n = 2 + (rnd() % 6);
  const dist: number[][] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) row.push(0);
    dist.push(row);
  }
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const w = 1 + (rnd() % 20);
      dist[i][j] = w;
      dist[j][i] = w;
    }
  }
  const result = Core.heldKarp(dist);
  const expected = bruteForce(dist);
  assert.equal(result.cost, expected);
  assert.equal(result.tour.length, n);
  assert.equal(result.tour[0], 0);
  const seen = new Set<number>();
  for (const city of result.tour) {
    ensureTrue(city >= 0 && city < n, "city index stays in range");
    ensureTrue(!seen.has(city), "tour visits each city at most once");
    seen.add(city);
  }
  ensureTrue(seen.size === n, "tour visits every city exactly once");
}
