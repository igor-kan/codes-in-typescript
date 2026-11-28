import { FactorResult } from "./types.js";

const SMALL_PRIMES: readonly bigint[] = [
  2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n,
];

function absBig(x: bigint): bigint {
  return x < 0n ? -x : x;
}

function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  let result = 1n % mod;
  let b = base % mod;
  let e = exp;
  while (e > 0n) {
    if ((e & 1n) === 1n) result = (result * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return result;
}

function gcd(a: bigint, b: bigint): bigint {
  let x = absBig(a);
  let y = absBig(b);
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

export function isPrime(n: bigint): boolean {
  if (n < 2n) return false;
  for (const p of SMALL_PRIMES) {
    if (n === p) return true;
    if (n % p === 0n) return false;
  }
  let d = n - 1n;
  let s = 0;
  while ((d & 1n) === 0n) {
    d >>= 1n;
    s++;
  }
  const bases: readonly bigint[] = [
    2n, 325n, 9375n, 28178n, 450775n, 9780504n, 1795265022n,
  ];
  for (const base of bases) {
    const a = base % n;
    if (a === 0n) continue;
    let x = modPow(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    let composite = true;
    for (let r = 1; r < s; r++) {
      x = (x * x) % n;
      if (x === n - 1n) {
        composite = false;
        break;
      }
    }
    if (composite) return false;
  }
  return true;
}

function pollardRho(n: bigint): bigint {
  if (n % 2n === 0n) return 2n;
  let c = 1n;
  for (;;) {
    let x = 2n;
    let y = 2n;
    let d = 1n;
    const step = (value: bigint): bigint => (value * value + c) % n;
    while (d === 1n) {
      x = step(x);
      y = step(step(y));
      d = gcd(absBig(x - y), n);
    }
    if (d !== n) return d;
    c++;
  }
}

function split(n: bigint, out: bigint[]): void {
  if (n === 1n) return;
  if (isPrime(n)) {
    out.push(n);
    return;
  }
  const d = pollardRho(n);
  split(d, out);
  split(n / d, out);
}

export function primeFactors(n: bigint): bigint[] {
  if (n < 1n) throw new Error("factorization requires a positive integer");
  const out: bigint[] = [];
  split(n, out);
  out.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  return out;
}

export function distinctPrimeFactors(n: bigint): bigint[] {
  const factors = primeFactors(n);
  const distinct: bigint[] = [];
  for (const f of factors) {
    if (distinct.length === 0 || distinct[distinct.length - 1] !== f) {
      distinct.push(f);
    }
  }
  return distinct;
}

export function factorize(n: bigint): FactorResult {
  return { factors: primeFactors(n), distinct: distinctPrimeFactors(n) };
}
