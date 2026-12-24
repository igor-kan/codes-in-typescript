import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const g = [[{ to: 1, weight: 4 }, { to: 2, weight: 1 }], [{ to: 3, weight: 1 }], [{ to: 1, weight: 2 }, { to: 3, weight: 5 }], []];
assert.deepEqual(Core.dijkstra(4, 0, g), [0, 3, 1, 4]);
