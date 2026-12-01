import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 20260101;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const queue = new Core.DoubleEndedPriorityQueue();
const model: number[] = [];
for (let step = 0; step < 300; step++) {
  const action = rnd() % 3;
  if (action === 0 || model.length === 0) {
    const value = rnd() % 100;
    queue.insert(value);
    model.push(value);
  } else if (action === 1) {
    model.sort((a, b) => a - b);
    const expected = model[0];
    model.shift();
    assert.equal(queue.extractMin(), expected);
  } else {
    model.sort((a, b) => a - b);
    const expected = model[model.length - 1];
    model.pop();
    assert.equal(queue.extractMax(), expected);
  }
  assert.equal(queue.size(), model.length);
  if (model.length > 0) {
    const ordered = model.slice().sort((a, b) => a - b);
    assert.equal(queue.min(), ordered[0]);
    assert.equal(queue.max(), ordered[ordered.length - 1]);
    ensureTrue(queue.summary().size === model.length, "live size matches model");
  }
}
