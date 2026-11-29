import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const adj = [[0, 1], [0], [1, 2], [2, 3]];
const res = Core.hopcroftKarp(4, 4, adj);
assert.equal(res.size, 4);
for (let u = 0; u < 4; u++) {
  const v = res.matchLeft[u];
  assert.equal(v >= 0, true);
  assert.equal(adj[u].includes(v), true);
  assert.equal(res.matchRight[v], u);
}
const chain = [[0, 1], [1, 2], [2, 3], [3, 4], [4]];
assert.equal(Core.hopcroftKarp(5, 5, chain).size, 5);
