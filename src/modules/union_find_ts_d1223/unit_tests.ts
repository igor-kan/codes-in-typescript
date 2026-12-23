import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const uf = new Core.UnionFind(5);
uf.union(0, 1); uf.union(1, 2);
assert.equal(uf.sizeOf(0), 3);
assert.equal(uf.components(), 3);
