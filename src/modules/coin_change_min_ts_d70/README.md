# Minimum Coin Change Dynamic Program (`coin_change_min_ts_d70`)

> Category: **Dynamic Programming** | Language: **TypeScript (ES2022 Strict)**

## Overview

Fills a bottom-up table of optimal coin counts for every amount up to the target, extending each attainable amount by one coin of every denomination and reporting minus one when the target is unreachable.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(A * C) tabulation over A amounts and C denominations` |
| **Space Complexity** | `O(A) rolling best-count table` |

## Mathematical & Safety Invariants

- A reachable amount reports a nonnegative coin count.
- An unreachable amount reports minus one.
- The reported count never exceeds the target when a unit coin exists.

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
