# Extended Euclid Modular Inverse with GCD Witness in TypeScript (`mod_inverse_extgcd_ts_d69`)

> Category: **Number Theory** | Language: **TypeScript (ES2022 Strict)**

## Overview

Runs the iterative extended Euclidean algorithm to derive Bezout coefficients and returns the normalized modular inverse together with the gcd witness, reporting a zero inverse whenever the residue is not invertible.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log min(A, M)) iterative Bezout descent` |
| **Space Complexity** | `O(1) auxiliary storage` |

## Mathematical & Safety Invariants

- For coprime residues the product of value and inverse is congruent to one.
- The reported gcd matches an independent Euclid computation.
- Non-coprime residues are reported with a zero inverse.

## Module Architecture

| File | Lifecycle Role |
| :--- | :--- |
| `types.ts` | Stage 01 |
| `errors.ts` | Stage 02 |
| `interface.ts` | Stage 03 |
| `core.ts` | Stage 04 |
| `validation.ts` | Stage 05 |
| `fast_path.ts` | Stage 06 |
| `concurrent.ts` | Stage 07 |
| `invariants.ts` | Stage 08 |
| `unit_tests.ts` | Stage 09 |
| `property_tests.ts` | Stage 10 |
| `benchmark.ts` | Stage 11 |
| `README.md` | Stage 12 |

## Verification & Execution Example

```text
tsc --strict --target ES2022 --module NodeNext --moduleResolution NodeNext *.ts --outDir /tmp/ts_build && node /tmp/ts_build/unit_tests.js
```

---
© 2026 Igor Kan
