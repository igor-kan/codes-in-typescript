import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 670003;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const floyd = (
  n: number,
  source: number,
  edges: Array<{ from: number; to: number; weight: number }>,
): { dist: number[]; neg: boolean } => {
  const d: number[][] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) row.push(i === j ? 0 : Infinity);
    d.push(row);
  }
  for (const edge of edges) {
    if (edge.weight < d[edge.from][edge.to]) d[edge.from][edge.to] = edge.weight;
  }
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const through = d[i][k] + d[k][j];
        if (through < d[i][j]) d[i][j] = through;
      }
    }
  }
  let neg = false;
  for (let i = 0; i < n; i++) {
    if (d[source][i] !== Infinity && d[i][i] < 0) neg = true;
  }
  return { dist: d[source].slice(), neg };
};
const close = (a: number, b: number): boolean => a === b || Math.abs(a - b) < 1e-9;
for (let trial = 0; trial < 60; trial++) {
  const n = 1 + (rnd() % 6);
  const source = rnd() % n;
  const edges: Array<{ from: number; to: number; weight: number }> = [];
  const edgeCount = rnd() % (n * n + 1);
  for (let e = 0; e < edgeCount; e++) {
    edges.push({
      from: rnd() % n,
      to: rnd() % n,
      weight: (rnd() % 12) - 3,
    });
  }
  const result = Core.bellmanFord(n, source, edges);
  const oracle = floyd(n, source, edges);
  assert.equal(result.negativeCycle, oracle.neg);
  assert.equal(result.dist.length, n);
  if (!oracle.neg) {
    for (let v = 0; v < n; v++) {
      ensureTrue(close(result.dist[v], oracle.dist[v]), "distance matches Floyd-Warshall oracle");
      ensureTrue(result.dist[source] === 0, "source distance is zero");
    }
  }
}
