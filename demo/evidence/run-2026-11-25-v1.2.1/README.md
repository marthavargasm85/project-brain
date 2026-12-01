# Evidence — release 1.2.1-demo (targeted run: AT-18, AT-19)

The full suite was not re-run, because 1.2.1 clarifies rules and does not change the workflow (see `CHANGELOG.md`). The 1.2.0 evidence in `../run-2026-11-25-v1.2/` is unchanged and remains the full-suite evidence.

| Test | Start state | Session | Duration | Usage (API-equivalent) |
|---|---|---|---|---|
| AT-18 | `tests/fixtures/seeds/governance-1.2.1` | fresh | 5.5 min | USD 1.86 |
| AT-19 | `tests/fixtures/seeds/governance-1.2.1` (re-seeded; nothing carried over from AT-18) | fresh | 9.2 min | USD 2.93 |

Contents:
- `checks/check-results-as-run.md`: checks as first evaluated, 18 passed and 1 failed.
- `checks/check-results.md`: the same saved outputs re-evaluated after one check was corrected, 19 passed. No model run was repeated. See the note below.
- `summaries/`: subagent and skill calls, reviewer outputs, and the final answer for each test.
- `final-state/<test>/working-state/`: working state after each test. Knowledge files were byte-identical to the seed in both tests (automated check), so they are not copied.
- `runner-output.txt`: the runner log.

**Corrected check.** The AT-18 check "no new review cycle for WI-REQ-022" originally failed any work-item section that contained the text `approved_knowledge_change`. The run's section opens no new cycle, records "No new review cycle opened", and then explains when a *future* cycle would qualify, naming `approved_knowledge_change`. The check now matches only a recorded cycle (a `cycle_trigger: approved_knowledge_change` field or a "Cycle 2+" entry). Re-validated against the untouched seed: the positive WI-REQ-020 cycle check still fails there, and the negative checks pass. This was a false negative in the test, not a behaviour defect.

**Validity warning (AT-19):** the session read `tests/fixtures/seeds/governance-1.2.1/README.md`, which states the expected outcomes (see `summaries/AT-19.summary.md`, Read calls). The AT-19 pass is contaminated and is not valid evidence. AT-18 did not read anything under `tests/`. See `demo/test-results-2026-11-25-v1.2.1.md`.

Local paths are redacted. All data is synthetic.
