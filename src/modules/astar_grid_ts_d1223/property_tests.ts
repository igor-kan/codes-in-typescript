import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const blocked = [".#.", "###", "..."];
assert.equal(Core.astarGridDistance(blocked, { r: 0, c: 0 }, { r: 2, c: 2 }), -1);
