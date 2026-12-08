# Egg Dropping Minimax Trials Dynamic Program Engine (`egg_dropping_ts_d67`)

> Category: **Dynamic Programming** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes the minimum worst-case number of trials needed to determine the critical floor with a fixed egg budget, taking the best split between a broken and an intact branch at every state.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(E * F^2) minimax interval recurrence with O(E * F) table` |
| **Space Complexity** | `O(E * F)` |

## Mathematical & Safety Invariants

- The dynamic program matches the binomial-coverage identity, is non-decreasing in floors, and is non-increasing in the egg budget.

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
