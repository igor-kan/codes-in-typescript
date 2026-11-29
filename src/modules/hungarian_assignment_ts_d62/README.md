# Kuhn-Munkres Hungarian Minimum-Cost Assignment Solver (`hungarian_assignment_ts_d62`)

> Category: **Combinatorial Optimization** | Language: **TypeScript (ES2022 Strict)**

## Overview

Solves the minimum-cost assignment problem with the Hungarian method, maintaining row and column dual potentials and augmenting alternating paths through shortest-slack column updates.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(R^2 * C) dual-potential augmenting path over rectangular cost matrices` |
| **Space Complexity** | `O(R * C)` |

## Mathematical & Safety Invariants

- The returned assignment is a partial permutation whose cost equals the sum of selected entries.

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
