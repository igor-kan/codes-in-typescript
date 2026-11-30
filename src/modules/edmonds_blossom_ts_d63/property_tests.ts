import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 246813579;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const brute = (n: number, adj: readonly number[][]): number => {
  const matched = new Array<boolean>(n).fill(false);
  const rec = (): number => {
    let first = -1;
    for (let i = 0; i < n; i++) {
      if (!matched[i]) {
        first = i;
        break;
      }
    }
    if (first === -1) return 0;
    matched[first] = true;
    let best = rec();
    for (const v of adj[first]) {
      if (!matched[v]) {
        matched[v] = true;
        const cand = 1 + rec();
        if (cand > best) best = cand;
        matched[v] = false;
      }
    }
    matched[first] = false;
    return best;
  };
  return rec();
};
for (let trial = 0; trial < 18; trial++) {
  const n = 3 + (rnd() % 6);
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (rnd() % 100 < 45) {
        adj[i].push(j);
        adj[j].push(i);
      }
    }
  }
  const res = Core.blossomMaxMatching(n, adj);
  assert.equal(res.size, brute(n, adj));
  for (let u = 0; u < n; u++) {
    const v = res.match[u];
    if (v === -1) continue;
    ensureTrue(v >= 0 && v < n, "matched vertex in range");
    ensureTrue(adj[u].includes(v), "matched edge exists");
    assert.equal(res.match[v], u);
  }
}
