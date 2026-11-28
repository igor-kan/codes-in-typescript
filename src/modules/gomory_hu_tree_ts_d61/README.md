# Gusfield Gomory-Hu All-Pairs Min-Cut Tree Constructor (`gomory_hu_tree_ts_d61`)

> Category: **Network Flow** | Language: **TypeScript (ES2022 Strict)**

## Overview

Builds the Gomory-Hu cut-equivalent tree with N-1 max-flow computations so that the minimum s-t cut value for any pair is the minimum edge on the tree path.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N) maximum-flow calls on residual networks` |
| **Space Complexity** | `O(N + E)` |

## Mathematical & Safety Invariants

- Tree path minimum equals brute-force minimum s-t cut value for every pair.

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
