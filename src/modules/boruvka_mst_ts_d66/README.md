# Boruvka Parallel Round Minimum Spanning Forest Engine (`boruvka_mst_ts_d66`)

> Category: **Minimum Spanning Trees** | Language: **TypeScript (ES2022 Strict)**

## Overview

Grows a minimum spanning forest by repeatedly letting every current component select its cheapest outgoing edge in parallel rounds, contracting all selected edges before the next round.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(E log V) cheapest-edge rounds with near-constant disjoint-set merging` |
| **Space Complexity** | `O(V + E)` |

## Mathematical & Safety Invariants

- The accumulated weight equals the Kruskal minimum spanning forest weight, the selected edge count is V minus the component count, and no selected edge closes a cycle.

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
