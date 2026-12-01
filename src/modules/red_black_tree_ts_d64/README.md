# Left-Leaning Red-Black Ordered Set (`red_black_tree_ts_d64`)

> Category: **Balanced Search Trees** | Language: **TypeScript (ES2022 Strict)**

## Overview

Maintains an ordered set in a left-leaning red-black tree, restoring colour and lean invariants after every insertion so that all root-to-leaf paths carry equal black height.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log N) amortised insertion and membership with O(1) rotations per level` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- The tree satisfies binary-search ordering, no red node has a red child, and every root-to-leaf path has equal black height after every insertion.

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
