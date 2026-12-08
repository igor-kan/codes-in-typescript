import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 660006;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 40; trial++) {
  const n = rnd() % 47;
  const values: number[] = [];
  const heap = new Core.PairingHeap();
  for (let i = 0; i < n; i++) {
    const value = (rnd() % 101) - 50;
    values.push(value);
    heap.insert(value);
  }
  const expected = values.slice().sort((a, b) => a - b);
  assert.equal(heap.size(), n);
  if (n > 0) {
    assert.equal(heap.peek(), expected[0]);
    assert.equal(heap.summary().rootKey, expected[0]);
  } else {
    assert.equal(heap.isEmpty(), true);
  }
  const drained = heap.drainSorted();
  assert.equal(drained.join(","), expected.join(","));
  ensureTrue(heap.isEmpty(), "draining empties the heap");
  ensureTrue(heap.size() === 0, "size resets after draining");
  const leftValues: number[] = [];
  const rightValues: number[] = [];
  const left = new Core.PairingHeap();
  const right = new Core.PairingHeap();
  for (let i = 0; i < values.length; i++) {
    if (i % 2 === 0) {
      leftValues.push(values[i]);
      left.insert(values[i]);
    } else {
      rightValues.push(values[i]);
      right.insert(values[i]);
    }
  }
  left.meldWith(right);
  const union = leftValues.concat(rightValues).sort((a, b) => a - b);
  assert.equal(left.size(), values.length);
  assert.equal(left.drainSorted().join(","), union.join(","));
  ensureTrue(right.isEmpty(), "melded operand becomes empty");
}
