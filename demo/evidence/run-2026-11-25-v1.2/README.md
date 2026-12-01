# Evidence — release 1.2.0-demo

The suite ran in three parts because the Claude plan's 5-hour usage limit stopped run 5 during AT-16.

| Part | Tests | Start state | Notes |
|---|---|---|---|
| 1 (run 5) | AT-01..AT-07, AT-10 (+AT-13 assertions) | package baseline | Valid. Its later tests hit the usage limit and are excluded here (they never executed). |
| 2 (run 6) | AT-17 | run 5 snapshot after AT-10 | Seeded with `SEED_STATE`. |
| 3 (run 7) | AT-16, AT-08, AT-09, AT-11, AT-12, AT-14a/b | run 5 snapshot after AT-10 | Seeded with `SEED_STATE`. Same order as a full run. |

`checks/` has the automated assertions per part. `part1` lists only the tests that executed, plus AT-13. `final-state/` is the workspace after part 3. All local paths are redacted.
