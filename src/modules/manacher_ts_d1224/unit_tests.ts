import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
assert.equal(Core.longestPalindrome("racecar"), "racecar");
assert.equal(Core.longestPalindrome("cbbd"), "bb");
