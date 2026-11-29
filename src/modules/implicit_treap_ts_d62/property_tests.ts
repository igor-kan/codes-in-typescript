import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const treap = new Core.ImplicitTreap(777);
const model: number[] = [];
for (let i = 0; i < 24; i++) {
  treap.append(i * i);
  model.push(i * i);
}
treap.reverseRange(3, 17);
model.splice(3, 15, ...model.slice(3, 18).reverse());
assert.equal(treap.toArray().join(","), model.join(","));
assert.equal(treap.rangeSum(0, 23), model.reduce((s, x) => s + x, 0));
treap.reverseRange(0, 23);
assert.equal(treap.toArray().join(","), model.slice().reverse().join(","));
assert.equal(treap.size(), 24);
assert.equal(treap.rangeSum(5, 5), model.slice().reverse()[5]);
