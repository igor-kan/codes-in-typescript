import { EggDropResult } from "./types.js";

export function eggDrop(floors: number, eggs: number): EggDropResult {
  if (!Number.isInteger(floors) || floors < 0) {
    throw new Error("floors must be a non-negative integer");
  }
  if (!Number.isInteger(eggs) || eggs < 0) {
    throw new Error("eggs must be a non-negative integer");
  }
  if (floors === 0) return { floors, eggs, trials: 0 };
  if (eggs === 0) return { floors, eggs, trials: Infinity };
  const limit = Math.min(eggs, floors);
  const dp: number[][] = [];
  for (let e = 0; e <= limit; e++) {
    dp.push(new Array<number>(floors + 1).fill(0));
  }
  for (let f = 1; f <= floors; f++) dp[1][f] = f;
  for (let e = 2; e <= limit; e++) {
    for (let f = 1; f <= floors; f++) {
      let best = Infinity;
      for (let x = 1; x <= f; x++) {
        const broken = dp[e - 1][x - 1];
        const intact = dp[e][f - x];
        const worst = 1 + Math.max(broken, intact);
        if (worst < best) best = worst;
      }
      dp[e][f] = best;
    }
  }
  return { floors, eggs, trials: dp[limit][floors] };
}
