import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const grid: number[][] = [
  [0, 1, 2, 3],
  [1, 0, 4, 2],
  [2, 4, 0, 1],
  [3, 2, 1, 0],
];
const result = Core.heldKarp(grid);
assert.equal(result.cost, 6);
assert.equal(result.tour.length, 4);
assert.equal(result.tour[0], 0);
let tourCost = 0;
for (let i = 0; i + 1 < result.tour.length; i++) tourCost += grid[result.tour[i]][result.tour[i + 1]];
tourCost += grid[result.tour[result.tour.length - 1]][0];
assert.equal(tourCost, result.cost);
assert.equal(Core.heldKarp([]).cost, 0);
assert.equal(Core.heldKarp([]).tour.length, 0);
assert.equal(Core.heldKarp([[0]]).cost, 0);
assert.equal(Core.heldKarp([[0]]).tour.join(","), "0");
const pair = Core.heldKarp([[0, 5], [5, 0]]);
assert.equal(pair.cost, 10);
assert.equal(pair.tour.join(","), "0,1");
const line = Core.heldKarp([[0, 2, 9], [2, 0, 3], [9, 3, 0]]);
assert.equal(line.cost, 14);
assert.equal(line.tour.length, 3);
assert.equal(line.tour[0], 0);
