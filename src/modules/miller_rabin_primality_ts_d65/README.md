# Deterministic 64-Bit Miller-Rabin Primality Engine (`miller_rabin_primality_ts_d65`)

> Category: **Number Theory** | Language: **TypeScript (ES2022 Strict)**

## Overview

Tests primality for non-negative 64-bit integers with the deterministic seven-witness Miller-Rabin base set, decomposing N-1 into a power of two and an odd part before repeated modular squaring.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(K log^3 N) modular exponentiation with seven fixed 64-bit witnesses` |
| **Space Complexity** | `O(1)` |

## Mathematical & Safety Invariants

- The decision agrees with trial division for every small integer and with known 64-bit prime and composite references.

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
