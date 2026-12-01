# LZ78 Dictionary Compression Codec (`lz78_codec_ts_d64`)

> Category: **Data Compression** | Language: **TypeScript (ES2022 Strict)**

## Overview

Encodes text with the LZ78 greedy phrase parser, emitting dictionary-index and next-character token pairs, and reconstructs the original stream from the growing phrase dictionary.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N) dictionary lookups with incremental phrase construction` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- Decoding an encoded stream reproduces the original text exactly and token indices always refer to earlier phrases.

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
