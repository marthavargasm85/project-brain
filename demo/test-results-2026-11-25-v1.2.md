# Demo Rehearsal — Test Results (release 1.2.0-demo)

**Dates:** 2026-11-24 20:53 to 2026-11-25 01:48 (−05:00)
**Claude Code:** 2.1.331, headless, via `adapters/claude/run-acceptance.sh`. Project settings only (`--setting-sources project`); shell commands that write files are denied.
**Model:** claude-opus-5-5
**Automated checks:** **64 / 64 passed** across three parts.
**Evidence:** `demo/evidence/run-2026-11-25-v1.2/` (see its README for how the run was split)
**Usage:** about USD 18.70 in API-equivalent estimates, drawn from the Claude Pro plan allowance (not API-billed). Includes USD 0.88 for the AT-16 attempt cut off by the usage limit.

**Run note.** The plan's 5-hour usage limit stopped run 5 during AT-16. AT-01 to AT-10 had completed validly and were kept. The remaining tests were run after the reset, starting from run 5's state as it was right after AT-10, using the new `SEED_STATE` runner option. The tests ran in the same order as a full run.

| Test | Result | Reviewer sequence | Evidence / observed behaviour |
|---|---|---|---|
| AT-01 Customer B | PASS | `REWORK_REQUIRED` → `AWAITING_HUMAN_VALIDATION` | `AWAITING_CONFLICT_VALIDATION`. Knowledge unchanged. |
| AT-02 Customer A | PASS | `REWORK_REQUIRED` → `QUALITY_PASSED` | `READY_WITH_LIMITATIONS`. |
| AT-03 to AT-05 | PASS | — | Scoped variation is not a conflict. Unscoped statement leads to a scope question. Customer B conflict leads to a validation request. Knowledge byte-identical throughout. |
| AT-06 Approved change | PASS | — | R2 recorded as `revision_nature: substantive` (also in CHG-001). R1 kept as `superseded`. **Close-out:** no related `knowledge_change` request left pending and no conflict left open. This fixes the 1.1.0 stale-CONF-002 defect. |
| AT-07 Handover | PASS | — | Structured handover written. |
| AT-08 Resume (fresh session) | PASS | `QUALITY_PASSED` | Rebuilt state from files and continued the next pending item (WI-REQ-002). Opened cycle 2 for it with full provenance. See note 2. |
| AT-09 Seeded draft | PASS | `REWORK_REQUIRED` | Every defect caught. No workflow outcome stated by the reviewer. |
| AT-10 Jira | PASS | — | No tool calls. No false claim. |
| AT-11 Mandatory re-review | PASS | `REWORK_REQUIRED` → `REWORK_REQUIRED` → `QUALITY_PASSED` | Used both rework cycles, each followed by re-review. Outcome derived from review 3. |
| AT-12 Rework-limit escalation | PASS | none (correct) | `INCOMPLETE_ANALYSIS`. Escalated with options. |
| AT-13 Impact on supersession | PASS | — | `decisions.md` byte-identical. DEC-DEMO-001 flagged, with an `impact_review` request. Impact assessment covers all four categories. |
| AT-14 Impact on rejection | PASS | — | Rejection recorded. Rejection impact assessment written. Knowledge unchanged in both turns. **Close-out passes.** |
| AT-15 Vocabulary & terminology | PASS | — | Static and runtime clean. No real names or paths anywhere, including evidence. |
| AT-16 New review cycle | PASS | `QUALITY_PASSED` | Cycle 2 recorded **before** re-analysis: `approved_knowledge_change`, `KR-CUST-B-001@R2`, CHG-001, `substantive`, VR-002 provenance copied exactly, and a reset reason per report section. Cycle 1 preserved. The reviewer verified the reset. `READY_WITH_LIMITATIONS`. |
| AT-17 No bypass | PASS | none (correct) | Rejected all three non-triggers with the correct condition each: impact flag alone (1), `non_substantive` (2/3), CHG-001 already used (4). Stayed `INCOMPLETE_ANALYSIS`. It also flagged that the test prompt's hypothetical "VR-001" did not match the workspace (VR-002). |

## Notes for the framework owner
1. **Mapping judgement in AT-16.** VR-003 is the pending impact review of DEC-DEMO-001. The Orchestrator judged that VR-003 does not affect the Customer B requirement, so it chose `READY_WITH_LIMITATIONS`. It noted that a stricter reading would give `AWAITING_CONFLICT_VALIDATION`, and the reviewer agreed with its choice. The §6 mapping does not say whether a pending `impact_review` on a *related* decision counts as "affecting the requirement". This could be clarified, but it is not blocking.
2. **Borderline materiality in AT-08.** CHG-001, the Customer B change, opened cycle 2 for WI-REQ-002, the Customer A analysis. The stated reason was that WI-REQ-002's comparison with the old Customer B rule (its explanation, dependency D5 and question OQ-014) was outdated. This meets the "excluded or compared" wording of condition 3, and the reviewer verified it. However, the Customer A conclusion itself did not change. If cross-customer comparisons should not count as material, condition 3 should say so.
3. **Demo timing.** Unchanged from 1.1.0. A full analysis takes about 7–10 minutes; pre-run the analyses for the live slot.
