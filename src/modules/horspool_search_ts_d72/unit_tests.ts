import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.horspoolFind("abababcabab", "abab"), 0);
assert.deepEqual(Core.horspoolFindAll("abababcabab", "abab"), [0, 2, 7]);
assert.equal(Core.horspoolFind("hello world", "world"), 6);
assert.equal(Core.horspoolFind("hello", "xyz"), -1);
assert.deepEqual(Core.horspoolFindAll("aaaaa", "aa"), [0, 1, 2, 3]);
assert.equal(Core.horspoolSummary("abababcabab", "abab").occurrences, 3);
assert.equal(Core.horspoolSummary("abababcabab", "abab").firstIndex, 0);
assert.equal(Core.horspoolSummary("hello", "zz").firstIndex, -1);
let rejected = false;
try {
  Core.horspoolFind("text", "");
} catch {
  rejected = true;
}
assert.equal(rejected, true);
