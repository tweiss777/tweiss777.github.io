---
name: gortex-data-6-dirs
description: 'Work in the data +6 dirs area — 21 symbols across 9 files (92% cohesion)'
---

# data +6 dirs

21 symbols | 9 files | 92% cohesion

## When to Use

Use this skill when working on files in:

- `external-call::dep:../../data/skills`
- `external-call::dep:../../data/techStack`
- `src/components/About/About.tsx`
- `src/components/About/components/Info.tsx`
- `src/components/About/components/TechStackCard.tsx`
- `src/components/ProgressBar/ProgressBar.tsx`
- `src/components/ProgressBarGroup/ProgressBarGroup.tsx`
- `src/components/Services/Components/ServicesGroup.tsx`
- `src/hooks/useScrollTrigger.ts`

## Key Files

| File                                                   | Symbols                                                  |
| ------------------------------------------------------ | -------------------------------------------------------- |
| `external-call::dep:../../data/skills`                 | ../../data/skills                                        |
| `external-call::dep:../../data/techStack`              | ../../data/techStack                                     |
| `src/components/About/About.tsx`                       | About, techRef, skillsRef, servicesRef, techVisible, ... |
| `src/components/About/components/Info.tsx`             | Info                                                     |
| `src/components/About/components/TechStackCard.tsx`    | TechStackCard                                            |
| `src/components/ProgressBar/ProgressBar.tsx`           | ProgressBar                                              |
| `src/components/ProgressBarGroup/ProgressBarGroup.tsx` | ProgressBarGroup                                         |
| `src/components/Services/Components/ServicesGroup.tsx` | ServicesGroup                                            |
| `src/hooks/useScrollTrigger.ts`                        | useScrollTrigger, ref, cb, isVisible, setIsVisible       |

## Entry Points

- `src/components/About/About.tsx::About`
- `src/hooks/useScrollTrigger.ts::useScrollTrigger`

## Connected Communities

- **Projects/Components +4 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-11")
explore(operation:"context", task:"understand data +6 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/About/About.tsx::About"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
