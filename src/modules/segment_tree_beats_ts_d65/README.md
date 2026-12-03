# Segment Tree Beats Range-Chmin Sum and Maximum Engine (`segment_tree_beats_ts_d65`)

> Category: **Range Update Structures** | Language: **TypeScript (ES2022 Strict)**

## Overview

Applies range-wide chmin updates while maintaining node maximum, strict second maximum, maximum multiplicity, and interval sum, pruning subtrees whose second maximum already dominates the update value.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log^2 N) amortised range chmin with O(log N) range sum and range maximum` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- After every range chmin, each stored element equals the minimum of its original value and all applied caps, so range sums and maxima match a direct array scan.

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
