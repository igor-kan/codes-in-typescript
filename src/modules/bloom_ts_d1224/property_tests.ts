import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const bf = new Core.BloomFilter(32, 4);
for (let i = 0; i < 30; i++) bf.add(`item-${i}`);
for (let i = 0; i < 30; i++) assert.equal(bf.mayContain(`item-${i}`), true);
