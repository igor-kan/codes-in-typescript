import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const jobs = [
  { start: 0, end: 2, weight: 3 },
  { start: 1, end: 3, weight: 5 },
  { start: 2, end: 4, weight: 2 },
  { start: 3, end: 5, weight: 4 },
];
const best = Core.weightedIntervalSchedule(jobs);
assert.equal(best.weight, 9);
assert.equal(best.jobs.length, 2);
assert.equal(best.jobs.join(","), "1,3");
const empty = Core.weightedIntervalSchedule([]);
assert.equal(empty.weight, 0);
assert.equal(empty.jobs.length, 0);
const single = Core.weightedIntervalSchedule([{ start: 1, end: 4, weight: 8 }]);
assert.equal(single.weight, 8);
assert.equal(single.jobs.join(","), "0");
const chain = Core.weightedIntervalSchedule([
  { start: 0, end: 1, weight: 2 },
  { start: 1, end: 2, weight: 3 },
  { start: 2, end: 3, weight: 4 },
]);
assert.equal(chain.weight, 9);
assert.equal(chain.jobs.length, 3);
const touching = Core.weightedIntervalSchedule([
  { start: 0, end: 2, weight: 6 },
  { start: 2, end: 4, weight: 7 },
]);
assert.equal(touching.weight, 13);
assert.equal(touching.jobs.length, 2);
