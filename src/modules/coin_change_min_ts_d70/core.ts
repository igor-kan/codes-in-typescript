import { CoinChangeResult } from "./types.js";

export function minCoinChange(coins: readonly number[], amount: number): CoinChangeResult {
  if (!Number.isInteger(amount) || amount < 0) {
    throw new Error("amount must be a nonnegative integer");
  }
  for (const coin of coins) {
    if (!Number.isInteger(coin) || coin <= 0) {
      throw new Error("coin denominations must be positive integers");
    }
  }
  const inf = Number.POSITIVE_INFINITY;
  const dp = new Array<number>(amount + 1).fill(inf);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a) {
        const candidate = dp[a - coin] + 1;
        if (candidate < dp[a]) dp[a] = candidate;
      }
    }
  }
  return { minCoins: Number.isFinite(dp[amount]) ? dp[amount] : -1, amount };
}
