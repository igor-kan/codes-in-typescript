import { RomanConversion } from "./types.js";

const SYMBOLS: readonly (readonly [number, string])[] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

export function toRoman(value: number): string {
  if (!Number.isInteger(value) || value < 1 || value > 3999) {
    throw new Error("value must be an integer in 1..3999");
  }
  let remaining = value;
  let out = "";
  for (const [unit, symbol] of SYMBOLS) {
    while (remaining >= unit) {
      out += symbol;
      remaining -= unit;
    }
  }
  return out;
}

export function fromRoman(text: string): number {
  if (text.length === 0) {
    throw new Error("numeral must not be empty");
  }
  let index = 0;
  let total = 0;
  while (index < text.length) {
    let matched = false;
    for (const [unit, symbol] of SYMBOLS) {
      if (text.startsWith(symbol, index)) {
        total += unit;
        index += symbol.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      throw new Error("invalid roman numeral character sequence");
    }
  }
  if (total < 1 || total > 3999 || toRoman(total) !== text) {
    throw new Error("non-canonical roman numeral");
  }
  return total;
}

export function convertRoman(value: number): RomanConversion {
  const numeral = toRoman(value);
  return { value: fromRoman(numeral), numeral };
}
