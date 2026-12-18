# Damm Quasigroup Modulus-10 Error-Detecting Checksum (`damm_checksum_ts_d71`)

> Category: **Checksums** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes and verifies Damm check digits by folding decimal digits through a fixed 10x10 totally anti-symmetric quasigroup table, detecting every single-digit substitution and all adjacent transposition errors.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(D) table lookups over a fixed 10x10 totally anti-symmetric quasigroup` |
| **Space Complexity** | `O(1) running interim digit` |

## Mathematical & Safety Invariants

- Appending the computed check digit produces a valid checksum.
- Changing any single digit invalidates the checksum.
- An all-zero string is always valid with check digit zero.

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
