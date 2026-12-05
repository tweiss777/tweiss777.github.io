---
name: gortex-3-dirs-app
description: 'Work in the . +3 dirs · App area — 8 symbols across 4 files (82% cohesion)'
---

# . +3 dirs · App

8 symbols | 4 files | 82% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/App.tsx`
- `src/components/Navbar/components/NavBarItem.tsx`
- `src/components/TransitionWrapper.tsx`

## Key Files

| File                                              | Symbols                        |
| ------------------------------------------------- | ------------------------------ |
| ``                                                | find                           |
| `src/App.tsx`                                     | pathname, outlet, App, nodeRef |
| `src/components/Navbar/components/NavBarItem.tsx` | NavBarItem                     |
| `src/components/TransitionWrapper.tsx`            | location, TransitionWrapper    |

## Entry Points

- `src/App.tsx::App`
- `src/components/TransitionWrapper.tsx::TransitionWrapper`

## Connected Communities

- **Projects/Components +4 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-9")
explore(operation:"context", task:"understand . +3 dirs · App", format:"gcx")
relations(operation:"usages", target:{symbol:"src/App.tsx::App"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
