# Standard 5-Field Cron Expression Matcher (Wildcard, Range, Step, List) (`cron_match_ts_d1223`)

> Category: **Scheduling & Time** | Language: **TypeScript (ES2022 Strict)**

## Overview

Compiles minute, hour, day-of-month, month, and day-of-week cron specs with *, ranges, comma lists, and /step expressions.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(F) bounded field bitmask compilation and timestamp check` |
| **Space Complexity** | `O(1)` |

## Mathematical & Safety Invariants

- Matches exact integer tuples against compiled field domain sets.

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
