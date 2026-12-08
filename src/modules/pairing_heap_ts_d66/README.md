# Two-Pass Pairing Heap Meldable Minimum Queue Engine (`pairing_heap_ts_d66`)

> Category: **Priority Queues** | Language: **TypeScript (ES2022 Strict)**

## Overview

Stores elements in a multiway pairing heap whose meld links the larger root beneath the smaller, and whose extraction folds the root's child list with a left-to-right then right-to-left two-pass merge.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log N) amortised insertion, meld, and minimum extraction` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- Draining the heap yields the non-decreasing multiset of stored keys and melding two heaps preserves both input multisets as a union.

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
