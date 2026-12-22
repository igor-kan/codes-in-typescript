import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.josephusSurvivor(7, 3), 4);
assert.equal(Core.josephusSurvivor(5, 2), 3);
assert.equal(Core.josephusSurvivor(1, 9), 1);
assert.equal(Core.josephusSurvivor(10, 1), 10);
assert.deepEqual(Core.josephusEliminationOrder(5, 2), [2, 4, 1, 5, 3]);
assert.deepEqual(Core.josephusEliminationOrder(7, 3), [3, 6, 2, 7, 5, 1, 4]);
const round = Core.josephusRound(5, 2);
assert.equal(round.survivor, 3);
assert.equal(round.eliminationOrder.length, 5);
let rejected = false;
try {
  Core.josephusSurvivor(0, 3);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
rejected = false;
try {
  Core.josephusEliminationOrder(5, 0);
} catch {
  rejected = true;
}
assert.equal(rejected, true);
