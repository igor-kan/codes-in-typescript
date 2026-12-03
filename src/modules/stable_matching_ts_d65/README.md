# Gale-Shapley Stable Marriage Matching Engine (`stable_matching_ts_d65`)

> Category: **Matching Algorithms** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes the proposer-optimal stable perfect matching for two equal-sized preference lists by repeatedly offering each free proposer to the next recipient and letting recipients retain their preferred suitor.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N^2) proposal rounds with O(1) preference ranking lookups` |
| **Space Complexity** | `O(N^2)` |

## Mathematical & Safety Invariants

- Every participant is matched exactly once, the matching is a bijection, and no blocking pair exists between any two participants.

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
