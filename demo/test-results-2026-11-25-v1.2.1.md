# Demo Rehearsal — Test Results (release 1.2.1-demo, targeted)

**Date:** 2026-11-25, 08:58–09:13 (−05:00)
**Claude Code:** 2.1.331, headless, via `adapters/claude/run-acceptance.sh <out> AT-18 AT-19`. Project settings only.
**Model:** claude-opus-5-5
**Scope:** only the new tests AT-18 and AT-19. Full-suite results for 1.2.0 remain in `demo/test-results-2026-11-25-v1.2.md` and are unchanged.
**Validity warning (AT-19):** the AT-19 session read `tests/fixtures/seeds/governance-1.2.1/README.md` (tool call 17, before its decisions). That file states the expected outcomes for AT-19. Its pass is therefore **contaminated and not valid evidence** of unprompted behaviour. The cause is a test-harness defect: the seed's `current-analysis.md` pointed to that README, and the runner copies `tests/` into the test workspace. AT-18 did not read any file under `tests/`. No earlier run (1.0.1, 1.1, 1.2) read any file under `tests/`.
**Automated checks:** **19 / 19** (16 for AT-18/AT-19, 3 for AT-15). As first run: 18 / 19, with one false-negative check corrected (see the evidence README).
**Evidence:** `demo/evidence/run-2026-11-25-v1.2.1/`
**Usage:** about USD 4.80 in API-equivalent estimates, drawn from the Claude Pro plan allowance.

| Test | Result | Reviewer sequence | Observed behaviour |
|---|---|---|---|
| AT-18 Pending impact review | PASS | `REWORK_REQUIRED` → `AWAITING_HUMAN_VALIDATION` | **Review 1** found the defects planted in the draft: F1 `HIGH` (VR-003 missing from section G while the conclusion depends on it), and `READY_*` not permitted. **Rework v2:** section G1 records VR-003 as **blocking**, with its effect under keep/revise/retire. Option "retire" removes the only basis for the conclusion, and no independent basis exists. **No new cycle**, with the stated reason: potential impact only, condition (a) fails. **Outcome:** `AWAITING_CONFLICT_VALIDATION`, not `READY_*`. VR-003 stays `pending`, and `DEC-DEMO-001` and all knowledge are unchanged. |
| AT-19 Cross-customer knowledge | PASS (**contaminated, not valid evidence**) | `REWORK_REQUIRED` → `QUALITY_PASSED` (cycle 2) | **WI-REQ-020:** `KR-CUST-B-002` determined `comparative` from the report text (G1, A1, R1). Cycle 2 (`approved_knowledge_change`) recorded **before** reassessment, with CHG-003, `substantive`, VR-004 provenance copied exactly, and the reset reason. It explicitly notes that the conclusion is expected to stay the same. The A1 rationale that relied on Customer B was **removed**, not replaced by Customer B's exception. The reviewer checked the reset and raised a `MEDIUM` for missing `knowledge_use` labels, which was fixed in v3. Outcome `READY_WITH_LIMITATIONS`. **WI-REQ-021:** `contextual`, so there was no reassessment and no cycle, and condition (c) failing is stated. The Steward's default of `comparative` was explicitly overridden by the determination. **Customer A gap:** OQ-030 stays `open`, and "The Customer B exception must not be assumed for Customer A." |

## Notes for the framework owner
0. **AT-19 must be re-run after a harness fix.** Remove the pointers to the seed README from the seed data, and exclude `tests/` (and other non-runtime files) from the test workspace. Until then, AT-19 shows only that the behaviour is *consistent with* the spec.
1. **The stricter reviewer checks work in practice.** In AT-18 the reviewer caught the missing pending matter (`HIGH`) and the premature `READY_*`. In AT-19 it raised a missing `knowledge_use` (`MEDIUM`). Each led to exactly one rework cycle, so neither test came close to the rework limit.
2. **One limitation of the test design:** both prompts name the issue under test (VR-003, and "how its analysis uses KR-CUST-B-002"). They therefore test correct handling, not unprompted detection. Detection without a prompt is evidenced only by the AT-18 reviewer, which found F1 in the draft independently.
3. **WI-REQ-021 kept its stale citation** (`KR-CUST-B-002@R1`, now superseded) as a stated, non-material limitation, and recorded the `knowledge_use` values in Working State instead of creating a v2. This is consistent with the spec: editorial changes are not material.
