---
name: gortex-components-modal
description: 'Work in the components/Modal area — 3 symbols across 1 files (77% cohesion)'
---

# components/Modal

3 symbols | 1 files | 77% cohesion

## When to Use

Use this skill when working on files in:

- `src/components/Modal/Modal.tsx`

## Key Files

| File                             | Symbols                      |
| -------------------------------- | ---------------------------- |
| `src/components/Modal/Modal.tsx` | closeModal, closeOnEscape, e |

## Entry Points

- `src/components/Modal/Modal.tsx::closeOnEscape`
- `src/components/Modal/Modal.tsx::closeModal`

## How to Explore

```
analyze(operation:"communities", id:"community-6")
explore(operation:"context", task:"understand components/Modal", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/Modal/Modal.tsx::closeOnEscape"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
