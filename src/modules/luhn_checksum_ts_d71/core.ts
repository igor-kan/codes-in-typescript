import { LuhnResult } from "./types.js";

export function luhnCheckDigit(payload: string): number {
  if (payload.length === 0) {
    throw new Error("payload must not be empty");
  }
  let sum = 0;
  let double = true;
  for (let i = payload.length - 1; i >= 0; i--) {
    const code = payload.charCodeAt(i);
    if (code < 48 || code > 57) {
      throw new Error("payload must contain decimal digits only");
    }
    let d = code - 48;
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return (10 - (sum % 10)) % 10;
}

export function luhnValidate(number: string): LuhnResult {
  if (number.length === 0) {
    throw new Error("number must not be empty");
  }
  let sum = 0;
  let double = false;
  for (let i = number.length - 1; i >= 0; i--) {
    const code = number.charCodeAt(i);
    if (code < 48 || code > 57) {
      throw new Error("number must contain decimal digits only");
    }
    let d = code - 48;
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return { valid: sum % 10 === 0, checkDigit: sum % 10, length: number.length };
}
