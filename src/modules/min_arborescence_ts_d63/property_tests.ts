import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 135792468;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
type Edge = readonly [number, number, number];
const brute = (n: number, root: number, edges: readonly Edge[]): number => {
  const incoming: Array<Array<readonly [number, number]>> = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    if (u !== v) incoming[v].push([u, w]);
  }
  const parent = new Array<number>(n).fill(-1);
  let best = Number.POSITIVE_INFINITY;
  const rec = (v: number, acc: number): void => {
    if (acc >= best) return;
    if (v === n) {
      for (let i = 0; i < n; i++) {
        if (i === root) continue;
        let cur = i;
        let steps = 0;
        let ok = false;
        while (steps <= n) {
          if (cur === root) {
            ok = true;
            break;
          }
          if (cur === -1) break;
          cur = parent[cur];
          steps++;
        }
        if (!ok) return;
      }
      best = acc;
      return;
    }
    if (v === root) {
      rec(v + 1, acc);
      return;
    }
    for (const [u, w] of incoming[v]) {
      parent[v] = u;
      rec(v + 1, acc + w);
    }
    parent[v] = -1;
  };
  rec(0, 0);
  return best;
};
for (let trial = 0; trial < 16; trial++) {
  const n = 3 + (rnd() % 3);
  const edges: Edge[] = [];
  for (let u = 0; u < n; u++) {
    for (let v = 0; v < n; v++) {
      if (u !== v && rnd() % 100 < 55) {
        edges.push([u, v, 1 + (rnd() % 9)]);
      }
    }
  }
  const res = Core.minArborescence(n, 0, edges);
  const expected = brute(n, 0, edges);
  assert.equal(res.cost, expected);
  assert.equal(res.ok, Number.isFinite(expected));
}
