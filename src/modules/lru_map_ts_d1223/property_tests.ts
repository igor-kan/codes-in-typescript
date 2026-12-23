import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const c = new Core.LruCache<number>(3);
for (let i = 0; i < 10; i++) c.set(`k${i}`, i);
assert.equal(c.size(), 3);
assert.equal(c.get("k0"), undefined);
assert.equal(c.get("k9"), 9);
