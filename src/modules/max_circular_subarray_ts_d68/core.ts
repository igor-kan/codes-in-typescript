import { CircularSum } from "./types.js";

export function maxCircularSubarray(values: readonly number[]): CircularSum {
  if (values.length === 0) return { value: 0, wrapped: false };
  let total = values[0];
  let bestMax = values[0];
  let curMax = values[0];
  let bestMin = values[0];
  let curMin = values[0];
  for (let i = 1; i < values.length; i++) {
    const v = values[i];
    total += v;
    curMax = curMax + v > v ? curMax + v : v;
    if (curMax > bestMax) bestMax = curMax;
    curMin = curMin + v < v ? curMin + v : v;
    if (curMin < bestMin) bestMin = curMin;
  }
  if (bestMax < 0) return { value: bestMax, wrapped: false };
  const wrapped = total - bestMin;
  if (wrapped > bestMax) return { value: wrapped, wrapped: true };
  return { value: bestMax, wrapped: false };
}
