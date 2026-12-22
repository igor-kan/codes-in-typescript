import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 720500;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
function isPrimeTrial(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}
for (let trial = 0; trial < 60; trial++) {
  const low = rnd() % 1500;
  const high = low + (rnd() % 128);
  const seg = Core.primeSegment(low, high);
  ensureTrue(seg.low === low && seg.high === high, "bounds echoed");
  const expected: number[] = [];
  for (let v = low; v <= high; v++) {
    if (isPrimeTrial(v)) expected.push(v);
  }
  assert.deepEqual(seg.primes, expected);
  if (high - low >= 2) {
    const mid = low + ((high - low) >> 1);
    const left = Core.primeSegment(low, mid).primes;
    const right = Core.primeSegment(mid + 1, high).primes;
    assert.deepEqual(left.concat(right), expected);
  }
  const bound = rnd() % 2500;
  const counted = Core.countPrimesUpTo(bound).count;
  assert.equal(counted, Core.primeSegment(0, bound).primes.length);
}
