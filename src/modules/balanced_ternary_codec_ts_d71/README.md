# Balanced Ternary Integer Encoder and Decoder (`balanced_ternary_codec_ts_d71`)

> Category: **Number Representation** | Language: **TypeScript (ES2022 Strict)**

## Overview

Encodes a signed integer into balanced ternary digits drawn from the alphabet T, 0, and 1 where T represents minus one, and decodes such strings back to exact integers using positional powers of three.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(log_3 |N|) digit extraction by repeated division with carry correction` |
| **Space Complexity** | `O(log_3 |N|) digit buffer` |

## Mathematical & Safety Invariants

- Decoding an encoded integer reproduces the original value exactly.
- Encoding zero produces the single digit zero.
- Encoded strings contain only the digits T, 0, and 1.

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
