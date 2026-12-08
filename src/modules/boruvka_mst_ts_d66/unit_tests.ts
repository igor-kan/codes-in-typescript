import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const graph: Array<{ u: number; v: number; weight: number }> = [
  { u: 0, v: 1, weight: 1 },
  { u: 1, v: 2, weight: 2 },
  { u: 0, v: 2, weight: 5 },
  { u: 2, v: 3, weight: 1 },
  { u: 1, v: 3, weight: 4 },
];
const result = Core.boruvkaMst(4, graph);
assert.equal(result.weight, 4);
assert.equal(result.edges.length, 3);
assert.equal(result.components, 1);
const picked = result.edges.map((edge) => edge.weight).slice().sort((a, b) => a - b);
assert.equal(picked.join(","), "1,1,2");
const forest = Core.boruvkaMst(4, [
  { u: 0, v: 1, weight: 2 },
  { u: 2, v: 3, weight: 3 },
]);
assert.equal(forest.weight, 5);
assert.equal(forest.components, 2);
assert.equal(forest.edges.length, 2);
assert.equal(Core.boruvkaMst(3, []).components, 3);
assert.equal(Core.boruvkaMst(3, []).weight, 0);
assert.equal(Core.boruvkaMst(1, []).components, 1);
assert.equal(Core.boruvkaMst(0, []).components, 0);
