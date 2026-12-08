import { LyndonFactorReport } from "./types.js";

function compareLex(a: string, b: string): number {
  const limit = Math.min(a.length, b.length);
  for (let i = 0; i < limit; i++) {
    const ca = a.charCodeAt(i);
    const cb = b.charCodeAt(i);
    if (ca < cb) return -1;
    if (ca > cb) return 1;
  }
  return a.length - b.length;
}

export function isLyndon(word: string): boolean {
  if (typeof word !== "string") throw new Error("word must be a string");
  if (word.length === 0) return false;
  if (word.length === 1) return true;
  for (let i = 1; i < word.length; i++) {
    if (compareLex(word, word.slice(i)) >= 0) return false;
  }
  return true;
}

export function lyndonFactor(text: string): LyndonFactorReport {
  if (typeof text !== "string") throw new Error("text must be a string");
  const factors: string[] = [];
  const n = text.length;
  let i = 0;
  while (i < n) {
    let j = i + 1;
    let k = i;
    while (j < n && text.charCodeAt(k) <= text.charCodeAt(j)) {
      if (text.charCodeAt(k) < text.charCodeAt(j)) k = i;
      else k++;
      j++;
    }
    const span = j - k;
    while (i <= k) {
      factors.push(text.slice(i, i + span));
      i += span;
    }
  }
  return { factors, count: factors.length };
}
