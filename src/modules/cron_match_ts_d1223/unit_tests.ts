import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.cronMatches("*/15 9-17 * * 1-5", { minute: 30, hour: 14, dom: 10, month: 6, dow: 3 }), true);
assert.equal(Core.cronMatches("*/15 9-17 * * 1-5", { minute: 17, hour: 14, dom: 10, month: 6, dow: 3 }), false);
