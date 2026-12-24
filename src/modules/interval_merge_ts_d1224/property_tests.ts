import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
assert.deepEqual(Core.mergeSpans([{ lo: 5, hi: 7 }, { lo: 1, hi: 3 }, { lo: 2, hi: 6 }]), [{ lo: 1, hi: 7 }]);
