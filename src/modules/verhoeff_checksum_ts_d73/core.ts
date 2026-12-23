import { VerhoeffResult } from "./types.js";

const D: readonly (readonly number[])[] = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];

const P: readonly (readonly number[])[] = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];

const INV: readonly number[] = [0, 4, 3, 2, 1, 5, 6, 7, 8, 9];

function requireDigits(digits: readonly number[]): void {
  for (const d of digits) {
    if (!Number.isInteger(d) || d < 0 || d > 9) {
      throw new Error("digits must be integers in 0..9");
    }
  }
}

export function verhoeffCheckDigit(payload: readonly number[]): number {
  requireDigits(payload);
  let c = 0;
  for (let i = 0; i < payload.length; i++) {
    const d = payload[payload.length - 1 - i];
    c = D[c][P[(i + 1) % 8][d]];
  }
  return INV[c];
}

export function appendVerhoeff(payload: readonly number[]): number[] {
  const check = verhoeffCheckDigit(payload);
  return payload.concat([check]);
}

export function validateVerhoeff(full: readonly number[]): boolean {
  if (full.length === 0) return false;
  requireDigits(full);
  let c = 0;
  for (let i = 0; i < full.length; i++) {
    const d = full[full.length - 1 - i];
    c = D[c][P[i % 8][d]];
  }
  return c === 0;
}

export function validateVerhoeffText(text: string): boolean {
  if (text.length === 0) return false;
  const digits: number[] = [];
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i) - 48;
    if (code < 0 || code > 9) return false;
    digits.push(code);
  }
  return validateVerhoeff(digits);
}

export function appendVerhoeffText(text: string): string {
  if (text.length === 0) {
    throw new Error("payload must not be empty");
  }
  const digits: number[] = [];
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i) - 48;
    if (code < 0 || code > 9) {
      throw new Error("payload must contain only digits");
    }
    digits.push(code);
  }
  const check = verhoeffCheckDigit(digits);
  return text + String(check);
}

export function verhoeffSummary(payload: readonly number[]): VerhoeffResult {
  const checkDigit = verhoeffCheckDigit(payload);
  const digits = payload.concat([checkDigit]);
  return { digits, checkDigit, valid: validateVerhoeff(digits) };
}
