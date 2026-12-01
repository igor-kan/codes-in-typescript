import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 606060;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const alphabet = "abcd";
for (let trial = 0; trial < 40; trial++) {
  const length = rnd() % 50;
  let text = "";
  for (let i = 0; i < length; i++) text += alphabet[rnd() % alphabet.length];
  const tokens = Core.lz78Encode(text);
  assert.equal(Core.lz78Decode(tokens), text);
  assert.equal(Core.lz78Decode(Core.lz78Encode(text)), text);
  for (const token of tokens) {
    ensureTrue(token.index >= 0, "non-negative dictionary index");
    ensureTrue(token.index <= tokens.length, "dictionary index in range");
  }
  assert.equal(Core.lz78Encode(text).length, tokens.length);
  assert.equal(Core.lz78Stats(text).tokens, tokens.length);
}
