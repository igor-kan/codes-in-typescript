import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 730300;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
for (let trial = 0; trial < 200; trial++) {
  const len = rnd() % 65;
  const bytes: number[] = [];
  for (let i = 0; i < len; i++) bytes.push(rnd() & 0xff);
  const encoded = Core.encodeBase64Url(bytes);
  assert.equal(encoded.length, Math.ceil((len * 4) / 3));
  for (let i = 0; i < encoded.length; i++) {
    ensureTrue(alphabet.indexOf(encoded.charAt(i)) >= 0, "alphabet character only");
  }
  assert.deepEqual(Core.decodeBase64Url(encoded), bytes);
  const reencoded = Core.encodeBase64Url(Core.decodeBase64Url(encoded));
  assert.equal(reencoded, encoded);
  let mutatedRejected = false;
  const mutated = encoded + "=";
  try {
    Core.decodeBase64Url(mutated);
  } catch {
    mutatedRejected = true;
  }
  assert.equal(mutatedRejected, true);
}
