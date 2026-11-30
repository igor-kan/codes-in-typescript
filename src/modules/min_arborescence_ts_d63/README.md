# Chu-Liu Edmonds Minimum Directed Arborescence Solver (`min_arborescence_ts_d63`)

> Category: **Directed Spanning Trees** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes a minimum-cost directed spanning arborescence rooted at a prescribed vertex by selecting the cheapest incoming arc per node, contracting every detected directed cycle, and reweighting residual arcs until acyclic.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(V * E) greedy incoming-edge selection with cycle contraction rounds` |
| **Space Complexity** | `O(V + E)` |

## Mathematical & Safety Invariants

- Reported cost equals a brute-force optimal branching cost and is infinite when unreachable.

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
