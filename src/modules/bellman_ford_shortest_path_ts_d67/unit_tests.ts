import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const edges = [
  { from: 0, to: 1, weight: 4 },
  { from: 0, to: 2, weight: 5 },
  { from: 1, to: 2, weight: -3 },
  { from: 2, to: 3, weight: 2 },
];
const result = Core.bellmanFord(4, 0, edges);
assert.equal(result.dist[0], 0);
assert.equal(result.dist[1], 4);
assert.equal(result.dist[2], 1);
assert.equal(result.dist[3], 3);
assert.equal(result.negativeCycle, false);
const unreachable = Core.bellmanFord(3, 0, [{ from: 1, to: 2, weight: 1 }]);
assert.equal(unreachable.dist[1], Infinity);
assert.equal(unreachable.dist[2], Infinity);
assert.equal(unreachable.negativeCycle, false);
const cycle = Core.bellmanFord(3, 0, [
  { from: 0, to: 1, weight: 1 },
  { from: 1, to: 2, weight: -3 },
  { from: 2, to: 1, weight: 1 },
]);
assert.equal(cycle.negativeCycle, true);
const single = Core.bellmanFord(1, 0, []);
assert.equal(single.dist[0], 0);
assert.equal(single.negativeCycle, false);
const isolated = Core.bellmanFord(1, 0, [{ from: 0, to: 0, weight: -1 }]);
assert.equal(isolated.negativeCycle, true);
