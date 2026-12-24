import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const p = Core.longestPalindrome("abacdfgdcabaabac");
assert.equal(p, p.split("").reverse().join(""));
