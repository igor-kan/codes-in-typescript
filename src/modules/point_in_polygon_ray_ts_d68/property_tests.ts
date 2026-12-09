import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 680700;
const rnd = (): number => {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return seed;
};
const square = [
  { x: 0, y: 0 },
  { x: 6, y: 0 },
  { x: 6, y: 6 },
  { x: 0, y: 6 },
];
for (let trial = 0; trial < 160; trial++) {
  const dx = (rnd() % 21) - 10;
  const dy = (rnd() % 21) - 10;
  const qx = (rnd() % 13) - 3;
  const qy = (rnd() % 13) - 3;
  const base = Core.pointInPolygon(square, { x: qx, y: qy });
  const shiftedPoly = square.map((p) => ({ x: p.x + dx, y: p.y + dy }));
  const shifted = Core.pointInPolygon(shiftedPoly, { x: qx + dx, y: qy + dy });
  assert.equal(shifted.inside, base.inside);
  assert.equal(shifted.boundary, base.boundary);
  const strictBox = qx > 0 && qx < 6 && qy > 0 && qy < 6;
  if (!base.boundary) assert.equal(base.inside, strictBox);
  const vertex = Core.pointInPolygon(square, square[trial % square.length]);
  assert.equal(vertex.inside, true);
  assert.equal(vertex.boundary, true);
}
