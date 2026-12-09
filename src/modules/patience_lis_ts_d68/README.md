# Patience Sorting Longest Increasing Subsequence in TypeScript (`patience_lis_ts_d68`)

> Category: **Dynamic Programming** | Language: **TypeScript (ES2022 Strict)**

## Overview

Builds the patience-sorting pile tops for a longest strictly increasing subsequence, replacing the first tail not smaller than each value with a hand-written lower-bound search so the tail array stays strictly increasing.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N log N) binary-searched pile placement` |
| **Space Complexity** | `O(N) minimal tail array` |

## Mathematical & Safety Invariants

- The tail array is strictly increasing at every final state.
- The reported length equals an independent quadratic dynamic program.
- Duplicates never extend the subsequence.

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
