# IEEE 802.3 Table-Driven CRC-32 Checksum Engine (`crc32_ieee_ts_d73`)

> Category: **Error Detection** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes IEEE 802.3 CRC-32 checksums over byte arrays and text using a 256-entry reflected lookup table, supports seeded incremental continuation across chunks, and formats digests as zero-padded hexadecimal strings.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N) byte table lookups with 256-entry reflected polynomial table` |
| **Space Complexity** | `O(256) lookup table and O(1) state` |

## Mathematical & Safety Invariants

- The checksum of the ASCII string 123456789 equals the standard check value 0xCBF43926.
- Checksums match a bitwise reference implementation for random byte arrays.
- Seeded continuation over concatenated chunks equals the checksum of the whole message.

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
