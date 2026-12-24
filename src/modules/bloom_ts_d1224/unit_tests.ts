import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const bf = new Core.BloomFilter(16, 4);
bf.add("alpha"); bf.add("beta");
assert.equal(bf.mayContain("alpha"), true);
assert.equal(bf.mayContain("beta"), true);
