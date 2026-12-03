import { StableMatchResult } from "./types.js";

function validatePreferences(rows: readonly (readonly number[])[], size: number): void {
  if (rows.length !== size) throw new Error("preference row count mismatch");
  for (const row of rows) {
    if (row.length !== size) throw new Error("preference row length mismatch");
    const seen = new Uint8Array(size);
    for (const value of row) {
      if (!Number.isInteger(value) || value < 0 || value >= size) {
        throw new Error("preference out of range");
      }
      if (seen[value] !== 0) throw new Error("duplicate preference");
      seen[value] = 1;
    }
  }
}

function rankTable(rows: readonly (readonly number[])[]): Int32Array[] {
  const ranks: Int32Array[] = [];
  for (const row of rows) {
    const rank = new Int32Array(row.length).fill(-1);
    for (let i = 0; i < row.length; i++) rank[row[i]] = i;
    ranks.push(rank);
  }
  return ranks;
}

export function stableMatching(
  size: number,
  menPrefs: readonly (readonly number[])[],
  womenPrefs: readonly (readonly number[])[],
): StableMatchResult {
  if (!Number.isInteger(size) || size < 0) throw new Error("size must be a non-negative integer");
  validatePreferences(menPrefs, size);
  validatePreferences(womenPrefs, size);
  const womenRank = rankTable(womenPrefs);
  const partnerMen = new Int32Array(size).fill(-1);
  const partnerWomen = new Int32Array(size).fill(-1);
  const nextChoice = new Int32Array(size);
  const free: number[] = [];
  for (let man = 0; man < size; man++) free.push(man);
  for (let head = 0; head < free.length; head++) {
    const man = free[head];
    if (partnerMen[man] !== -1) continue;
    while (partnerMen[man] === -1 && nextChoice[man] < size) {
      const woman = menPrefs[man][nextChoice[man]];
      nextChoice[man]++;
      const current = partnerWomen[woman];
      if (current === -1) {
        partnerMen[man] = woman;
        partnerWomen[woman] = man;
      } else if (womenRank[woman][man] < womenRank[woman][current]) {
        partnerMen[current] = -1;
        free.push(current);
        partnerMen[man] = woman;
        partnerWomen[woman] = man;
      }
    }
  }
  return { partnerMen, partnerWomen };
}

export function isStableMatching(
  size: number,
  menPrefs: readonly (readonly number[])[],
  womenPrefs: readonly (readonly number[])[],
  partnerMen: Int32Array,
  partnerWomen: Int32Array,
): boolean {
  if (size === 0) return true;
  const menRank = rankTable(menPrefs);
  const womenRank = rankTable(womenPrefs);
  for (let man = 0; man < size; man++) {
    const wife = partnerMen[man];
    if (wife < 0) return false;
    for (let woman = 0; woman < size; woman++) {
      if (woman === wife) continue;
      const husband = partnerWomen[woman];
      if (husband < 0) return false;
      if (menRank[man][woman] < menRank[man][wife] &&
          womenRank[woman][man] < womenRank[woman][husband]) {
        return false;
      }
    }
  }
  return true;
}
