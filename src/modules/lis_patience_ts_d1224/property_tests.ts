import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
assert.equal(Core.lisLength([5, 4, 3, 2, 1]), 1);
assert.equal(Core.lisLength([1, 2, 3, 4]), 4);
