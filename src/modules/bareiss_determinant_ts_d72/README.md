# Fraction-Free Bareiss Integer Determinant Solver (`bareiss_determinant_ts_d72`)

> Category: **Linear Algebra** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes the exact determinant of an integer square matrix by Bareiss fraction-free Gaussian elimination with row pivoting and exact integer divisions by the previous pivot.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(n^3) exact fraction-free elimination on an n x n matrix` |
| **Space Complexity** | `O(n^2) working matrix copy` |

## Mathematical & Safety Invariants

- The determinant equals the recursive Laplace expansion value for small integer matrices.
- Row swaps flip the sign and are counted in the result record.
- Singular matrices report a zero determinant and a singular flag.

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
