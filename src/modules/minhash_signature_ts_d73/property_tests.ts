import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 730200;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const vocab = "abcdefghij";
for (let trial = 0; trial < 150; trial++) {
  const k = 4 + (rnd() % 12);
  const na = 1 + (rnd() % 12);
  const nb = 1 + (rnd() % 12);
  const a: string[] = [];
  const b: string[] = [];
  for (let i = 0; i < na; i++) a.push(vocab.charAt(rnd() % vocab.length) + (rnd() % 4));
  for (let i = 0; i < nb; i++) b.push(vocab.charAt(rnd() % vocab.length) + (rnd() % 4));
  const sigA = Core.minHashSignature(a, k);
  const sigB = Core.minHashSignature(b, k);
  assert.equal(sigA.k, k);
  assert.equal(sigA.hashes.length, k);
  for (const h of sigA.hashes) {
    ensureTrue(h >= 0 && h <= 4294967295, "hash within uint32");
  }
  const identical = Core.minHashSignature(a, k);
  assert.deepEqual(sigA.hashes, identical.hashes);
  assert.equal(Core.jaccardEstimate(sigA, identical), 1);
  const est = Core.jaccardEstimate(sigA, sigB);
  ensureTrue(est >= 0 && est <= 1, "estimate bounded");
  assert.equal(est, Core.jaccardEstimate(sigB, sigA));
  const exactAB = Core.exactJaccard(a, b);
  const exactBA = Core.exactJaccard(b, a);
  assert.equal(exactAB, exactBA);
  ensureTrue(exactAB >= 0 && exactAB <= 1, "exact jaccard bounded");
  assert.equal(Core.exactJaccard(a, a), 1);
}
