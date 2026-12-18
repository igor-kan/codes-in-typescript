# Case-Insensitive Base-36 Integer Codec (`base36_codec_ts_d71`)

> Category: **Number Representation** | Language: **TypeScript (ES2022 Strict)**

## Overview

Encodes signed safe integers into compact base-36 strings mixing decimal digits and Latin letters, and decodes both lower and upper case representations while guarding against overflow and invalid symbols.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log_36 |N|) radix conversion via repeated modulo and division` |
| **Space Complexity** | `O(log_36 |N|) output string` |

## Mathematical & Safety Invariants

- Decoding an encoding recovers the original signed integer.
- Upper and lower case encodings decode to the same value.
- Invalid characters and empty strings are rejected.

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
