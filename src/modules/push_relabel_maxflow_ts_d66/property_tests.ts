import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 660004;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const reference = (n: number, s: number, t: number, edges: Array<[number, number, number]>): number => {
  const cap: number[][] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) row.push(0);
    cap.push(row);
  }
  for (const edge of edges) cap[edge[0]][edge[1]] += edge[2];
  let flow = 0;
  for (;;) {
    const previous = new Int32Array(n).fill(-1);
    previous[s] = s;
    const queue: number[] = [s];
    for (let head = 0; head < queue.length; head++) {
      const u = queue[head];
      for (let v = 0; v < n; v++) {
        if (previous[v] === -1 && cap[u][v] > 0) {
          previous[v] = u;
          queue.push(v);
        }
      }
    }
    if (previous[t] === -1) break;
    let addition = Infinity;
    let cursor = t;
    while (cursor !== s) {
      const u = previous[cursor];
      if (cap[u][cursor] < addition) addition = cap[u][cursor];
      cursor = u;
    }
    cursor = t;
    while (cursor !== s) {
      const u = previous[cursor];
      cap[u][cursor] -= addition;
      cap[cursor][u] += addition;
      cursor = u;
    }
    flow += addition;
  }
  return flow;
};
for (let trial = 0; trial < 40; trial++) {
  const n = 2 + (rnd() % 5);
  const source = 0;
  const sink = n - 1;
  const edges: Array<[number, number, number]> = [];
  for (let u = 0; u < n; u++) {
    for (let v = 0; v < n; v++) {
      if (u !== v && rnd() % 3 === 0) {
        edges.push([u, v, 1 + (rnd() % 8)]);
      }
    }
  }
  const result = Core.pushRelabelMaxFlow(n, source, sink, edges);
  const expected = reference(n, source, sink, edges);
  assert.equal(result.maxFlow, expected);
  ensureTrue(result.maxFlow >= 0, "max flow is non-negative");
  let leaving = 0;
  for (const edge of edges) {
    if (edge[0] === source) leaving += edge[2];
  }
  ensureTrue(result.maxFlow <= leaving, "max flow bounded by source capacity");
}
