import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const ring = [
  { u: 0, v: 1, cap: 1 }, { u: 1, v: 2, cap: 1 },
  { u: 2, v: 3, cap: 1 }, { u: 3, v: 0, cap: 1 },
];
const g = new Core.GomoryHu(4, ring);
assert.equal(g.minCut(0, 1), 2);
assert.equal(g.minCut(1, 3), 2);
assert.equal(g.minCut(0, 3), 2);
