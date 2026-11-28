import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const sam = new Core.SuffixAutomaton("ababa");
assert.equal(sam.distinctSubstrings(), 9);
assert.equal(sam.occurrences("aba"), 2);
assert.equal(sam.occurrences("bab"), 1);
assert.equal(sam.occurrences("zzz"), 0);
