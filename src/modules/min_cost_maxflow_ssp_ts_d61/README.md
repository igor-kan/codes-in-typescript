# Successive Shortest Path Min-Cost Max-Flow with Residual SPFA (`min_cost_maxflow_ssp_ts_d61`)

> Category: **Network Flow** | Language: **TypeScript (ES2022 Strict)**

## Overview

Sends maximum s-t flow at minimum total cost by repeatedly locating the cheapest residual augmenting path with a queue-based label-correcting search.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(F * V * E) residual label-correcting augmentation` |
| **Space Complexity** | `O(V + E)` |

## Mathematical & Safety Invariants

- Every augmentation uses the cheapest residual path and total cost equals the LP optimum.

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
