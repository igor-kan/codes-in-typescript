import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const s = "aabxaabxcaabxaabxay";
const z = Core.computeZ(s);
for (let i = 1; i < s.length; i++) {
  let e = 0;
  while (i + e < s.length && s[e] === s[i + e]) e++;
  assert.equal(z[i], e);
}
