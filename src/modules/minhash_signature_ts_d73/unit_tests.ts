import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const sigA = Core.minHashSignature(["alpha", "beta", "gamma"], 12);
const sigB = Core.minHashSignature(["alpha", "beta", "gamma"], 12);
assert.equal(sigA.hashes.length, 12);
assert.equal(Core.jaccardEstimate(sigA, sigB), 1);
assert.deepEqual(Core.minHashSignature([], 4), { hashes: [4294967295, 4294967295, 4294967295, 4294967295], k: 4 });
assert.equal(Core.exactJaccard(["x", "y"], ["y", "z"]), 1 / 3);
assert.equal(Core.exactJaccard(["x"], ["x"]), 1);
assert.equal(Core.exactJaccard(["x"], ["y"]), 0);
assert.equal(Core.exactJaccard([], []), 1);
let rejected = false;
try {
  Core.minHashSignature(["a"], 0);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.jaccardEstimate(sigA, Core.minHashSignature(["a"], 5));
} catch {
  rejected = true;
}
assert.equal(rejected, true);
