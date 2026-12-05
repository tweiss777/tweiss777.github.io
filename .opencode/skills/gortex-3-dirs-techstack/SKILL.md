---
name: gortex-3-dirs-techstack
description: 'Work in the . +3 dirs · TechStack area — 23 symbols across 4 files (94% cohesion)'
---

# . +3 dirs · TechStack

23 symbols | 4 files | 94% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/Contexts/DimensionProvider.tsx`
- `src/components/About/components/TechStack.tsx`
- `src/components/Modal/Modal.tsx`

## Key Files

| File                                            | Symbols                                                         |
| ----------------------------------------------- | --------------------------------------------------------------- |
| ``                                              | removeEventListener, addEventListener                           |
| `src/Contexts/DimensionProvider.tsx`            | handleResize, setDimensions, dimensions, DimensionProvider      |
| `src/components/About/components/TechStack.tsx` | handleMouseMove, setPosition, dragRef, isDragging, animate, ... |
| `src/components/Modal/Modal.tsx`                | Modal, setState, state                                          |

## Entry Points

- `src/components/About/components/TechStack.tsx::TechStack`
- `src/components/Modal/Modal.tsx::Modal`
- `src/Contexts/DimensionProvider.tsx::handleResize`
- `src/Contexts/DimensionProvider.tsx::DimensionProvider`

## How to Explore

```
analyze(operation:"communities", id:"community-3")
explore(operation:"context", task:"understand . +3 dirs · TechStack", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/About/components/TechStack.tsx::TechStack"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
