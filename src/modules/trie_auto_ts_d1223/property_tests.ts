import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const t = new Core.PrefixTrie();
t.insert("dup"); t.insert("dup");
assert.equal(t.countPrefix("du"), 1);
