import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 720100;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const tree = new Core.CritbitTree();
const ref = new Set<string>();
const alphabet = "abcde";
for (let op = 0; op < 400; op++) {
  const len = 1 + (rnd() % 6);
  let word = "";
  for (let i = 0; i < len; i++) word += alphabet.charAt(rnd() % alphabet.length);
  if (rnd() % 2 === 0) {
    const wasNew = !ref.has(word);
    ref.add(word);
    assert.equal(tree.insert(word), wasNew);
  } else {
    assert.equal(tree.contains(word), ref.has(word));
  }
  assert.equal(tree.size(), ref.size);
}
for (const word of ref) {
  ensureTrue(tree.contains(word), "stored key must be found");
}
assert.equal(tree.contains("zzzzzzz"), false);
