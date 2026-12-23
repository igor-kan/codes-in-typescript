import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const g = ["...#.", ".#.#.", ".#...", "....."];
assert.equal(Core.astarGridDistance(g, { r: 0, c: 0 }, { r: 0, c: 4 }), 8);
