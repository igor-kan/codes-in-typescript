import { assert } from "./errors.js";
import * as Core from "./core.js";
import { ensureTrue } from "./invariants.js";
ensureTrue(true, "ok");
const samples: readonly bigint[] = [
  2n, 15n, 97n, 360n, 1024n, 1000003n, 600851475143n,
  1000000007n * 998244353n,
];
for (const n of samples) {
  const factors = Core.primeFactors(n);
  let product = 1n;
  for (const f of factors) {
    product *= f;
    assert.equal(Core.isPrime(f), true);
  }
  assert.equal(product, n);
  assert.equal(factors.join(","), factors.slice().sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)).join(","));
  assert.equal(Core.distinctPrimeFactors(n).length <= factors.length, true);
}
const repeated = Core.factorize(2n * 2n * 3n * 17n);
assert.equal(repeated.factors.join(","), "2,2,3,17");
assert.equal(repeated.distinct.join(","), "2,3,17");
