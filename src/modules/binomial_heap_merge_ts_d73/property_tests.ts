import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 730100;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 60; trial++) {
  const heap = new Core.BinomialHeap();
  const values: number[] = [];
  const n = 1 + (rnd() % 30);
  for (let i = 0; i < n; i++) {
    const v = (rnd() % 1000) - 500;
    heap.insert(v);
    values.push(v);
  }
  values.sort((a, b) => a - b);
  assert.equal(heap.size(), n);
  assert.equal(heap.peek(), values[0]);
  for (const expected of values) {
    assert.equal(heap.extractMin(), expected);
  }
  assert.equal(heap.size(), 0);
  const a = new Core.BinomialHeap();
  const b = new Core.BinomialHeap();
  const merged: number[] = [];
  const na = 1 + (rnd() % 15);
  const nb = 1 + (rnd() % 15);
  for (let i = 0; i < na; i++) {
    const v = (rnd() % 200) - 100;
    a.insert(v);
    merged.push(v);
  }
  for (let i = 0; i < nb; i++) {
    const v = (rnd() % 200) - 100;
    b.insert(v);
    merged.push(v);
  }
  a.meld(b);
  merged.sort((x, y) => x - y);
  assert.equal(a.size(), merged.length);
  assert.equal(b.size(), 0);
  for (const expected of merged) {
    assert.equal(a.extractMin(), expected);
  }
}
