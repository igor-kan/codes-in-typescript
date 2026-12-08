import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const square = [
  { x: 0, y: 0 },
  { x: 2, y: 0 },
  { x: 2, y: 2 },
  { x: 0, y: 2 },
  { x: 1, y: 1 },
  { x: 1, y: 0 },
];
const box = Core.jarvisHull(square);
assert.equal(box.hull.length, 4);
assert.equal(box.area2, 8);
const triangle = Core.jarvisHull([
  { x: 0, y: 0 },
  { x: 4, y: 0 },
  { x: 0, y: 3 },
  { x: 1, y: 1 },
]);
assert.equal(triangle.hull.length, 3);
assert.equal(triangle.area2, 12);
const line = Core.jarvisHull([
  { x: 0, y: 0 },
  { x: 1, y: 1 },
  { x: 2, y: 2 },
]);
assert.equal(line.hull.length, 2);
assert.equal(line.area2, 0);
assert.equal(Core.jarvisHull([]).hull.length, 0);
assert.equal(Core.jarvisHull([{ x: 5, y: 5 }]).hull.length, 1);
const duplicate = Core.jarvisHull([{ x: 0, y: 0 }, { x: 0, y: 0 }]);
assert.equal(duplicate.hull.length, 1);
assert.equal(duplicate.area2, 0);
