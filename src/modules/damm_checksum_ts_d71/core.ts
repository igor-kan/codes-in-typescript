import { DammResult } from "./types.js";

const DAMM_TABLE: readonly (readonly number[])[] = [
  [0, 3, 1, 7, 5, 9, 8, 6, 4, 2],
  [7, 0, 9, 2, 1, 5, 4, 8, 6, 3],
  [4, 2, 0, 6, 8, 7, 1, 3, 5, 9],
  [1, 7, 5, 0, 9, 8, 3, 4, 2, 6],
  [6, 1, 2, 3, 0, 4, 5, 9, 7, 8],
  [3, 6, 7, 4, 2, 0, 9, 5, 8, 1],
  [5, 8, 6, 9, 7, 2, 0, 1, 3, 4],
  [8, 9, 4, 5, 3, 6, 2, 0, 1, 7],
  [9, 4, 3, 8, 6, 1, 7, 2, 0, 5],
  [2, 5, 8, 1, 4, 3, 6, 7, 9, 0],
];

function foldDamm(text: string): number {
  if (text.length === 0) {
    throw new Error("digit string must not be empty");
  }
  let interim = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code < 48 || code > 57) {
      throw new Error("expected decimal digits only");
    }
    interim = DAMM_TABLE[interim][code - 48];
  }
  return interim;
}

export function dammCheckDigit(payload: string): number {
  return foldDamm(payload);
}

export function dammValidate(number: string): DammResult {
  const interim = foldDamm(number);
  return { checkDigit: interim, valid: interim === 0 };
}
