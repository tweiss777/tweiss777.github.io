---
name: gortex-projects-components-4-dirs
description: 'Work in the Projects/Components +4 dirs area — 10 symbols across 8 files (75% cohesion)'
---

# Projects/Components +4 dirs

10 symbols | 8 files | 75% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/components/Blog/Blog.tsx`
- `src/components/Blog/Components/BlogCardGroup.tsx`
- `src/components/Blog/Components/BlogHeader.tsx`
- `src/components/Projects/Components/ProjectCard.tsx`
- `src/components/Projects/Components/ProjectCardGroup.tsx`
- `src/components/Projects/Components/ProjectsHeader.tsx`
- `src/components/Projects/Projects.tsx`

## Key Files

| File                                                      | Symbols                      |
| --------------------------------------------------------- | ---------------------------- |
| ``                                                        | map                          |
| `src/components/Blog/Blog.tsx`                            | Blog                         |
| `src/components/Blog/Components/BlogCardGroup.tsx`        | BlogCardGroup                |
| `src/components/Blog/Components/BlogHeader.tsx`           | BlogHeader                   |
| `src/components/Projects/Components/ProjectCard.tsx`      | ProjectCard, hover, setHover |
| `src/components/Projects/Components/ProjectCardGroup.tsx` | ProjectCardGroup             |
| `src/components/Projects/Components/ProjectsHeader.tsx`   | ProjectsHeader               |
| `src/components/Projects/Projects.tsx`                    | Projects                     |

## Entry Points

- `src/components/Projects/Components/ProjectCard.tsx::ProjectCard`
- `src/components/Blog/Blog.tsx::Blog`
- `src/components/Projects/Projects.tsx::Projects`

## Connected Communities

- **. +3 dirs · padStart** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-8")
explore(operation:"context", task:"understand Projects/Components +4 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/Projects/Components/ProjectCard.tsx::ProjectCard"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
