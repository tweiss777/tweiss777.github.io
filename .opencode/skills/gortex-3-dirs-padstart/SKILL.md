---
name: gortex-3-dirs-padstart
description: 'Work in the . +3 dirs · padStart area — 10 symbols across 4 files (75% cohesion)'
---

# . +3 dirs · padStart

10 symbols | 4 files | 75% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/components/Blog/Components/BlogCard.tsx`
- `src/components/Experience/Components/WorkCard.tsx`
- `src/components/Services/Components/ServiceCard.tsx`

## Key Files

| File                                                 | Symbols                                           |
| ---------------------------------------------------- | ------------------------------------------------- |
| ``                                                   | padStart                                          |
| `src/components/Blog/Components/BlogCard.tsx`        | setHover, BlogCard, hover                         |
| `src/components/Experience/Components/WorkCard.tsx`  | work, WorkCard, isVisible, ref, onClickExperience |
| `src/components/Services/Components/ServiceCard.tsx` | ServiceCard                                       |

## Entry Points

- `src/components/Blog/Components/BlogCard.tsx::BlogCard`
- `src/components/Experience/Components/WorkCard.tsx::WorkCard`
- `src/components/Services/Components/ServiceCard.tsx::ServiceCard`
- `src/components/Experience/Components/WorkCard.tsx::onClickExperience`

## Connected Communities

- **data +6 dirs** (1 cross-edges)
- **Projects/Components +4 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-4")
explore(operation:"context", task:"understand . +3 dirs · padStart", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/Blog/Components/BlogCard.tsx::BlogCard"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
