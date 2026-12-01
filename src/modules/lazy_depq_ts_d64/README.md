# Lazy-Deletion Double-Ended Priority Queue (`lazy_depq_ts_d64`)

> Category: **Priority Queues** | Language: **TypeScript (ES2022 Strict)**

## Overview

Maintains a multiset in paired min-heap and max-heap views with stable insertion ids so that stale entries are discarded lazily, giving constant-time access and logarithmic amortised extraction at either end.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log N) amortised insert and both endpoint extractions via mirrored heaps` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- Endpoint reads and extractions always agree with a sorted reference multiset, including duplicates.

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
