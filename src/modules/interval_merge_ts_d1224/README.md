# Sweepline Interval Union & Peak Concurrency Counter (`interval_merge_ts_d1224`)

> Category: **Interval Algorithms** | Language: **TypeScript (ES2022 Strict)**

## Overview

Merges overlapping closed intervals into minimal disjoint spans and computes maximum simultaneous overlap.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N log N) endpoint sweep and disjoint merge` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- Merged intervals are strictly disjoint and sorted ascending.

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
