import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
assert.equal(Core.topoSort(2, [{ from: 0, to: 1 }, { from: 1, to: 0 }]), null);
