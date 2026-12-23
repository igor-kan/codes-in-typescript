import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
assert.equal(Core.cronMatches("0,30 0 * * 0", { minute: 0, hour: 0, dom: 1, month: 1, dow: 0 }), true);
assert.equal(Core.cronMatches("0,30 0 * * 0", { minute: 0, hour: 0, dom: 1, month: 1, dow: 1 }), false);
