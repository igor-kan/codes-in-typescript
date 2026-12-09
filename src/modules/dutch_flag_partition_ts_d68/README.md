# Dijkstra Three-Way Dutch National Flag Partition in TypeScript (`dutch_flag_partition_ts_d68`)

> Category: **Array Partitioning** | Language: **TypeScript (ES2022 Strict)**

## Overview

Partitions an array in place into below, equal, and above bands around a pivot with the classic low/mid/high three-pointer loop and returns the half-open equal-band bounds.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N) single-pass three-pointer partition` |
| **Space Complexity** | `O(1) auxiliary storage` |

## Mathematical & Safety Invariants

- Values before the low bound are strictly below the pivot.
- Values inside the equal band match the pivot and later values exceed it.
- The multiset of values is preserved.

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
