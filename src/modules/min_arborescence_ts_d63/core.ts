import { ArborescenceResult } from "./types.js";

export function minArborescence(
  n: number,
  root0: number,
  edgeList: readonly (readonly [number, number, number])[],
): ArborescenceResult {
  if (!Number.isInteger(n) || n < 1) throw new Error("n must be positive");
  if (root0 < 0 || root0 >= n) throw new Error("root outside vertex range");
  let count = n;
  let root = root0;
  let edges: Array<[number, number, number]> = edgeList.map((e) => [e[0], e[1], e[2]]);
  let total = 0;
  for (;;) {
    const inCost = new Float64Array(count).fill(Number.POSITIVE_INFINITY);
    const pre = new Int32Array(count).fill(-1);
    for (const [u, v, w] of edges) {
      if (u !== v && w < inCost[v]) {
        inCost[v] = w;
        pre[v] = u;
      }
    }
    inCost[root] = 0;
    for (let i = 0; i < count; i++) {
      if (inCost[i] === Number.POSITIVE_INFINITY) {
        return { cost: Number.POSITIVE_INFINITY, ok: false };
      }
      total += inCost[i];
    }
    const id = new Int32Array(count).fill(-1);
    const visited = new Int32Array(count).fill(-1);
    let cycles = 0;
    for (let i = 0; i < count; i++) {
      let v = i;
      while (v !== root && id[v] === -1 && visited[v] !== i) {
        visited[v] = i;
        v = pre[v];
      }
      if (v !== root && id[v] === -1) {
        id[v] = cycles;
        let u = pre[v];
        while (u !== v) {
          id[u] = cycles;
          u = pre[u];
        }
        cycles++;
      }
    }
    if (cycles === 0) {
      return { cost: total, ok: true };
    }
    for (let i = 0; i < count; i++) {
      if (id[i] === -1) {
        id[i] = cycles;
        cycles++;
      }
    }
    const next: Array<[number, number, number]> = [];
    for (const [u, v, w] of edges) {
      const nu = id[u];
      const nv = id[v];
      if (nu !== nv) next.push([nu, nv, w - inCost[v]]);
    }
    root = id[root];
    count = cycles;
    edges = next;
  }
}
