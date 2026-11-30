import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 987654321;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const n = 33;
const lct = new Core.LinkCutTree(n);
for (let i = 0; i < n; i++) lct.setValue(i, i + 1);
for (let i = 0; i + 1 < n; i++) lct.link(i, i + 1);
for (let i = 0; i < n; i++) {
  const expected = ((i + 1) * (i + 2)) / 2;
  assert.equal(lct.pathSum(0, i), expected);
}
for (let i = 0; i + 1 < n; i += 2) lct.cut(i, i + 1);
const dsu = new Array<number>(n).fill(-1);
const find = (x: number): number => {
  let r = x;
  while (dsu[r] !== -1) r = dsu[r];
  while (x !== r) {
    const nx = dsu[x];
    dsu[x] = r;
    x = nx;
  }
  return r;
};
const union = (a: number, b: number): void => {
  const ra = find(a);
  const rb = find(b);
  if (ra !== rb) dsu[ra] = rb;
};
for (let i = 1; i + 1 < n; i += 2) union(i, i + 1);
for (let trial = 0; trial < 40; trial++) {
  const a = rnd() % n;
  const b = rnd() % n;
  const same = find(a) === find(b);
  assert.equal(lct.connected(a, b), same);
  if (same) {
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const expected = ((hi + 1) * (hi + 2)) / 2 - (lo * (lo + 1)) / 2;
    assert.equal(lct.pathSum(a, b), expected);
  }
}
assert.equal(lct.summary().nodes, n);
