import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 670001;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 60; trial++) {
  const n = 2 + (rnd() % 6);
  const edges: Array<[number, number]> = [];
  for (let v = 1; v < n; v++) {
    const parent = rnd() % v;
    edges.push([v, parent]);
    edges.push([v, parent]);
  }
  const extra = rnd() % 5;
  for (let e = 0; e < extra; e++) {
    const u = rnd() % n;
    const v = rnd() % n;
    edges.push([u, v]);
    edges.push([u, v]);
  }
  const result = Core.eulerianCircuit(n, edges);
  assert.equal(result.ok, true);
  assert.equal(result.edges, edges.length);
  assert.equal(result.circuit.length, edges.length + 1);
  ensureTrue(
    result.circuit[0] === result.circuit[result.circuit.length - 1],
    "circuit is closed",
  );
  const counts = new Map<string, number>();
  for (const [u, v] of edges) {
    const key = u < v ? `${u}:${v}` : `${v}:${u}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  for (let i = 0; i + 1 < result.circuit.length; i++) {
    const a = result.circuit[i];
    const b = result.circuit[i + 1];
    const key = a < b ? `${a}:${b}` : `${b}:${a}`;
    const remaining = counts.get(key) ?? 0;
    ensureTrue(remaining > 0, "each traversed transition matches an unused edge");
    counts.set(key, remaining - 1);
  }
  let leftover = 0;
  for (const value of counts.values()) leftover += value;
  ensureTrue(leftover === 0, "every input edge is traversed exactly once");
}
