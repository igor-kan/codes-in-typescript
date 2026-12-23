import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const heap = new Core.BinomialHeap();
heap.insert(5);
heap.insert(1);
heap.insert(3);
heap.insert(9);
heap.insert(2);
assert.equal(heap.size(), 5);
assert.equal(heap.peek(), 1);
assert.equal(heap.stats().minKey, 1);
assert.equal(heap.extractMin(), 1);
assert.equal(heap.extractMin(), 2);
assert.equal(heap.size(), 3);
const left = new Core.BinomialHeap();
left.insert(4);
left.insert(8);
const right = new Core.BinomialHeap();
right.insert(2);
right.insert(7);
left.meld(right);
assert.equal(left.size(), 4);
assert.equal(right.size(), 0);
assert.equal(left.extractMin(), 2);
assert.equal(left.extractMin(), 4);
let rejected = false;
try {
  new Core.BinomialHeap().extractMin();
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  left.meld(left);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
