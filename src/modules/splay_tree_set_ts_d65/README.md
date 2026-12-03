# Top-Down Splay Tree Ordered Set Engine (`splay_tree_set_ts_d65`)

> Category: **Balanced Search Trees** | Language: **TypeScript (ES2022 Strict)**

## Overview

Maintains a unique ordered integer set in a self-adjusting splay tree where every successful lookup, insert, or delete rotates the touched node to the root, exploiting temporal locality.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log N) amortised membership, insertion, and deletion via root splaying` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- In-order traversal is sorted and unique, and the size field matches the number of stored keys after every splay operation.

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
