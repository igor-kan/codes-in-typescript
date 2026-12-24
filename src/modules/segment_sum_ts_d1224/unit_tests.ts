import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const st = new Core.SegmentSumTree([2, 4, 6, 8]);
assert.equal(st.querySum(1, 3), 10);
st.set(2, 10);
assert.equal(st.querySum(0, 4), 24);
