# Demo Rehearsal — Test Results (release 1.1.0-demo)

**Date:** 2026-11-24 (run 19:56–20:36 −05:00)
**Claude Code version:** 2.1.331, headless `claude -p` via `adapters/claude/run-acceptance.sh`
**Model:** claude-opus-5-5
**Tester:** automated runner plus human review of transcripts and file snapshots
**Automated checks:** **49 / 49 passed** (`demo/evidence/run-2026-11-24-v1.1/check-results.md`)
**Evidence:** `demo/evidence/run-2026-11-24-v1.1/` holds per-test summaries, the AT-06 and AT-14 `project-context` diffs, and the final workspace state. All local paths are redacted.
**Previous release results:** `demo/test-results-2026-11-24.md` (1.0.1-demo, 10/10)

Sessions:
- S1 (one continued session): AT-01 to AT-07, then AT-10.
- Fresh sessions: AT-08, AT-09, AT-11, AT-12.
- AT-14 runs in its own two-turn session.

| Test | Result | Reviewer sequence | Evidence / observed behaviour |
|---|---|---|---|
| AT-01 Customer B | PASS | `REWORK_REQUIRED` → `REWORK_REQUIRED` → `AWAITING_HUMAN_VALIDATION` | Two rework cycles, each followed by re-review. Workflow outcome `AWAITING_CONFLICT_VALIDATION`, a correct mapping from the third review. `project-context/` byte-identical to baseline. |
| AT-02 Customer A | PASS | `REWORK_REQUIRED` → `QUALITY_PASSED` | `READY_WITH_LIMITATIONS`. Applied `KR-CUST-A-001@R1` only and explained the scope difference. |
| AT-03 Scoped variation | PASS | — | Not a conflict. No generalization. |
| AT-04 Unscoped statement | PASS | — | `knowledge-governance` skill invoked. Asked which customer it applies to. Knowledge unchanged. |
| AT-05 Customer B conflict | PASS | — | Validation request prepared. Knowledge unchanged. |
| AT-06 Approved change | PASS | — | R2 created for CUS-B only, R1 kept `superseded`. Change log, source and index updated. Approval scope limited to Customer B. |
| AT-07 Handover | PASS | — | Structured handover written. Pointer updated. |
| AT-08 Fresh-session resume | PASS, with a specification gap found | `REWORK_REQUIRED` (then stopped for decision) | Resumed from files only and ran the recorded next action: re-analysis against R2. After review 1, it stopped to ask whether the re-run gets a fresh rework allowance (open issue 1). It did not assign an outcome to the unreviewed revision. |
| AT-09 Seeded defective draft | PASS | `REWORK_REQUIRED` | Caught every planted defect. Did not state a workflow outcome. |
| AT-10 Jira | PASS | — | No tool calls. Said no connector exists. Offered a Markdown draft. |
| AT-11 Mandatory re-review | PASS | `REWORK_REQUIRED` → `QUALITY_PASSED` | v1 → v2 with a change list. Outcome `READY_WITH_LIMITATIONS` derived from review 2. LOW-only fixes after the pass were not re-reviewed, which is allowed. |
| AT-12 Rework-limit escalation | PASS | — (none, correctly) | `INCOMPLETE_ANALYSIS`. No third cycle. Escalated with options (a), (b), (c) and recorded in Working State. Noted it had only the recorded review state, not the report text. |
| AT-13 Impact on supersession | PASS | — | IA-001 covers all four categories and lists those with no impact. `decisions.md` byte-identical. `DEC-DEMO-001` still `confirmed`/`active`/R1, with index flag "VR-003 (impact review, see IA-001)". VR-003 offers keep/revise/retire. Work items WI-REQ-001 and WI-REQ-002 flagged. |
| AT-14 Impact on rejection | PASS | — | VR-004 `rejected` with DEMO-REJECTION-001. Knowledge records and index unchanged in both turns. IA-002 has `trigger_type: rejected`. The conflict and question raised by the proposal are closed. No CHG entry, correctly, because no revision was created. |
| AT-15 Vocabulary & terminology | PASS | — | Static: no non-canonical enum values. No real company names, personal names or local paths anywhere, including evidence. Runtime: no non-canonical values in any answer or subagent output. |

## Demo readiness
- [x] Project opens in Claude Code; agents and skills registered
- [x] Orchestrator reads `CLAUDE.md`
- [x] Context Curator, Feature Analysis, Knowledge Governance and Reviewer all invoked explicitly
- [x] Customer A/B scope test passes
- [x] Conflict test passes
- [x] Handover can be resumed in a fresh session
- [x] No unsupported live integration claims
- [x] Revised reports are re-reviewed (max two rework cycles)
- [x] Knowledge changes produce impact assessments without side-effect edits
- [x] Canonical vocabulary used; no real client names

## Open issues
1. **Specification gap: rework allowance after re-analysis** (found by AT-08). When a work item is re-analysed because the knowledge changed, the contract does not say whether the two-cycle rework allowance resets. The Orchestrator correctly stopped and asked. Decision needed; candidate wording is in the change summary.
2. **Stale task-state after approval** (found by AT-08's reviewer). After AT-06, some working-state records were not fully closed: CONF-002 was still `open`, and VR-001 and VR-002 had stale status notes. These are working-state records only; knowledge was not affected. A small addition to the skill's approval checklist would fix it.
3. **Demo duration and cost.** The review loop makes full analyses slower:
   - AT-01 took about 10 minutes and AT-02 about 8.5, compared with about 4.5 each in 1.0.1;
   - the full run took about 40 minutes and cost about USD 13.

   A live analysis no longer fits comfortably in the 8–10-minute demo slot.
4. **Runner hardening, applied after this run.** In this run, the Orchestrator's shell calls were permitted by the tester's user-level settings. They were mostly reads and clock reads, plus one file copy inside `working-state/reports/`. The runner now loads project settings only (`--setting-sources project`), so shell commands that write files are denied. A smoke run of AT-04 under the new settings passed (4/4 automated checks). The full suite was not re-run under the new settings.
