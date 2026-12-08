import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 660002;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const kruskal = (n: number, edges: Array<{ u: number; v: number; weight: number }>): { weight: number; comps: number } => {
  const parent: number[] = [];
  for (let i = 0; i < n; i++) parent.push(i);
  const find = (x: number): number => {
    let root = x;
    while (parent[root] !== root) root = parent[root];
    let node = x;
    while (parent[node] !== node) {
      const next = parent[node];
      parent[node] = root;
      node = next;
    }
    return root;
  };
  const sorted = edges.slice().sort((a, b) => a.weight - b.weight);
  let weight = 0;
  let comps = n;
  for (const edge of sorted) {
    const a = find(edge.u);
    const b = find(edge.v);
    if (a !== b) {
      parent[a] = b;
      weight += edge.weight;
      comps--;
    }
  }
  return { weight, comps };
};
for (let trial = 0; trial < 50; trial++) {
  const n = rnd() % 9;
  const edges: Array<{ u: number; v: number; weight: number }> = [];
  const edgeCount = rnd() % (n * n + 1);
  for (let e = 0; e < edgeCount && n > 1; e++) {
    const u = rnd() % n;
    const v = rnd() % n;
    if (u === v) continue;
    edges.push({ u, v, weight: (rnd() % 19) - 9 });
  }
  const result = Core.boruvkaMst(n, edges);
  const reference = kruskal(n, edges);
  assert.equal(result.weight, reference.weight);
  assert.equal(result.components, reference.comps);
  assert.equal(result.edges.length, n - result.components);
  let recomputed = 0;
  for (const edge of result.edges) recomputed += edge.weight;
  assert.equal(recomputed, result.weight);
  ensureTrue(result.components >= 0 && result.components <= n, "component count stays in range");
}
