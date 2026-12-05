---
name: gortex-experience-components-3-dirs
description: 'Work in the Experience/Components +3 dirs area — 11 symbols across 5 files (93% cohesion)'
---

# Experience/Components +3 dirs

11 symbols | 5 files | 93% cohesion

## When to Use

Use this skill when working on files in:

- `external-call::dep:../../data/workExperience`
- `src/components/DetailedWorkExperience/DetailedWorkExperience.tsx`
- `src/components/Experience/Components/ExperienceHeader.tsx`
- `src/components/Experience/Components/WorkCardGroup.tsx`
- `src/components/Experience/Experience.tsx`

## Key Files

| File                                                               | Symbols                                                      |
| ------------------------------------------------------------------ | ------------------------------------------------------------ |
| `external-call::dep:../../data/workExperience`                     | ../../data/workExperience                                    |
| `src/components/DetailedWorkExperience/DetailedWorkExperience.tsx` | props, IProps, DetailedWorkExperience                        |
| `src/components/Experience/Components/ExperienceHeader.tsx`        | ExperienceHeader                                             |
| `src/components/Experience/Components/WorkCardGroup.tsx`           | WorkCardGroup                                                |
| `src/components/Experience/Experience.tsx`                         | work, handleOnClick, Experience, setCurrentWork, currentWork |

## Entry Points

- `src/components/Experience/Experience.tsx::Experience`
- `src/components/Experience/Experience.tsx::handleOnClick`

## How to Explore

```
analyze(operation:"communities", id:"community-5")
explore(operation:"context", task:"understand Experience/Components +3 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/Experience/Experience.tsx::Experience"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
