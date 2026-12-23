import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const sol = Core.solveKnapsack([
  { weight: 1, value: 10 }, { weight: 2, value: 15 }, { weight: 3, value: 40 },
], 4);
assert.equal(sol.totalValue, 50);
assert.deepEqual(sol.chosen, [0, 2]);
