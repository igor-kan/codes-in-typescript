# Dancing-Links Algorithm X Exact Cover Solver (`dancing_links_ts_d63`)

> Category: **Constraint Solving** | Language: **TypeScript (ES2022 Strict)**

## Overview

Solves exact-cover instances with Knuth's Algorithm X on a toroidal dancing-links matrix, selecting the sparsest column at each step and splicing covered rows out and back in constant time.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(exponential search) with O(1) cover/uncover link splicing per node` |
| **Space Complexity** | `O(R * C)` |

## Mathematical & Safety Invariants

- Any returned selection covers every column exactly once; constructed partitions are always found.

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
