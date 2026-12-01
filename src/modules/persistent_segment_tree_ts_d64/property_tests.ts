import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 24680;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
for (let trial = 0; trial < 15; trial++) {
  const n = 1 + (rnd() % 20);
  const base: number[] = [];
  for (let i = 0; i < n; i++) base.push((rnd() % 31) - 15);
  const tree = new Core.PersistentSegmentTree(base);
  const model: number[][] = [base.slice()];
  for (let step = 0; step < 40; step++) {
    if (rnd() % 3 === 0) {
      const version = rnd() % model.length;
      const position = rnd() % n;
      const value = (rnd() % 41) - 20;
      const updated = tree.update(version, position, value);
      const snapshot = model[version].slice();
      snapshot[position] = value;
      model.push(snapshot);
      assert.equal(updated, model.length - 1);
      assert.equal(tree.versionCount(), model.length);
    } else {
      const version = rnd() % model.length;
      const left = rnd() % (n + 1);
      const right = left + (rnd() % (n - left + 1));
      let expected = 0;
      for (let i = left; i < right; i++) expected += model[version][i];
      assert.equal(tree.query(version, left, right), expected);
    }
  }
  for (let version = 0; version < model.length; version++) {
    let expected = 0;
    for (const value of model[version]) expected += value;
    assert.equal(tree.query(version, 0, n), expected);
  }
  ensureTrue(tree.summary().versions === model.length, "version count matches model");
}
