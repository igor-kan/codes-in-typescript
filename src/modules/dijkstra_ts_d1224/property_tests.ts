import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const g = [[{ to: 1, weight: 2 }], [], []];
assert.equal(Core.dijkstra(3, 0, g)[2], Infinity);
