import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.minCoinChange([1, 5, 10, 25], 11).minCoins, 2);
assert.equal(Core.minCoinChange([1, 5, 10, 25], 30).minCoins, 2);
assert.equal(Core.minCoinChange([1, 5, 10, 25], 0).minCoins, 0);
assert.equal(Core.minCoinChange([2], 3).minCoins, -1);
assert.equal(Core.minCoinChange([1], 7).minCoins, 7);
assert.equal(Core.minCoinChange([1, 3, 4], 6).minCoins, 2);
assert.equal(Core.minCoinChange([], 5).minCoins, -1);
assert.equal(Core.minCoinChange([], 0).minCoins, 0);
const result = Core.minCoinChange([2, 5], 13);
assert.equal(result.amount, 13);
assert.equal(result.minCoins, 5);
let rejected = false;
try {
  Core.minCoinChange([1], -1);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
