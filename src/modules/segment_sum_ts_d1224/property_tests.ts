import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const st = new Core.SegmentSumTree([1, 2, 3, 4, 5]);
assert.equal(st.querySum(0, 5), 15);
