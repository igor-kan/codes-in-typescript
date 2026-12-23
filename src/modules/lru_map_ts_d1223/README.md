# O(1) Insertion-Ordered Map LRU Eviction Cache (`lru_map_ts_d1223`)

> Category: **Caching & Eviction** | Language: **TypeScript (ES2022 Strict)**

## Overview

Implements a generic typed LRU cache leveraging JavaScript Map insertion order guarantees without auxiliary doubly-linked nodes.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(1) get, set, and oldest-key eviction` |
| **Space Complexity** | `O(C)` |

## Mathematical & Safety Invariants

- Resident entry count never exceeds capacity and recently read keys stay resident.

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
