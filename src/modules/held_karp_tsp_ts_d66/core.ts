import { TspResult } from "./types.js";

export function heldKarp(dist: readonly (readonly number[])[]): TspResult {
  const n = dist.length;
  if (n === 0) return { cost: 0, tour: [] };
  if (n === 1) return { cost: 0, tour: [0] };
  if (n > 20) throw new Error("matrix is too large for the bitmask table");
  for (const row of dist) {
    if (row.length !== n) throw new Error("distance matrix must be square");
    for (const value of row) {
      if (!Number.isFinite(value) || value < 0) {
        throw new Error("distances must be finite and non-negative");
      }
    }
  }
  const full = 1 << n;
  const dp: Float64Array[] = [];
  const parent: Int32Array[] = [];
  for (let mask = 0; mask < full; mask++) {
    dp.push(new Float64Array(n).fill(Infinity));
    parent.push(new Int32Array(n).fill(-1));
  }
  dp[1][0] = 0;
  for (let mask = 1; mask < full; mask++) {
    if ((mask & 1) === 0) continue;
    for (let last = 0; last < n; last++) {
      if ((mask & (1 << last)) === 0) continue;
      const base = dp[mask][last];
      if (!Number.isFinite(base)) continue;
      for (let next = 0; next < n; next++) {
        if ((mask & (1 << next)) !== 0) continue;
        const nextMask = mask | (1 << next);
        const candidate = base + dist[last][next];
        if (candidate < dp[nextMask][next]) {
          dp[nextMask][next] = candidate;
          parent[nextMask][next] = last;
        }
      }
    }
  }
  const finalMask = full - 1;
  let best = Infinity;
  let bestLast = -1;
  for (let last = 1; last < n; last++) {
    const candidate = dp[finalMask][last] + dist[last][0];
    if (candidate < best) {
      best = candidate;
      bestLast = last;
    }
  }
  const reversed: number[] = [];
  let mask = finalMask;
  let current = bestLast;
  while (current !== -1) {
    reversed.push(current);
    const previous = parent[mask][current];
    mask ^= 1 << current;
    current = previous;
  }
  const tour: number[] = [];
  for (let i = reversed.length - 1; i >= 0; i--) tour.push(reversed[i]);
  return { cost: best, tour };
}
