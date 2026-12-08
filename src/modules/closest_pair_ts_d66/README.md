# Shamos-Hoey Divide-and-Conquer Closest Pair Engine (`closest_pair_ts_d66`)

> Category: **Computational Geometry** | Language: **TypeScript (ES2022 Strict)**

## Overview

Sorts points by x, recursively solves each half, and merges by scanning the vertical strip within the current best distance, comparing only a constant number of y-neighbours per point.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N log N) divide-and-conquer with a y-sorted strip scan per merge` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- The reported distance equals the brute-force minimum over all point pairs and the returned index pair realises exactly that distance.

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
