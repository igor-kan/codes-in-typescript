import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 1122334455;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
for (let trial = 0; trial < 14; trial++) {
  const ncol = 4 + (rnd() % 5);
  const order: number[] = Array.from({ length: ncol }, (_, i) => i);
  for (let i = ncol - 1; i > 0; i--) {
    const j = rnd() % (i + 1);
    const t = order[i];
    order[i] = order[j];
    order[j] = t;
  }
  const rows: number[][] = [];
  let at = 0;
  while (at < ncol) {
    const take = 1 + (rnd() % Math.min(3, ncol - at));
    rows.push(order.slice(at, at + take));
    at += take;
  }
  for (let k = 0; k < 6; k++) {
    const len = 1 + (rnd() % 3);
    const decoy: number[] = [];
    for (let t = 0; t < len; t++) decoy.push(rnd() % ncol);
    rows.push(Array.from(new Set(decoy)));
  }
  const sol = Core.exactCover(ncol, rows);
  ensureTrue(sol !== null, "constructed partition must be solvable");
  if (sol !== null) {
    const cover = new Array<number>(ncol).fill(0);
    const used = new Set<number>();
    for (const r of sol) {
      ensureTrue(r >= 0 && r < rows.length, "row index in range");
      ensureTrue(!used.has(r), "row selected at most once");
      used.add(r);
      for (const c of rows[r]) cover[c]++;
    }
    for (let c = 0; c < ncol; c++) ensureTrue(cover[c] === 1, "column covered exactly once");
  }
}
