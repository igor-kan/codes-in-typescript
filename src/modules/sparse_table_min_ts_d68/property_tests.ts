import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 680500;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
for (let trial = 0; trial < 200; trial++) {
  const n = 1 + (rnd() % 24);
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((rnd() % 2001) - 1000);
  const st = Core.buildSparseTable(values);
  const lo = rnd() % n;
  const hi = lo + (rnd() % (n - lo));
  let want = values[lo];
  for (let k = lo + 1; k <= hi; k++) {
    if (values[k] < want) want = values[k];
  }
  assert.equal(Core.rangeMin(st, lo, hi), want);
  if (lo === hi) assert.equal(Core.rangeMin(st, lo, hi), values[lo]);
  for (let k = 0; k < st.levels.length; k++) {
    assert.equal(st.levels[k].length, n - (1 << k) + 1);
  }
}
