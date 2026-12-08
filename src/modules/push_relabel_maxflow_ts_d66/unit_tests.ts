import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const edges: Array<[number, number, number]> = [
  [0, 1, 10],
  [0, 2, 10],
  [1, 2, 2],
  [1, 3, 8],
  [2, 3, 10],
];
const result = Core.pushRelabelMaxFlow(4, 0, 3, edges);
assert.equal(result.maxFlow, 18);
assert.equal(result.source, 0);
assert.equal(result.sink, 3);
assert.equal(Core.pushRelabelMaxFlow(3, 0, 2, [[0, 1, 7], [1, 2, 5]]).maxFlow, 5);
assert.equal(Core.pushRelabelMaxFlow(2, 0, 1, []).maxFlow, 0);
assert.equal(Core.pushRelabelMaxFlow(2, 0, 1, [[0, 1, 3]]).maxFlow, 3);
assert.equal(Core.pushRelabelMaxFlow(4, 0, 3, [[0, 1, 4], [2, 3, 4]]).maxFlow, 0);
assert.equal(Core.pushRelabelMaxFlow(3, 0, 2, [[0, 1, 100], [1, 2, 1]]).maxFlow, 1);
