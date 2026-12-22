import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 720300;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
function detNaive(m: readonly (readonly number[])[]): number {
  const n = m.length;
  if (n === 1) return m[0][0];
  if (n === 2) return m[0][0] * m[1][1] - m[0][1] * m[1][0];
  let total = 0;
  for (let col = 0; col < n; col++) {
    const minor: number[][] = [];
    for (let r = 1; r < n; r++) {
      const row: number[] = [];
      for (let c = 0; c < n; c++) {
        if (c !== col) row.push(m[r][c]);
      }
      minor.push(row);
    }
    const sign = col % 2 === 0 ? 1 : -1;
    total += sign * m[0][col] * detNaive(minor);
  }
  return total;
}
for (let trial = 0; trial < 120; trial++) {
  const n = 1 + (rnd() % 4);
  const m: number[][] = [];
  for (let r = 0; r < n; r++) {
    const row: number[] = [];
    for (let c = 0; c < n; c++) row.push((rnd() % 9) - 4);
    m.push(row);
  }
  const result = Core.determinant(m);
  assert.equal(result.value, detNaive(m));
  assert.equal(result.size, n);
  assert.equal(result.singular, result.value === 0);
  const transposed: number[][] = [];
  for (let r = 0; r < n; r++) {
    const row: number[] = [];
    for (let c = 0; c < n; c++) row.push(m[c][r]);
    transposed.push(row);
  }
  assert.equal(Core.determinant(transposed).value, result.value);
}
