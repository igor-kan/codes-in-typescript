# Weighted Interval Scheduling Dynamic Program Engine (`weighted_interval_scheduling_ts_d67`)

> Category: **Dynamic Programming** | Language: **TypeScript (ES2022 Strict)**

## Overview

Chooses a maximum-weight subset of pairwise compatible jobs by sorting on finish time and combining each job with the best schedule ending before it starts.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N log N) end-sort, predecessor binary search, and O(N) reconstruction` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- The reported weight equals the brute-force optimal subset weight and every reconstructed job list is pairwise non-overlapping with weights summing to it.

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
