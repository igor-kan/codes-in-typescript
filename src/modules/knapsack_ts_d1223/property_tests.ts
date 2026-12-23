import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const items = [{ weight: 3, value: 4 }, { weight: 4, value: 5 }, { weight: 2, value: 3 }];
const sol = Core.solveKnapsack(items, 5);
const wt = sol.chosen.reduce((s, i) => s + items[i].weight, 0);
assert.equal(wt <= 5, true);
assert.equal(sol.totalValue, 7);
