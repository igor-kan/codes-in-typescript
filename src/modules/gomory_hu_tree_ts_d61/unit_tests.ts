import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const g = new Core.GomoryHu(4, [
  { u: 0, v: 1, cap: 10 }, { u: 2, v: 3, cap: 10 },
  { u: 0, v: 2, cap: 1 }, { u: 1, v: 3, cap: 1 },
]);
assert.equal(g.minCut(0, 1), 11);
assert.equal(g.minCut(2, 3), 11);
assert.equal(g.minCut(0, 2), 2);
assert.equal(g.cutTree().edges.length, 3);
