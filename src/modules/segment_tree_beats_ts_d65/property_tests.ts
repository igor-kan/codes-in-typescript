import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 800008;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 25; trial++) {
  const n = 1 + (rnd() % 20);
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((rnd() % 21) - 10);
  const tree = new Core.BeatsTree(values);
  const model = values.slice();
  for (let step = 0; step < 80; step++) {
    if (rnd() % 2 === 0) {
      const left = rnd() % n;
      const right = left + 1 + (rnd() % (n - left));
      const cap = (rnd() % 21) - 10;
      tree.rangeChmin(left, right, cap);
      for (let i = left; i < right; i++) model[i] = Math.min(model[i], cap);
    } else {
      const left = rnd() % n;
      const right = left + 1 + (rnd() % (n - left));
      let expectedSum = 0;
      let expectedMax = -Infinity;
      for (let i = left; i < right; i++) {
        expectedSum += model[i];
        if (model[i] > expectedMax) expectedMax = model[i];
      }
      assert.equal(tree.querySum(left, right), expectedSum);
      assert.equal(tree.queryMax(left, right), expectedMax);
    }
    let total = 0;
    let peak = -Infinity;
    for (const value of model) {
      total += value;
      if (value > peak) peak = value;
    }
    const stats = tree.summary();
    assert.equal(tree.querySum(0, n), total);
    assert.equal(tree.queryMax(0, n), peak);
    assert.equal(stats.length, n);
    assert.equal(stats.sum, total);
    assert.equal(stats.maxValue, peak);
    ensureTrue(tree.queryMax(0, n) === peak, "range maximum equals model peak");
  }
}
