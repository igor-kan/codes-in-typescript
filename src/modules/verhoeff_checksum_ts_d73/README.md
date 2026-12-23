# Verhoeff Dihedral D5 Decimal Error-Detecting Checksum (`verhoeff_checksum_ts_d73`)

> Category: **Error Detection** | Language: **TypeScript (ES2022 Strict)**

## Overview

Implements the Verhoeff check digit over the dihedral group D5 using multiplication and permutation tables so that the appended check digit detects all single-digit errors and all adjacent transpositions.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(L) table lookups across the decimal digit string` |
| **Space Complexity** | `O(1) fixed group and permutation tables` |

## Mathematical & Safety Invariants

- Appending the computed check digit always yields a number that passes validation.
- Altering any single digit of a valid number invalidates the checksum.
- Swapping any two adjacent distinct digits invalidates the checksum.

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
