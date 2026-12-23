# RFC 4648 Unpadded Base64url Byte Codec (`base64url_codec_ts_d73`)

> Category: **Binary Encoding** | Language: **TypeScript (ES2022 Strict)**

## Overview

Encodes arbitrary byte arrays into unpadded URL-safe base64 using the RFC 4648 alphabet and decodes it strictly, rejecting invalid lengths, foreign characters, padding, and non-canonical trailing bits.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N) linear-time encoding and decoding over byte payloads` |
| **Space Complexity** | `O(N) output string or byte array` |

## Mathematical & Safety Invariants

- Decoding an encoded byte array recovers the exact original bytes.
- Encoded text contains only the base64url alphabet with length ceil(4N/3).
- Malformed lengths, foreign characters, and non-canonical trailing bits are rejected.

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
