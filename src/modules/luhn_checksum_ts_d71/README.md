# Luhn Modulus-10 Checksum Validator and Check-Digit Generator (`luhn_checksum_ts_d71`)

> Category: **Checksums** | Language: **TypeScript (ES2022 Strict)**

## Overview

Validates decimal identification numbers and computes append check digits with the Luhn modulus-10 algorithm, doubling every second digit from the right and subtracting nine from products exceeding nine.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(D) single pass over D decimal digits from the right` |
| **Space Complexity** | `O(1) running digit accumulator` |

## Mathematical & Safety Invariants

- Appending the computed check digit yields a valid number.
- Mutating any single digit invalidates the checksum.
- Validation rejects non-digit input.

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
