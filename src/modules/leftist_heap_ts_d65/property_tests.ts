import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 606161;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 30; trial++) {
  const n = rnd() % 40;
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((rnd() % 101) - 50);
  const heap = Core.LeftistHeap.fromValues(values);
  const sorted = values.slice().sort((a, b) => a - b);
  assert.equal(heap.size(), n);
  assert.equal(heap.toSortedArray().join(","), sorted.join(","));
  let cursor = heap;
  const drained: number[] = [];
  while (cursor.size() > 0) {
    const step = cursor.extractMin();
    drained.push(step.min);
    cursor = step.rest;
  }
  assert.equal(drained.join(","), sorted.join(","));
  ensureTrue(heap.size() === n, "source heap survives the drain");
  ensureTrue(heap.summary().nullPathLength >= 0, "non-negative null-path length");
  const m = rnd() % 30;
  const extra: number[] = [];
  for (let i = 0; i < m; i++) extra.push((rnd() % 101) - 50);
  const other = Core.LeftistHeap.fromValues(extra);
  const combined = sorted.concat(extra).sort((a, b) => a - b);
  const merged = heap.meld(other);
  assert.equal(merged.size(), n + m);
  assert.equal(merged.toSortedArray().join(","), combined.join(","));
  ensureTrue(merged.summary().size === n + m, "meld size is additive");
  ensureTrue(other.size() === m, "melded operand is preserved");
}
