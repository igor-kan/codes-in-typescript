import { GrayCodeResult } from "./types.js";

export function reflectedGrayCode(bits: number): GrayCodeResult {
  if (!Number.isInteger(bits) || bits < 0) {
    throw new Error("bits must be a nonnegative integer");
  }
  if (bits > 20) {
    throw new Error("bit width too large");
  }
  const total = 1 << bits;
  const codes = new Array<number>(total);
  for (let i = 0; i < total; i++) {
    codes[i] = (i ^ (i >> 1)) >>> 0;
  }
  return { codes, bits };
}
