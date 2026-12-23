import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const ft = new Core.FenwickTree(6);
ft.add(1, 5); ft.add(3, 7); ft.add(5, 2);
assert.equal(ft.rangeSum(1, 3), 12);
assert.equal(ft.rangeSum(0, 5), 14);
