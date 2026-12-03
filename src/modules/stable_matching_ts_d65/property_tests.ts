import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 515151;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const shuffled = (size: number): number[] => {
  const order: number[] = [];
  for (let i = 0; i < size; i++) order.push(i);
  for (let i = size - 1; i > 0; i--) {
    const j = rnd() % (i + 1);
    const tmp = order[i];
    order[i] = order[j];
    order[j] = tmp;
  }
  return order;
};
for (let trial = 0; trial < 50; trial++) {
  const n = 1 + (rnd() % 6);
  const men: number[][] = [];
  const women: number[][] = [];
  for (let i = 0; i < n; i++) {
    men.push(shuffled(n));
    women.push(shuffled(n));
  }
  const result = Core.stableMatching(n, men, women);
  assert.equal(result.partnerMen.length, n);
  assert.equal(result.partnerWomen.length, n);
  const seenWomen = new Set<number>();
  for (let man = 0; man < n; man++) {
    const woman = result.partnerMen[man];
    ensureTrue(woman >= 0 && woman < n, "every proposer is matched in range");
    ensureTrue(!seenWomen.has(woman), "matched recipients are distinct");
    seenWomen.add(woman);
    assert.equal(result.partnerWomen[woman], man);
  }
  ensureTrue(Core.isStableMatching(n, men, women, result.partnerMen, result.partnerWomen), "returned matching is stable");
  const menRank: number[][] = men.map((row) => {
    const rank = new Array<number>(n).fill(-1);
    for (let i = 0; i < n; i++) rank[row[i]] = i;
    return rank;
  });
  const womenRank: number[][] = women.map((row) => {
    const rank = new Array<number>(n).fill(-1);
    for (let i = 0; i < n; i++) rank[row[i]] = i;
    return rank;
  });
  for (let man = 0; man < n; man++) {
    for (let woman = 0; woman < n; woman++) {
      if (woman === result.partnerMen[man]) continue;
      const blocks = menRank[man][woman] < menRank[man][result.partnerMen[man]] &&
        womenRank[woman][man] < womenRank[woman][result.partnerWomen[woman]];
      ensureTrue(!blocks, "no blocking pair survives");
    }
  }
}
