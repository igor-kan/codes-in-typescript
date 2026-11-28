# Mo's Algorithm Offline Range Distinct-Count Query Engine (`mo_range_distinct_ts_d61`)

> Category: **Range Queries** | Language: **TypeScript (ES2022 Strict)**

## Overview

Answers many static range distinct-value queries offline by ordering them in alternating Hilbert-free square-root blocks and maintaining a frequency table while two pointers slide across the array.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O((N + Q) sqrt(N)) block-sorted add/remove pointer movement` |
| **Space Complexity** | `O(N + Q)` |

## Mathematical & Safety Invariants

- Every answered range equals the distinct count obtained by direct set enumeration over the same range.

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
