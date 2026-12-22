import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 720700;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
for (let trial = 0; trial < 80; trial++) {
  const n = 1 + (rnd() % 40);
  const k = 1 + (rnd() % 10);
  const survivor = Core.josephusSurvivor(n, k);
  const order = Core.josephusEliminationOrder(n, k);
  ensureTrue(survivor >= 1 && survivor <= n, "survivor within label range");
  assert.equal(order.length, n);
  assert.equal(order[order.length - 1], survivor);
  const seen = new Set<number>();
  for (const label of order) {
    ensureTrue(label >= 1 && label <= n, "label within range");
    ensureTrue(!seen.has(label), "labels unique in elimination order");
    seen.add(label);
  }
  assert.equal(seen.size, n);
  if (k === 1) {
    assert.equal(survivor, n);
  }
  let rec = 0;
  for (let size = 2; size <= n; size++) rec = (rec + k) % size;
  assert.equal(survivor, rec + 1);
  const summary = Core.josephusRound(n, k);
  assert.equal(summary.survivor, survivor);
  assert.equal(summary.eliminationOrder.length, n);
}
