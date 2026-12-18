import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 710400;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
for (let trial = 0; trial < 180; trial++) {
  const len = 1 + (rnd() % 9);
  let payload = "";
  for (let i = 0; i < len; i++) payload += String(rnd() % 10);
  const cd = Core.dammCheckDigit(payload);
  ensureTrue(cd >= 0 && cd <= 9, "check digit in range");
  const full = payload + String(cd);
  assert.equal(Core.dammValidate(full).valid, true);
  const pos = rnd() % full.length;
  const orig = Number(full.charAt(pos));
  const repl = String((orig + 1 + (rnd() % 9)) % 10);
  const mutated = full.slice(0, pos) + repl + full.slice(pos + 1);
  assert.equal(Core.dammValidate(mutated).valid, false);
}
