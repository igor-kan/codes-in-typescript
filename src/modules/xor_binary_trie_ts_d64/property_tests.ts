import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 424242;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
for (let trial = 0; trial < 25; trial++) {
  const n = 1 + (rnd() % 20);
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push(rnd() % 256);
  const trie = new Core.XorBinaryTrie(values);
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const candidate = (values[i] ^ values[j]) >>> 0;
      if (candidate > best) best = candidate;
    }
    let expected = 0;
    for (const value of values) {
      const candidate = (value ^ values[i]) >>> 0;
      if (candidate > expected) expected = candidate;
    }
    assert.equal(trie.maxXorWith(values[i]), expected);
  }
  assert.equal(trie.maxPairXor(), best);
  for (let q = 0; q < 5; q++) {
    const probe = rnd() % 256;
    let expected = 0;
    for (const value of values) {
      const candidate = (value ^ probe) >>> 0;
      if (candidate > expected) expected = candidate;
    }
    assert.equal(trie.maxXorWith(probe), expected);
  }
  ensureTrue(trie.summary().size === n, "trie stores every value");
}
