import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 900001;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 30; trial++) {
  const tree = new Core.SplayTree();
  const model = new Set<number>();
  for (let step = 0; step < 120; step++) {
    const op = rnd() % 3;
    const key = rnd() % 50;
    if (op < 2) {
      const inserted = tree.insert(key);
      assert.equal(inserted, !model.has(key));
      model.add(key);
    } else {
      const removed = tree.delete(key);
      assert.equal(removed, model.delete(key));
    }
    const expected = Array.from(model).sort((a, b) => a - b);
    assert.equal(tree.size(), expected.length);
    assert.equal(tree.toArray().join(","), expected.join(","));
    if (expected.length > 0) {
      const probe = rnd() % 50;
      assert.equal(tree.contains(probe), model.has(probe));
    }
  }
  ensureTrue(tree.height() <= Math.max(1, tree.size()), "height bounded by set size");
  ensureTrue(tree.summary().size === model.size, "summary size matches model");
  const ordered = tree.toArray();
  for (let i = 1; i < ordered.length; i++) {
    ensureTrue(ordered[i - 1] < ordered[i], "strictly increasing in-order sequence");
  }
}
