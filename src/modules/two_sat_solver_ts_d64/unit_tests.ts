import { assert } from "./errors.js";
import * as Core from "./core.js";
import { checkNonNeg } from "./validation.js";
checkNonNeg(1);
const satisfies = (
  assignment: Int8Array,
  clauses: readonly (readonly [number, number])[],
): boolean => {
  for (const clause of clauses) {
    const valueOf = (literal: number): boolean => {
      const variable = literal >> 1;
      const positive = (literal & 1) === 1;
      return (assignment[variable] === 1) === positive;
    };
    if (!valueOf(clause[0]) && !valueOf(clause[1])) return false;
  }
  return true;
};
const formula: Array<[number, number]> = [[1, 3], [0, 2]];
const result = Core.solveTwoSat(2, formula);
assert.equal(result.satisfiable, true);
assert.equal(result.assignment.length, 2);
assert.equal(satisfies(result.assignment, formula), true);
assert.equal(result.assignment[0] !== result.assignment[1], true);
const impossibleClauses: Array<[number, number]> = [[1, 1], [0, 0]];
const impossible = Core.solveTwoSat(1, impossibleClauses);
assert.equal(impossible.satisfiable, false);
const trivial = Core.solveTwoSat(3, []);
assert.equal(trivial.satisfiable, true);
assert.equal(trivial.assignment.join(","), "0,0,0");
const forcedClauses: Array<[number, number]> = [[1, 1]];
const forced = Core.solveTwoSat(1, forcedClauses);
assert.equal(forced.satisfiable, true);
assert.equal(forced.assignment[0], 1);
