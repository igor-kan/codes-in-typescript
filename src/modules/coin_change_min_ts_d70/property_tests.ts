import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 700300;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const bfsBest = (coins: readonly number[], amount: number): number => {
  if (amount === 0) return 0;
  const dist = new Array<number>(amount + 1).fill(-1);
  dist[0] = 0;
  const queue: number[] = [0];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    for (const coin of coins) {
      const next = node + coin;
      if (next <= amount && dist[next] === -1) {
        dist[next] = dist[node] + 1;
        queue.push(next);
      }
    }
  }
  return dist[amount];
};
for (let trial = 0; trial < 180; trial++) {
  const coinCount = 1 + (rnd() % 5);
  const coins: number[] = [];
  for (let c = 0; c < coinCount; c++) coins.push(1 + (rnd() % 8));
  const amount = rnd() % 45;
  const result = Core.minCoinChange(coins, amount);
  const expected = bfsBest(coins, amount);
  assert.equal(result.minCoins, expected);
  assert.equal(result.amount, amount);
  ensureTrue(result.minCoins === -1 || result.minCoins >= 0, "reachable counts are nonnegative");
}
