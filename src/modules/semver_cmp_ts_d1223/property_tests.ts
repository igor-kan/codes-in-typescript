import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
assert.equal(Core.compareSemVer("1.2.3+build.1", "1.2.3+build.9"), 0);
assert.equal(Core.compareSemVer("2.0.0", "1.99.99"), 1);
