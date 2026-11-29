import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const grid = [[2, 3, 1], [4, 0, 5], [1, 2, 3]];
const res = Core.hungarian(grid);
assert.equal(res.assign.length, 3);
const seen = new Set<number>();
let recomputed = 0;
for (let r = 0; r < 3; r++) {
  const c = res.assign[r];
  assert.equal(seen.has(c), false);
  seen.add(c);
  recomputed += grid[r][c];
}
assert.equal(recomputed, res.cost);
const ident = Core.hungarian([[0, 7, 9], [7, 0, 9], [9, 9, 0]]);
assert.equal(ident.cost, 0);
const doubled = Core.hungarian([[8, 2, 6], [4, 0, 10], [6, 4, 4]]);
assert.equal(doubled.cost, 10);
