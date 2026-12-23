# Canonical Roman Numeral Encoder and Strict Decoder (`roman_numeral_codec_ts_d73`)

> Category: **Text Codecs** | Language: **TypeScript (ES2022 Strict)**

## Overview

Converts integers in 1..3999 to canonical Roman numerals with subtractive pairs and decodes numerals strictly by greedy symbol matching with canonical round-trip verification.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(1) fixed-table greedy encoding and O(L) canonical decoding` |
| **Space Complexity** | `O(1) symbol table plus output text` |

## Mathematical & Safety Invariants

- Encoding then decoding any integer in 1..3999 recovers the original integer.
- Decoding then re-encoding any accepted numeral reproduces the same canonical text.
- Out-of-range integers and non-canonical numerals are rejected.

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
