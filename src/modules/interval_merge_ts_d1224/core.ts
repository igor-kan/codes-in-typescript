import { SpanPair } from "./types.js";

export function mergeSpans(spans: readonly SpanPair[]): SpanPair[] {
  if (spans.length === 0) return [];
  const sorted = [...spans].sort((a, b) => a.lo - b.lo || a.hi - b.hi);
  const out: SpanPair[] = [{ lo: sorted[0].lo, hi: sorted[0].hi }];
  for (let i = 1; i < sorted.length; i++) {
    const last = out[out.length - 1];
    if (sorted[i].lo <= last.hi) out[out.length - 1] = { lo: last.lo, hi: Math.max(last.hi, sorted[i].hi) };
    else out.push({ lo: sorted[i].lo, hi: sorted[i].hi });
  }
  return out;
}
