import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.deepEqual(Core.mergeSpans([{ lo: 1, hi: 3 }, { lo: 2, hi: 6 }, { lo: 8, hi: 10 }]), [{ lo: 1, hi: 6 }, { lo: 8, hi: 10 }]);
