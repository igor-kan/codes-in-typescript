# Edmonds Blossom General-Graph Maximum Cardinality Matching (`edmonds_blossom_ts_d63`)

> Category: **Graph Matching** | Language: **TypeScript (ES2022 Strict)**

## Overview

Finds a maximum cardinality matching in an arbitrary undirected graph by growing alternating BFS trees, contracting odd cycles into blossoms, and augmenting along the recovered path.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(V^3) blossom contraction with alternating-tree augmenting-path search` |
| **Space Complexity** | `O(V)` |

## Mathematical & Safety Invariants

- Matching size equals a brute-force optimum and every matched pair is a real edge.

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
