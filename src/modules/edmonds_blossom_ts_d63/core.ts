import { GeneralMatchingResult } from "./types.js";

export function blossomMaxMatching(
  n: number,
  adj: readonly number[][],
): GeneralMatchingResult {
  const match = new Int32Array(n).fill(-1);
  const base = new Int32Array(n);
  const parent = new Int32Array(n);
  const used = new Uint8Array(n);
  const blossom = new Uint8Array(n);
  const seen = new Uint8Array(n);

  const lca = (a0: number, b0: number): number => {
    seen.fill(0);
    let a = a0;
    while (true) {
      a = base[a];
      seen[a] = 1;
      const ma = match[a];
      if (ma === -1) break;
      a = parent[ma];
    }
    let b = b0;
    while (true) {
      b = base[b];
      if (seen[b] !== 0) return b;
      const mb = match[b];
      if (mb === -1) return b;
      b = parent[mb];
    }
  };

  const markPath = (v0: number, rootBase: number, child0: number): void => {
    let v = v0;
    let child = child0;
    while (base[v] !== rootBase) {
      const bv = base[v];
      blossom[bv] = 1;
      const mv = match[v];
      if (mv === -1) break;
      blossom[base[mv]] = 1;
      parent[v] = child;
      child = mv;
      v = parent[mv];
    }
  };

  const findPath = (root: number): number => {
    used.fill(0);
    parent.fill(-1);
    for (let i = 0; i < n; i++) base[i] = i;
    used[root] = 1;
    const queue: number[] = [root];
    for (let head = 0; head < queue.length; head++) {
      const v = queue[head];
      for (const to of adj[v]) {
        if (base[v] === base[to] || match[v] === to) continue;
        const mt = match[to];
        if (to === root || (mt !== -1 && parent[mt] !== -1)) {
          const curBase = lca(v, to);
          blossom.fill(0);
          markPath(v, curBase, to);
          markPath(to, curBase, v);
          for (let i = 0; i < n; i++) {
            if (blossom[base[i]] !== 0) {
              base[i] = curBase;
              if (used[i] === 0) {
                used[i] = 1;
                queue.push(i);
              }
            }
          }
        } else if (parent[to] === -1) {
          parent[to] = v;
          if (mt === -1) return to;
          used[mt] = 1;
          queue.push(mt);
        }
      }
    }
    return -1;
  };

  for (let i = 0; i < n; i++) {
    if (match[i] !== -1) continue;
    let v = findPath(i);
    while (v !== -1) {
      const pv = parent[v];
      if (pv === -1) break;
      const next = match[pv];
      match[v] = pv;
      match[pv] = v;
      v = next;
    }
  }

  let size = 0;
  for (let i = 0; i < n; i++) if (match[i] !== -1) size++;
  return { size: size >> 1, match };
}
