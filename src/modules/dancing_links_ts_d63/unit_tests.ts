import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const rows: number[][] = [[0, 1], [1, 2], [2, 3], [0, 3]];
const sol = Core.exactCover(4, rows);
assert.equal(sol !== null, true);
if (sol !== null) {
  assert.equal(sol.length, 2);
  const cover = new Array<number>(4).fill(0);
  for (const r of sol) for (const c of rows[r]) cover[c]++;
  assert.equal(cover.join(","), "1,1,1,1");
}
const none = Core.exactCover(3, [[0, 1], [1, 2]]);
assert.equal(none, null);
const empty = Core.exactCover(0, []);
assert.equal(empty !== null, true);
if (empty !== null) assert.equal(empty.length, 0);
const partitionSets: number[][] = [[0, 1, 2], [3, 4, 5], [0, 3], [1, 4], [2, 5], [0, 1], [2, 3, 4, 5]];
const part = Core.exactCover(6, partitionSets);
assert.equal(part !== null, true);
if (part !== null) {
  const cover = new Array<number>(6).fill(0);
  for (const r of part) for (const c of partitionSets[r]) cover[c]++;
  assert.equal(cover.join(","), "1,1,1,1,1,1");
}
