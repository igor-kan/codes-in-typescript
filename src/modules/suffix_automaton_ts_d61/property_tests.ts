import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const sam = new Core.SuffixAutomaton("aaaa");
assert.equal(sam.distinctSubstrings(), 4);
assert.equal(sam.occurrences("aa"), 3);
assert.equal(sam.stats().states >= 5, true);
