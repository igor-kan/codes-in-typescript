# Reflected Binary Gray Code Generator (`gray_code_reflect_ts_d70`)

> Category: **Bit Manipulation** | Language: **TypeScript (ES2022 Strict)**

## Overview

Enumerates the reflected binary Gray code for a fixed width by XOR-folding each consecutive integer with its own right shift, producing a sequence whose neighbours differ in exactly one bit.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(2^B) enumeration of every B-bit codeword` |
| **Space Complexity** | `O(2^B) output buffer` |

## Mathematical & Safety Invariants

- The codeword count equals two raised to the bit width.
- Consecutive codewords differ in exactly one bit.
- Each codeword appears exactly once.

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
