import { MatchSpan } from "./types.js";

const BASE = 131;

export function rabinKarp(text: string, pattern: string): MatchSpan {
  const n = text.length;
  const m = pattern.length;
  if (m === 0 || m > n) return { positions: [], hash: 0 };
  let high = 1;
  for (let i = 0; i < m - 1; i++) high = Math.imul(high, BASE) >>> 0;
  let ph = 0;
  for (let i = 0; i < m; i++) {
    ph = (Math.imul(ph, BASE) + pattern.charCodeAt(i)) >>> 0;
  }
  let th = 0;
  for (let i = 0; i < m; i++) {
    th = (Math.imul(th, BASE) + text.charCodeAt(i)) >>> 0;
  }
  const positions: number[] = [];
  for (let i = 0; i + m <= n; i++) {
    if (th === ph && text.slice(i, i + m) === pattern) positions.push(i);
    if (i + m < n) {
      const removed = Math.imul(text.charCodeAt(i), high) >>> 0;
      th = (Math.imul((th - removed) >>> 0, BASE) + text.charCodeAt(i + m)) >>> 0;
    }
  }
  return { positions, hash: ph };
}
