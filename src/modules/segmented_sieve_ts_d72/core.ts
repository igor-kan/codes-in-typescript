import { PrimeSegment, PrimeCount } from "./types.js";

function basePrimes(limit: number): number[] {
  if (limit < 2) return [];
  const mark = new Uint8Array(limit + 1);
  const out: number[] = [];
  for (let i = 2; i <= limit; i++) {
    if (mark[i] === 0) {
      out.push(i);
      if (i * i <= limit) {
        for (let j = i * i; j <= limit; j += i) mark[j] = 1;
      }
    }
  }
  return out;
}

export function primeSegment(low: number, high: number): PrimeSegment {
  if (!Number.isInteger(low) || !Number.isInteger(high) || low < 0 || high < low) {
    throw new Error("invalid segment bounds");
  }
  const size = high - low + 1;
  const isPrime = new Uint8Array(size).fill(1);
  const limit = Math.floor(Math.sqrt(high));
  const bases = basePrimes(limit);
  for (const p of bases) {
    const start = Math.max(p * p, Math.ceil(low / p) * p);
    for (let m = start; m <= high; m += p) {
      isPrime[m - low] = 0;
    }
  }
  if (low === 0) isPrime[0] = 0;
  if (low <= 1 && high >= 1) isPrime[1 - low] = 0;
  const primes: number[] = [];
  for (let i = 0; i < size; i++) {
    if (isPrime[i] === 1) primes.push(low + i);
  }
  return { low, high, primes };
}

export function countPrimesUpTo(bound: number): PrimeCount {
  if (!Number.isInteger(bound) || bound < 0) {
    throw new Error("bound must be a non-negative integer");
  }
  if (bound < 2) return { bound, count: 0 };
  const chunk = 1024;
  let count = 0;
  for (let low = 2; low <= bound; low += chunk) {
    const high = Math.min(bound, low + chunk - 1);
    count += primeSegment(low, high).primes.length;
  }
  return { bound, count };
}
