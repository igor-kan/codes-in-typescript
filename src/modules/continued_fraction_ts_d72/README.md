# Euclidean Continued Fraction and Convergent Engine (`continued_fraction_ts_d72`)

> Category: **Number Theory** | Language: **TypeScript (ES2022 Strict)**

## Overview

Converts rational numbers into simple continued fraction coefficient lists using the Euclidean algorithm, reconstructs exact rationals from coefficients, and emits successive convergents.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log max(|p|, q)) Euclidean coefficient expansion` |
| **Space Complexity** | `O(log max(|p|, q)) coefficient list` |

## Mathematical & Safety Invariants

- Reconstructing the expansion of a reduced fraction recovers that reduced fraction.
- Successive convergents satisfy the unimodular determinant identity with magnitude one.
- Zero denominators and empty coefficient lists are rejected.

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
