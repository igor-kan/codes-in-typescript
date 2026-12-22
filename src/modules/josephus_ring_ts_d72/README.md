# Josephus Ring Survivor and Elimination Order (`josephus_ring_ts_d72`)

> Category: **Combinatorial Simulation** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes the last remaining position in the Josephus circular elimination process via the linear recurrence and produces the full elimination order by direct circular simulation for cross-checking.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(n) recurrence for survivor and O(n^2) splice simulation for full order` |
| **Space Complexity** | `O(n) ring buffer for elimination order, O(1) for survivor` |

## Mathematical & Safety Invariants

- The recurrence survivor equals the final entry of the simulated elimination order.
- The elimination order is a permutation of the labels one through n.
- Non-positive ring sizes or step counts are rejected.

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
