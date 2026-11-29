import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const left = [[0], [0], [1, 2]];
const res = Core.hopcroftKarp(3, 3, left);
assert.equal(res.size, 2);
for (let u = 0; u < 3; u++) {
  const v = res.matchLeft[u];
  if (v === -1) continue;
  assert.equal(left[u].includes(v), true);
  assert.equal(res.matchRight[v], u);
}
const complete = [[0, 1, 2], [0, 1, 2], [0, 1, 2]];
assert.equal(Core.hopcroftKarp(3, 3, complete).size, 3);
const isolated = [[], [], []];
assert.equal(Core.hopcroftKarp(3, 2, isolated).size, 0);
const diagonal = [[0], [1], [2], [3]];
assert.equal(Core.hopcroftKarp(4, 4, diagonal).size, 4);
