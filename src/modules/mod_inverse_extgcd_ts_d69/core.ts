import { InverseResult } from "./types.js";

export function modInverse(value: number, modulus: number): InverseResult {
  if (!Number.isInteger(value) || !Number.isInteger(modulus)) {
    throw new Error("integer operands required");
  }
  if (modulus <= 0) throw new Error("modulus must be positive");
  let oldR = ((value % modulus) + modulus) % modulus;
  let r = modulus;
  let oldS = 1;
  let s = 0;
  while (r !== 0) {
    const q = Math.floor(oldR / r);
    const nextR = oldR - q * r;
    oldR = r;
    r = nextR;
    const nextS = oldS - q * s;
    oldS = s;
    s = nextS;
  }
  const gcd = oldR;
  if (gcd !== 1) return { inverse: 0, gcd };
  const inverse = ((oldS % modulus) + modulus) % modulus;
  return { inverse, gcd };
}
