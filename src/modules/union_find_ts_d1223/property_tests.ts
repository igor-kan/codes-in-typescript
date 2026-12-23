import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const uf = new Core.UnionFind(6);
uf.union(0, 1); uf.union(2, 3); uf.union(4, 5);
assert.equal(uf.components(), 3);
assert.equal(uf.find(0) === uf.find(2), false);
