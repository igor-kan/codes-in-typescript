import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const data = [5, 5, 7, 1, 7, 9, 1, 3, 3, 3, 8, 2];
const engine = new Core.MoRangeDistinct(data);
const queries: { l: number; r: number }[] = [];
for (let l = 0; l < data.length; l++) {
  for (let r = l; r < data.length; r++) queries.push({ l, r });
}
const answers = engine.answer(queries);
let cursor = 0;
for (let l = 0; l < data.length; l++) {
  for (let r = l; r < data.length; r++) {
    const seen = new Set<number>();
    for (let k = l; k <= r; k++) seen.add(data[k]);
    assert.equal(answers[cursor], seen.size);
    cursor++;
  }
}
const relabeled = new Core.MoRangeDistinct(data.map((value) => value * 1000 + 7));
assert.deepEqual(relabeled.answer(queries), answers);
assert.equal(engine.answer([{ l: 4, r: 4 }])[0], 1);
