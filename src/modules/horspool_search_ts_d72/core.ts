import { HorspoolSummary } from "./types.js";

function buildShift(pattern: string): Int32Array {
  const m = pattern.length;
  const shift = new Int32Array(256).fill(m);
  for (let i = 0; i < m - 1; i++) {
    shift[pattern.charCodeAt(i)] = m - 1 - i;
  }
  return shift;
}

function findFrom(text: string, pattern: string, shift: Int32Array, from: number): number {
  const m = pattern.length;
  let pos = from;
  while (pos + m <= text.length) {
    let j = m - 1;
    while (j >= 0 && text.charCodeAt(pos + j) === pattern.charCodeAt(j)) j--;
    if (j < 0) return pos;
    let step = shift[text.charCodeAt(pos + m - 1)];
    if (step < 1) step = 1;
    pos += step;
  }
  return -1;
}

export function horspoolFind(text: string, pattern: string): number {
  if (pattern.length === 0) {
    throw new Error("pattern must not be empty");
  }
  return findFrom(text, pattern, buildShift(pattern), 0);
}

export function horspoolFindAll(text: string, pattern: string): number[] {
  if (pattern.length === 0) {
    throw new Error("pattern must not be empty");
  }
  const m = pattern.length;
  const shift = buildShift(pattern);
  const out: number[] = [];
  let from = 0;
  while (from + m <= text.length) {
    const idx = findFrom(text, pattern, shift, from);
    if (idx < 0) break;
    out.push(idx);
    from = idx + 1;
  }
  return out;
}

export function horspoolSummary(text: string, pattern: string): HorspoolSummary {
  const all = horspoolFindAll(text, pattern);
  return { occurrences: all.length, firstIndex: all.length > 0 ? all[0] : -1 };
}
