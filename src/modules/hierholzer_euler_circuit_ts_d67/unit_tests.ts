import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const triangle = Core.eulerianCircuit(3, [[0, 1], [1, 2], [2, 0]]);
assert.equal(triangle.ok, true);
assert.equal(triangle.edges, 3);
assert.equal(triangle.circuit.length, 4);
assert.equal(triangle.circuit[0], triangle.circuit[3]);
const empty = Core.eulerianCircuit(0, []);
assert.equal(empty.ok, true);
assert.equal(empty.circuit.length, 0);
const path = Core.eulerianCircuit(3, [[0, 1], [1, 2]]);
assert.equal(path.ok, false);
const twoCycles = Core.eulerianCircuit(6, [
  [0, 1], [1, 2], [2, 0],
  [3, 4], [4, 5], [5, 3],
]);
assert.equal(twoCycles.ok, false);
const doubled = Core.eulerianCircuit(3, [
  [0, 1], [0, 1], [1, 2], [1, 2], [2, 0], [2, 0],
]);
assert.equal(doubled.ok, true);
assert.equal(doubled.edges, 6);
assert.equal(doubled.circuit.length, 7);
const loop = Core.eulerianCircuit(1, [[0, 0]]);
assert.equal(loop.ok, true);
assert.equal(loop.circuit.length, 2);
assert.equal(loop.circuit[0], 0);
