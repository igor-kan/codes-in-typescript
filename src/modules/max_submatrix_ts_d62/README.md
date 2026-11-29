# Two-Dimensional Kadane Maximum-Sum Submatrix Extractor (`max_submatrix_ts_d62`)

> Category: **Dynamic Programming** | Language: **TypeScript (ES2022 Strict)**

## Overview

Finds the contiguous submatrix with the largest element sum by fixing row bands, collapsing them into a column-sum array, and applying Kadane's one-dimensional scan to locate the optimal column window.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(R^2 * C) row-pair column compression with a linear Kadane scan per band` |
| **Space Complexity** | `O(C)` |

## Mathematical & Safety Invariants

- The reported rectangle sums to the returned maximum and no rectangle exceeds it.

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
