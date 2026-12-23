import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const t = new Core.PrefixTrie();
t.insert("type"); t.insert("typescript"); t.insert("typed");
assert.equal(t.countPrefix("type"), 3);
assert.equal(t.contains("typ"), false);
