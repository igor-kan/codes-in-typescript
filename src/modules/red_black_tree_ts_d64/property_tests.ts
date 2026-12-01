import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 606001;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 30; trial++) {
  const tree = new Core.RedBlackTree();
  const model = new Set<number>();
  const insertions = rnd() % 60;
  for (let i = 0; i < insertions; i++) {
    const key = rnd() % 100;
    tree.insert(key);
    model.add(key);
  }
  const expected = Array.from(model).sort((a, b) => a - b);
  assert.equal(tree.size(), expected.length);
  assert.equal(tree.isValid(), true);
  assert.equal(tree.toArray().join(","), expected.join(","));
  for (let probe = 0; probe < 20; probe++) {
    const key = rnd() % 110;
    assert.equal(tree.contains(key), model.has(key));
  }
  const height = tree.blackHeight();
  ensureTrue(height >= 1, "positive black height");
  const bound = 2 * Math.ceil(Math.log2(expected.length + 1)) + 1;
  ensureTrue(height <= bound, "black height logarithmic in size");
}
