# Path-Halving Union-by-Size Disjoint Set Partition (`union_find_ts_d1223`)

> Category: **Disjoint Sets** | Language: **TypeScript (ES2022 Strict)**

## Overview

Tracks dynamic equivalence classes with iterative path halving and exact component cardinality accounting.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(alpha(N)) amortized union and connectivity query` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- Sum of distinct component sizes equals N after every merge sequence.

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
