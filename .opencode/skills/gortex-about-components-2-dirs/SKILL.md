---
name: gortex-about-components-2-dirs
description: 'Work in the About/components +2 dirs area — 10 symbols across 4 files (97% cohesion)'
---

# About/components +2 dirs

10 symbols | 4 files | 97% cohesion

## When to Use

Use this skill when working on files in:

- `src/components/About/components/LinkCard.tsx`
- `src/components/About/components/Links.tsx`
- `src/components/Navbar/Navbar.tsx`
- `src/hooks/useDimensions.ts`

## Key Files

| File                                           | Symbols                                            |
| ---------------------------------------------- | -------------------------------------------------- |
| `src/components/About/components/LinkCard.tsx` | LinkCard                                           |
| `src/components/About/components/Links.tsx`    | Links                                              |
| `src/components/Navbar/Navbar.tsx`             | isMobile, navbarRef, width, Navbar, collapsed, ... |
| `src/hooks/useDimensions.ts`                   | useDimensions                                      |

## Entry Points

- `src/components/Navbar/Navbar.tsx::Navbar`
- `src/components/Navbar/Navbar.tsx::handleMenuCollapse`
- `src/hooks/useDimensions.ts::useDimensions`

## How to Explore

```
analyze(operation:"communities", id:"community-7")
explore(operation:"context", task:"understand About/components +2 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/Navbar/Navbar.tsx::Navbar"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
