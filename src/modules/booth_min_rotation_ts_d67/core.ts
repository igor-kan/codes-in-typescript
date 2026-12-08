import { RotationResult } from "./types.js";

export function boothMinRotation(text: string): RotationResult {
  if (typeof text !== "string") throw new Error("text must be a string");
  const n = text.length;
  if (n === 0) return { index: 0, rotation: "" };
  const doubled = text + text;
  let i = 0;
  let j = 1;
  let k = 0;
  while (i < n && j < n && k < n) {
    const a = doubled.charCodeAt(i + k);
    const b = doubled.charCodeAt(j + k);
    if (a === b) {
      k++;
      continue;
    }
    if (a > b) {
      i = i + k + 1;
      if (i <= j) i = j + 1;
    } else {
      j = j + k + 1;
      if (j <= i) j = i + 1;
    }
    k = 0;
  }
  const index = Math.min(i, j);
  const rotation = text.slice(index) + text.slice(0, index);
  return { index, rotation };
}
