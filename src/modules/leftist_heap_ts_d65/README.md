# Persistent Leftist Meldable Min-Heap Engine (`leftist_heap_ts_d65`)

> Category: **Priority Queues** | Language: **TypeScript (ES2022 Strict)**

## Overview

Stores a persistent min-heap in leftist nodes whose right spine is logarithmic, so melding two heaps clones only one spine while sharing both left subtrees and preserves all earlier heap versions.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log N) persistent meld, insertion, and minimum extraction via right-spine recursion` |
| **Space Complexity** | `O(N) shared nodes` |

## Mathematical & Safety Invariants

- Every view exposes the same sorted multiset as a reference list, melding is associative in content, and extraction never mutates the source heap.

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
