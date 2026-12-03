# Idempotent Sparse Table Range-Minimum Index Engine (`sparse_table_rmq_ts_d65`)

> Category: **Range Query Structures** | Language: **TypeScript (ES2022 Strict)**

## Overview

Precomputes overlapping power-of-two interval minima in a logarithmic table so that any half-open range minimum value and its leftmost index are answered with two table lookups.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(1) range-minimum and index queries after O(N log N) table construction` |
| **Space Complexity** | `O(N log N)` |

## Mathematical & Safety Invariants

- Every queried range value equals the direct scan minimum and the returned index is the leftmost occurrence of that minimum.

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
