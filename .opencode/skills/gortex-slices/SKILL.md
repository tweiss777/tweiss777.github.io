---
name: gortex-slices
description: 'Work in the slices area — 5 symbols across 1 files (100% cohesion)'
---

# slices

5 symbols | 1 files | 100% cohesion

## When to Use

Use this skill when working on files in:

- `src/slices/dimension.slice.ts`

## Key Files

| File                            | Symbols                                                                    |
| ------------------------------- | -------------------------------------------------------------------------- |
| `src/slices/dimension.slice.ts` | state, state, Dimension, dimensionSlice.setWidth, dimensionSlice.setHeight |

## How to Explore

```
analyze(operation:"communities", id:"community-12")
explore(operation:"context", task:"understand slices", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
