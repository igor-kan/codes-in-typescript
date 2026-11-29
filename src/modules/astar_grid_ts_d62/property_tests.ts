import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const maze = [
  [0, 0, 0, 0],
  [0, 1, 1, 0],
  [0, 0, 1, 0],
  [0, 0, 0, 0],
];
const res = Core.astar(maze, { row: 0, col: 0 }, { row: 3, col: 3 });
assert.equal(res.cost >= 6, true);
assert.equal(res.path.length, res.cost + 1);
for (let i = 1; i < res.path.length; i++) {
  const a = res.path[i - 1];
  const b = res.path[i];
  assert.equal(Math.abs(a.row - b.row) + Math.abs(a.col - b.col), 1);
  assert.equal(maze[b.row][b.col], 0);
}
const first = res.path[0];
const last = res.path[res.path.length - 1];
assert.equal(first.row === 0 && first.col === 0, true);
assert.equal(last.row === 3 && last.col === 3, true);
const flat = Core.astar([[0, 0, 0, 0, 0]], { row: 0, col: 0 }, { row: 0, col: 4 });
assert.equal(flat.cost, 4);
