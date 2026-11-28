import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const engine = new Core.MoRangeDistinct([1, 2, 1, 3, 2, 4]);
const answers = engine.answer([
  { l: 0, r: 2 },
  { l: 1, r: 4 },
  { l: 2, r: 5 },
  { l: 0, r: 5 },
  { l: 3, r: 3 },
]);
assert.deepEqual(answers, [2, 3, 4, 4, 1]);
assert.deepEqual(engine.answer([]), []);
