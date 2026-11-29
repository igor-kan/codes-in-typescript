import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const mat = [[2, -1, 3], [-4, 5, 1], [2, -2, 4]];
let best = Number.NEGATIVE_INFINITY;
for (let t = 0; t < 3; t++) {
  for (let b = t; b < 3; b++) {
    for (let l = 0; l < 3; l++) {
      for (let r = l; r < 3; r++) {
        let s = 0;
        for (let i = t; i <= b; i++) for (let j = l; j <= r; j++) s += mat[i][j];
        if (s > best) best = s;
      }
    }
  }
}
const got = Core.maxSubmatrix(mat);
assert.equal(got.sum, best);
assert.equal(got.top <= got.bottom, true);
assert.equal(got.left <= got.right, true);
let check = 0;
for (let i = got.top; i <= got.bottom; i++) {
  for (let j = got.left; j <= got.right; j++) check += mat[i][j];
}
assert.equal(check, got.sum);
const tall = [[3, -1], [-2, 4], [1, 1]];
const tallRes = Core.maxSubmatrix(tall);
assert.equal(tallRes.sum >= 4, true);
