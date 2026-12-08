import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const sample: Array<{ x: number; y: number }> = [
  { x: 0, y: 0 },
  { x: 3, y: 4 },
  { x: 10, y: 0 },
];
const result = Core.closestPair(sample);
assert.equal(result.distance, 5);
const unit = Core.closestPair([{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 5, y: 5 }]);
assert.equal(unit.distance, 1);
assert.equal([unit.left, unit.right].sort((a, b) => a - b).join(","), "0,1");
const duplicate = Core.closestPair([{ x: 7, y: 7 }, { x: 7, y: 7 }, { x: 20, y: 20 }]);
assert.equal(duplicate.distance, 0);
const vertical = Core.closestPair([{ x: 0, y: 0 }, { x: 0, y: 2 }, { x: 0, y: 5 }, { x: 0, y: 9 }]);
assert.equal(vertical.distance, 2);
const pair = Core.closestPair([{ x: -1, y: -1 }, { x: 2, y: 3 }]);
assert.equal(pair.distance, 5);
assert.equal([pair.left, pair.right].sort((a, b) => a - b).join(","), "0,1");
