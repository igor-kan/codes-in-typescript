# Heavy-Light Tree Decomposition with Fenwick Path-Sum Queries (`heavy_light_path_ts_d61`)

> Category: **Trees & Path Queries** | Language: **TypeScript (ES2022 Strict)**

## Overview

Splits a rooted tree into heavy chains and maps chain heads to a Fenwick index space so node-weighted path sums compose in logarithmic time.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N) decomposition + O(log^2 N) path sum query` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- Every reported path sum equals the brute-force sum of node weights along the unique tree path.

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
