# Strict SemVer 2.0.0 Parser and Precedence Comparator (`semver_cmp_ts_d1223`)

> Category: **Specification Parsers** | Language: **TypeScript (ES2022 Strict)**

## Overview

Parses major.minor.patch[-prerelease] strings and orders versions per SemVer 2.0.0 Section 11 numeric and lexical precedence rules.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(L) identifier-by-identifier SemVer comparison` |
| **Space Complexity** | `O(L)` |

## Mathematical & Safety Invariants

- Stable release ranks strictly higher than same-core prerelease.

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
