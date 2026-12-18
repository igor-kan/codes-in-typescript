import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 710200;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
for (let trial = 0; trial < 160; trial++) {
  const len = 1 + (rnd() % 12);
  let payload = "";
  for (let i = 0; i < len; i++) payload += String(rnd() % 10);
  const check = Core.luhnCheckDigit(payload);
  const full = payload + String(check);
  const ok = Core.luhnValidate(full);
  assert.equal(ok.valid, true);
  assert.equal(ok.length, full.length);
  const pos = rnd() % full.length;
  const orig = Number(full.charAt(pos));
  const repl = String((orig + 1 + (rnd() % 9)) % 10);
  const mutated = full.slice(0, pos) + repl + full.slice(pos + 1);
  assert.equal(Core.luhnValidate(mutated).valid, false);
}
