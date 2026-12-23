import { KnapItem } from "./types.js";

export interface KnapSolution {
  readonly totalValue: number;
  readonly chosen: readonly number[];
}

export function solveKnapsack(items: readonly KnapItem[], capacity: number): KnapSolution {
  const n = items.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(capacity + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    const { weight, value } = items[i - 1];
    for (let w = 0; w <= capacity; w++) {
      dp[i][w] = dp[i - 1][w];
      if (weight <= w && dp[i - 1][w - weight] + value > dp[i][w]) {
        dp[i][w] = dp[i - 1][w - weight] + value;
      }
    }
  }
  const chosen: number[] = [];
  let rem = capacity;
  for (let i = n; i >= 1; i--) {
    if (dp[i][rem] !== dp[i - 1][rem]) { chosen.push(i - 1); rem -= items[i - 1].weight; }
  }
  chosen.reverse();
  return { totalValue: dp[n][capacity], chosen };
}
