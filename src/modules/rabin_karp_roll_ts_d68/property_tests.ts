import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 680200;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const naive = (text: string, pattern: string): number[] => {
  const found: number[] = [];
  if (pattern.length === 0 || pattern.length > text.length) return found;
  for (let i = 0; i + pattern.length <= text.length; i++) {
    if (text.slice(i, i + pattern.length) === pattern) found.push(i);
  }
  return found;
};
const SYMBOLS = "abc";
for (let trial = 0; trial < 120; trial++) {
  const n = rnd() % 48;
  let text = "";
  for (let i = 0; i < n; i++) text += SYMBOLS.charAt(rnd() % SYMBOLS.length);
  const m = rnd() % 6;
  let pattern = "";
  for (let i = 0; i < m; i++) pattern += SYMBOLS.charAt(rnd() % SYMBOLS.length);
  const got = Core.rabinKarp(text, pattern).positions;
  const want = naive(text, pattern);
  assert.deepEqual(got, want);
  ensureTrue(got.length <= text.length, "match count is bounded by text length");
  for (const position of got) {
    ensureTrue(position >= 0 && position + pattern.length <= text.length, "match is in range");
  }
}
