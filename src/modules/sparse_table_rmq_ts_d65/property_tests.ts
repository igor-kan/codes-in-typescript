import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 700007;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
for (let trial = 0; trial < 40; trial++) {
  const n = 1 + (rnd() % 30);
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((rnd() % 41) - 20);
  const table = new Core.SparseTable(values);
  assert.equal(table.summary().length, n);
  for (let query = 0; query < 40; query++) {
    const left = rnd() % n;
    const right = left + 1 + (rnd() % (n - left));
    let bestIndex = left;
    for (let i = left + 1; i < right; i++) {
      if (values[i] < values[bestIndex]) bestIndex = i;
    }
    const index = table.queryIndex(left, right);
    assert.equal(table.queryValue(left, right), values[bestIndex]);
    assert.equal(index, bestIndex);
    ensureTrue(index >= left && index < right, "index stays inside the queried range");
  }
  ensureTrue(table.summary().levels === Math.floor(Math.log2(n)) + 1, "levels match logarithm bound");
}
