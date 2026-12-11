import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const stream = [10, 20, 30, 40, 50, 60, 70, 80];
const first = Core.reservoirSample(stream, 3, 690);
const second = Core.reservoirSample(stream, 3, 690);
assert.equal(first.sample.length, 3);
assert.equal(first.seen, 8);
assert.deepEqual(first.sample, second.sample);
const all = Core.reservoirSample(stream, 20, 1);
assert.deepEqual(all.sample, stream);
assert.equal(all.sample.length, 8);
assert.equal(Core.reservoirSample(stream, 0, 7).sample.length, 0);
assert.equal(Core.reservoirSample([], 4, 3).sample.length, 0);
assert.equal(Core.reservoirSample([9], 1, 3).sample[0], 9);
const others = Core.reservoirSample(stream, 3, 691);
assert.equal(others.sample.length, 3);
let rejected = false;
try {
  Core.reservoirSample(stream, -1, 1);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
