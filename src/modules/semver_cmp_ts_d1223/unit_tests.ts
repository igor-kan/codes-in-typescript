import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.compareSemVer("1.0.0-alpha.1", "1.0.0-alpha.beta"), -1);
assert.equal(Core.compareSemVer("1.0.0-beta", "1.0.0"), -1);
