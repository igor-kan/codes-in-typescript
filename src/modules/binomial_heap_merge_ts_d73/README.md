# Meldable Binomial Heap with Minimum Extraction (`binomial_heap_merge_ts_d73`)

> Category: **Priority Queues** | Language: **TypeScript (ES2022 Strict)**

## Overview

Maintains a binomial heap as a degree-indexed forest of heap-ordered binomial trees, supporting logarithmic insertion, destructive meld of two heaps, minimum peeking, and repeated minimum extraction.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log N) amortized insert, meld, and extract-min over binomial trees` |
| **Space Complexity** | `O(N) node links across the forest` |

## Mathematical & Safety Invariants

- Repeated extract-min returns the stored keys in non-decreasing order.
- Melding two heaps preserves the multiset union of their keys.
- Heap size equals the number of elements inserted minus the number extracted.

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
