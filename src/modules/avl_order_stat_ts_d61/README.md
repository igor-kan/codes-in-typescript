# Augmented AVL Multiset with Rank and Select Order Statistics (`avl_order_stat_ts_d61`)

> Category: **Search Structures** | Language: **TypeScript (ES2022 Strict)**

## Overview

Maintains subtree element counts inside height-balanced AVL nodes so duplicate-aware rank and zero-indexed select run in logarithmic time.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log N) balanced insert, rank, and k-th smallest selection` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- In-order traversal is sorted and rank(x) equals the number of keys strictly smaller than x.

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
