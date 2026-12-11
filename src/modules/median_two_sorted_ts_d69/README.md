# Logarithmic Two-Sorted-Array Median Partition in TypeScript (`median_two_sorted_ts_d69`)

> Category: **Selection** | Language: **TypeScript (ES2022 Strict)**

## Overview

Finds the median of two sorted arrays by binary-searching the partition of the shorter array until the left halves are no larger than the right halves, then averaging the boundary values for even totals.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log(min(N, M))) binary partition search` |
| **Space Complexity** | `O(1) auxiliary storage` |

## Mathematical & Safety Invariants

- The reported median equals the median of the merged arrays.
- Odd totals select a real element while even totals average two real elements.
- Swapping the input arrays never changes the result.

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
