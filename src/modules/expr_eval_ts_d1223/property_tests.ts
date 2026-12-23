import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
assert.equal(Core.evaluateArithmetic("((2 + 4) * (5 - 2)) / 3"), 6);
