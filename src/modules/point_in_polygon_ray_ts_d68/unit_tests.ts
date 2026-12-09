import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const square = [
  { x: 0, y: 0 },
  { x: 4, y: 0 },
  { x: 4, y: 4 },
  { x: 0, y: 4 },
];
const middle = Core.pointInPolygon(square, { x: 2, y: 2 });
assert.equal(middle.inside, true);
assert.equal(middle.boundary, false);
const outside = Core.pointInPolygon(square, { x: 5, y: 2 });
assert.equal(outside.inside, false);
const corner = Core.pointInPolygon(square, { x: 0, y: 0 });
assert.equal(corner.inside, true);
assert.equal(corner.boundary, true);
const edge = Core.pointInPolygon(square, { x: 2, y: 4 });
assert.equal(edge.boundary, true);
const concave = [
  { x: 0, y: 0 },
  { x: 4, y: 0 },
  { x: 4, y: 4 },
  { x: 2, y: 1 },
  { x: 0, y: 4 },
];
assert.equal(Core.pointInPolygon(concave, { x: 2, y: 0.5 }).inside, true);
assert.equal(Core.pointInPolygon(concave, { x: 2, y: 3 }).inside, false);
assert.equal(Core.pointInPolygon([], { x: 0, y: 0 }).inside, false);
assert.equal(Core.pointInPolygon([{ x: 0, y: 0 }], { x: 0, y: 0 }).inside, false);
