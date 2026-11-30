# Wavelet Matrix Range K-th Smallest and Rank Engine (`wavelet_matrix_ts_d63`)

> Category: **Succinct Range Queries** | Language: **TypeScript (ES2022 Strict)**

## Overview

Builds a wavelet matrix over non-negative integers by stable bit-partitioning at every level and answers range k-th smallest and count-less-than queries in one descent per bit level.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(B) rank/select descent per query after O(B * N) stable partitioning` |
| **Space Complexity** | `O(B * N)` |

## Mathematical & Safety Invariants

- Every k-th smallest answer matches the sorted range and count-less-than matches a linear scan.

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
