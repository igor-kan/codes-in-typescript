# Persistent Segment Tree Immutable Range-Sum Versions (`persistent_segment_tree_ts_d64`)

> Category: **Persistent Data Structures** | Language: **TypeScript (ES2022 Strict)**

## Overview

Stores a family of immutable prefix-versioned segment trees in which each point update clones only the root-to-leaf path, keeping every earlier array snapshot queryable in logarithmic time.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log N) point update and range query with O(log N) cloned nodes per version` |
| **Space Complexity** | `O((N + U) log N)` |

## Mathematical & Safety Invariants

- Every historical version reproduces the array state at creation and each reported range sum equals a direct scan of that snapshot.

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
