import { MinHashSignature } from "./types.js";

const MAX_HASH = 0xffffffff;

export function hashToken(token: string, seed: number): number {
  let h = (0x811c9dc5 ^ (seed >>> 0)) >>> 0;
  for (let i = 0; i < token.length; i++) {
    h ^= token.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export function minHashSignature(tokens: readonly string[], k: number): MinHashSignature {
  if (!Number.isInteger(k) || k < 1) {
    throw new Error("k must be a positive integer");
  }
  const hashes: number[] = [];
  for (let i = 0; i < k; i++) hashes.push(MAX_HASH);
  for (const token of tokens) {
    for (let i = 0; i < k; i++) {
      const seed = Math.imul(i + 1, 0x9e3779b9) >>> 0;
      const value = hashToken(token, seed);
      if (value < hashes[i]) hashes[i] = value;
    }
  }
  return { hashes, k };
}

export function jaccardEstimate(a: MinHashSignature, b: MinHashSignature): number {
  if (a.k !== b.k || a.hashes.length !== b.hashes.length) {
    throw new Error("signature dimensions must match");
  }
  let equal = 0;
  for (let i = 0; i < a.k; i++) {
    if (a.hashes[i] === b.hashes[i]) equal++;
  }
  return equal / a.k;
}

export function exactJaccard(a: readonly string[], b: readonly string[]): number {
  const sa = new Set<string>(a);
  const sb = new Set<string>(b);
  if (sa.size === 0 && sb.size === 0) return 1;
  let inter = 0;
  for (const token of sa) {
    if (sb.has(token)) inter++;
  }
  const union = sa.size + sb.size - inter;
  return union === 0 ? 1 : inter / union;
}
