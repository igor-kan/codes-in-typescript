import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 730400;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
function referenceCrc(bytes: readonly number[]): number {
  let crc = 0xffffffff;
  for (const b of bytes) {
    crc = (crc ^ b) >>> 0;
    for (let k = 0; k < 8; k++) {
      crc = ((crc >>> 1) ^ (0xedb88320 & -(crc & 1))) >>> 0;
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}
for (let trial = 0; trial < 150; trial++) {
  const len = rnd() % 80;
  const bytes: number[] = [];
  for (let i = 0; i < len; i++) bytes.push(rnd() & 0xff);
  const actual = Core.crc32(bytes);
  ensureTrue(actual >= 0 && actual <= 0xffffffff, "checksum within uint32");
  assert.equal(actual, referenceCrc(bytes));
  assert.equal(Core.crc32([]), 0);
  const split = len === 0 ? 0 : rnd() % (len + 1);
  const head = bytes.slice(0, split);
  const tail = bytes.slice(split);
  assert.equal(Core.crc32(tail, Core.crc32(head)), actual);
  const digest = Core.crc32Digest("");
  assert.equal(digest.hex.length, 8);
  assert.equal(Core.crc32Text("123456789"), 0xcbf43926);
}
