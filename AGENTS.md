<!-- gortex:communities:start -->

## Community Skills

| Area                         | Description | Explore                                               |
| ---------------------------- | ----------- | ----------------------------------------------------- |
| 3 Dirs Techstack             | 23 symbols  | `analyze(operation:"communities", id:"community-3")`  |
| Data 6 Dirs                  | 21 symbols  | `analyze(operation:"communities", id:"community-11")` |
| Experience Components 3 Dirs | 11 symbols  | `analyze(operation:"communities", id:"community-5")`  |
| Projects Components 4 Dirs   | 10 symbols  | `analyze(operation:"communities", id:"community-8")`  |
| 3 Dirs Padstart              | 10 symbols  | `analyze(operation:"communities", id:"community-4")`  |
| About Components 2 Dirs      | 10 symbols  | `analyze(operation:"communities", id:"community-7")`  |
| 3 Dirs App                   | 8 symbols   | `analyze(operation:"communities", id:"community-9")`  |
| Slices                       | 5 symbols   | `analyze(operation:"communities", id:"community-12")` |
| Components Modal             | 3 symbols   | `analyze(operation:"communities", id:"community-6")`  |

<!-- gortex:communities:end -->

# Agent Loop

For every change made, run the following commands to ensure the code conforms to formatting and linting practices and to ensure the project build

```bash
    yarn build # builds project
    yarn lint # Linting

```

Rules:

- Run the loop yourself from the repo root after every code change, before you finish. Do not hand it back to the user.
- Run the commands in the order above. If one fails, stop, fix the cause, and start again from `yarn build`.
- `yarn format` rewrites files. If it changes anything, run `npm run lint` and `npm run build` again. The loop is done only when all three succeed and format leaves no further diff.
- Fix the underlying issue. Do not add `biome-ignore` comments, skip the build, or weaken types to force a green loop.
- If you cannot get the loop green, say which command failed and paste the error. Do not claim the change is done.
- If an integration breaks an existing test, understand the breaking change and fix the integration. Do not modify the test unless that is necessary.
