# Crit-Bit Compressed Radix Tree for String Sets (`critbit_tree_ts_d72`)

> Category: **String Data Structures** | Language: **TypeScript (ES2022 Strict)**

## Overview

Stores unique byte strings in a compressed binary radix tree whose internal nodes branch on the single differing bit between two keys, supporting exact membership and size queries.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(L) bitwise descent and insertion for L-byte keys` |
| **Space Complexity** | `O(N) nodes for N stored keys` |

## Mathematical & Safety Invariants

- Insert reports true exactly for keys not already present.
- Membership queries agree with a reference set after any insertion sequence.
- The stored key count equals the number of successful distinct insertions.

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
