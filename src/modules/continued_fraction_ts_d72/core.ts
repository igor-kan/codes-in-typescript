import { Fraction, ContinuedFraction } from "./types.js";

export function toContinuedFraction(numerator: number, denominator: number): number[] {
  if (!Number.isInteger(numerator) || !Number.isInteger(denominator)) {
    throw new Error("integer numerator and denominator required");
  }
  if (denominator === 0) {
    throw new Error("denominator must be non-zero");
  }
  let n = numerator;
  let d = denominator;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const coeffs: number[] = [];
  while (d !== 0) {
    const q = Math.trunc(n / d);
    const r = n - q * d;
    coeffs.push(q);
    n = d;
    d = r;
  }
  return coeffs;
}

export function fromContinuedFraction(coefficients: readonly number[]): Fraction {
  if (coefficients.length === 0) {
    throw new Error("coefficient list must not be empty");
  }
  let hPrev2 = 0;
  let hPrev1 = 1;
  let kPrev2 = 1;
  let kPrev1 = 0;
  for (const a of coefficients) {
    if (!Number.isInteger(a)) {
      throw new Error("coefficients must be integers");
    }
    const h = a * hPrev1 + hPrev2;
    const k = a * kPrev1 + kPrev2;
    if (!Number.isSafeInteger(h) || !Number.isSafeInteger(k)) {
      throw new Error("convergent overflow");
    }
    hPrev2 = hPrev1;
    hPrev1 = h;
    kPrev2 = kPrev1;
    kPrev1 = k;
  }
  if (kPrev1 === 0) {
    throw new Error("invalid zero denominator");
  }
  if (kPrev1 < 0) {
    return { numerator: -hPrev1, denominator: -kPrev1 };
  }
  return { numerator: hPrev1, denominator: kPrev1 };
}

export function convergents(coefficients: readonly number[]): Fraction[] {
  if (coefficients.length === 0) {
    throw new Error("coefficient list must not be empty");
  }
  const out: Fraction[] = [];
  let hPrev2 = 0;
  let hPrev1 = 1;
  let kPrev2 = 1;
  let kPrev1 = 0;
  for (const a of coefficients) {
    if (!Number.isInteger(a)) {
      throw new Error("coefficients must be integers");
    }
    const h = a * hPrev1 + hPrev2;
    const k = a * kPrev1 + kPrev2;
    hPrev2 = hPrev1;
    hPrev1 = h;
    kPrev2 = kPrev1;
    kPrev1 = k;
    out.push(kPrev1 < 0 ? { numerator: -hPrev1, denominator: -kPrev1 } : { numerator: hPrev1, denominator: kPrev1 });
  }
  return out;
}

export function continuedFractionSummary(numerator: number, denominator: number): ContinuedFraction {
  const coefficients = toContinuedFraction(numerator, denominator);
  return { coefficients, fraction: fromContinuedFraction(coefficients) };
}
