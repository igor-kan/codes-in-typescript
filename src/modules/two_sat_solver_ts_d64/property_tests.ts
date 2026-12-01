import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
let seed = 112358;
const rnd = (): number => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed;
};
const satisfiesAssignment = (
  assignment: Int8Array,
  clauses: readonly (readonly [number, number])[],
): boolean => {
  for (const clause of clauses) {
    const a = clause[0];
    const b = clause[1];
    const valueOf = (literal: number): boolean => {
      const variable = literal >> 1;
      const positive = (literal & 1) === 1;
      return (assignment[variable] === 1) === positive;
    };
    if (!valueOf(a) && !valueOf(b)) return false;
  }
  return true;
};
for (let trial = 0; trial < 40; trial++) {
  const n = 1 + (rnd() % 8);
  const m = rnd() % 16;
  const literals = 2 * n;
  const clauses: Array<[number, number]> = [];
  for (let i = 0; i < m; i++) {
    clauses.push([rnd() % literals, rnd() % literals]);
  }
  const result = Core.solveTwoSat(n, clauses);
  let feasible = false;
  for (let mask = 0; mask < (1 << n); mask++) {
    let ok = true;
    for (const clause of clauses) {
      const valueOf = (literal: number): boolean => {
        const variable = literal >> 1;
        const positive = (literal & 1) === 1;
        return (((mask >> variable) & 1) === 1) === positive;
      };
      if (!valueOf(clause[0]) && !valueOf(clause[1])) {
        ok = false;
        break;
      }
    }
    if (ok) {
      feasible = true;
      break;
    }
  }
  assert.equal(result.satisfiable, feasible);
  if (result.satisfiable) {
    assert.equal(result.assignment.length, n);
    ensureTrue(satisfiesAssignment(result.assignment, clauses), "returned assignment satisfies every clause");
  } else {
    assert.equal(result.assignment.length, n);
  }
}
