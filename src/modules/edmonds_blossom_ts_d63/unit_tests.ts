import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const c5: number[][] = [[1, 4], [0, 2], [1, 3], [2, 4], [3, 0]];
const r5 = Core.blossomMaxMatching(5, c5);
assert.equal(r5.size, 2);
for (let u = 0; u < 5; u++) {
  const v = r5.match[u];
  if (v === -1) continue;
  assert.equal(c5[u].includes(v), true);
  assert.equal(r5.match[v], u);
}
const k4: number[][] = [[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]];
assert.equal(Core.blossomMaxMatching(4, k4).size, 2);
const path4: number[][] = [[1], [0, 2], [1, 3], [2]];
assert.equal(Core.blossomMaxMatching(4, path4).size, 2);
const isolated: number[][] = [[], [], []];
assert.equal(Core.blossomMaxMatching(3, isolated).size, 0);
const triangle: number[][] = [[1, 2], [0, 2], [0, 1]];
assert.equal(Core.blossomMaxMatching(3, triangle).size, 1);
const twoTriangles: number[][] = [
  [1, 2, 3], [0, 2], [0, 1, 4], [0, 4, 5], [2, 3, 5], [3, 4],
];
assert.equal(Core.blossomMaxMatching(6, twoTriangles).size, 3);
