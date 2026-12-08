# Merge-Sort Inversion Counting Engine (`merge_sort_inversion_count_ts_d67`)

> Category: **Sorting & Counting** | Language: **TypeScript (ES2022 Strict)**

## Overview

Counts pairs i < j with a[i] > a[j] while producing the ascending order, adding the size of the remaining left run each time a right-run element wins a merge comparison.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N log N) stable merge with cross-half inversion accounting` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- The reported count equals the quadratic brute-force inversion count and the returned array is the non-decreasing multiset of the input.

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
