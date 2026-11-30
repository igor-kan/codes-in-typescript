import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 123456789;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const values: number[] = [];
for (let i = 0; i < 40; i++) values.push(rnd() % 256);
const wm = new Core.WaveletMatrix(values);
for (let trial = 0; trial < 30; trial++) {
  const a = rnd() % 40;
  const b = a + 1 + (rnd() % (40 - a));
  const slice = values.slice(a, b).sort((x, y) => x - y);
  for (let k = 0; k < slice.length; k++) {
    assert.equal(wm.kthSmallest(a, b, k), slice[k]);
  }
  const threshold = rnd() % 300;
  const counted = slice.filter((x) => x < threshold).length;
  assert.equal(wm.countLess(a, b, threshold), counted);
}
assert.equal(wm.summary().size, 40);
