import { PrimalityReport } from "./types.js";

const SMALL_PRIMES: readonly bigint[] = [
  2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n,
];

const WITNESSES: readonly bigint[] = [
  2n, 325n, 9375n, 28178n, 450775n, 9780504n, 1795265022n,
];

const UINT64_LIMIT = 18446744073709551616n;

function powMod(base: bigint, exponent: bigint, modulus: bigint): bigint {
  let result = 1n % modulus;
  let factor = base % modulus;
  let power = exponent;
  while (power > 0n) {
    if ((power & 1n) === 1n) result = (result * factor) % modulus;
    factor = (factor * factor) % modulus;
    power >>= 1n;
  }
  return result;
}

export function isPrime(value: bigint): boolean {
  if (value < 2n) return false;
  if (value >= UINT64_LIMIT) throw new Error("value must fit in an unsigned 64-bit integer");
  for (const small of SMALL_PRIMES) {
    if (value === small) return true;
    if (value % small === 0n) return false;
  }
  let odd = value - 1n;
  let twos = 0;
  while ((odd & 1n) === 0n) {
    odd >>= 1n;
    twos++;
  }
  for (const witness of WITNESSES) {
    const base = witness % value;
    if (base === 0n) continue;
    let power = powMod(base, odd, value);
    if (power === 1n || power === value - 1n) continue;
    let composite = true;
    for (let round = 1; round < twos; round++) {
      power = (power * power) % value;
      if (power === value - 1n) {
        composite = false;
        break;
      }
    }
    if (composite) return false;
  }
  return true;
}

export function primeReport(value: bigint): PrimalityReport {
  const prime = isPrime(value);
  return { value, prime, witnesses: WITNESSES.length };
}
