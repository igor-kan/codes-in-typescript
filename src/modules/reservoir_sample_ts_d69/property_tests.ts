import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 690500;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
for (let trial = 0; trial < 160; trial++) {
  const n = rnd() % 40;
  const k = rnd() % 12;
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push(rnd() % 17);
  const sampleSeed = 1 + (rnd() % 100000);
  const first = Core.reservoirSample(values, k, sampleSeed);
  const again = Core.reservoirSample(values, k, sampleSeed);
  const expectedSize = Math.min(k, n);
  assert.equal(first.sample.length, expectedSize);
  assert.deepEqual(first.sample, again.sample);
  assert.equal(first.seen, n);
  const remaining = new Map<number, number>();
  for (const value of values) remaining.set(value, (remaining.get(value) ?? 0) + 1);
  for (const value of first.sample) {
    const available = remaining.get(value) ?? 0;
    ensureTrue(available > 0, "sampled value comes from the input stream");
    remaining.set(value, available - 1);
  }
}
