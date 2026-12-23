import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const ft = new Core.FenwickTree(8);
for (let i = 0; i < 8; i++) ft.add(i, i + 1);
assert.equal(ft.rangeSum(2, 5), 3 + 4 + 5 + 6);
