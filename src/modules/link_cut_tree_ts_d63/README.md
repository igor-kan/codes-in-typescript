# Link-Cut Tree Dynamic Forest Path Aggregate (`link_cut_tree_ts_d63`)

> Category: **Dynamic Trees** | Language: **TypeScript (ES2022 Strict)**

## Overview

Maintains a dynamic forest of node-valued trees with preferred-path splay auxiliaries, supporting connectivity, link, cut, point value assignment, and path-sum aggregation between joined vertices.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log N) amortised access, link, cut, and path-sum with splay auxiliaries` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- Path sums agree with chain prefix sums and connectivity matches a union-find model after cuts.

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
