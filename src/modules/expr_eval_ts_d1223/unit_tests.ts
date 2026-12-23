import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.evaluateArithmetic("2 + 3 * (4 - 1)"), 11);
assert.equal(Core.evaluateArithmetic("-(10 / 2) + 8"), 3);
