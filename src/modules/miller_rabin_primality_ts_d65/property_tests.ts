import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 110110;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const trialPrime = (n: number): boolean => {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let divisor = 3; divisor * divisor <= n; divisor += 2) {
    if (n % divisor === 0) return false;
  }
  return true;
};
const LIMIT = 5000;
const sieve = new Uint8Array(LIMIT + 1).fill(1);
sieve[0] = 0;
sieve[1] = 0;
for (let i = 2; i * i <= LIMIT; i++) {
  if (sieve[i] === 0) continue;
  for (let j = i * i; j <= LIMIT; j += i) sieve[j] = 0;
}
for (let value = 0; value <= LIMIT; value++) {
  assert.equal(Core.isPrime(BigInt(value)), sieve[value] === 1);
}
for (let sample = 0; sample < 150; sample++) {
  const value = 3 + 2 * (rnd() % 500000);
  const expected = trialPrime(value);
  assert.equal(Core.isPrime(BigInt(value)), expected);
  assert.equal(Core.isPrime(BigInt(value)), Core.isPrime(BigInt(value)));
  if (!expected) {
    ensureTrue(value > 3, "composite sample above the smallest odd composite");
  }
}
for (const evenValue of [4, 10, 98, 1000, 65536]) {
  ensureTrue(!Core.isPrime(BigInt(evenValue)), "even values above two are composite");
}
for (const knownPrime of [2305843009213693951n, 18446744073709551557n, 4294967291n]) {
  ensureTrue(Core.isPrime(knownPrime), "known 64-bit prime is accepted");
}
ensureTrue(!Core.isPrime(18446744073709551615n), "largest 64-bit integer is composite");
ensureTrue(Core.primeReport(101n).witnesses === 7, "report exposes the deterministic witness count");
