# O(N log N) Patience-Sorting Longest Increasing Subsequence (`lis_patience_ts_d1224`)

> Category: **Dynamic Programming** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes the length of the longest strictly increasing subsequence in O(N log N) time.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N log N) binary-search tail array` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- Strictly reversed input returns 1 and strictly increasing returns N.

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
