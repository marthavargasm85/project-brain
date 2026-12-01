# Project Brain MVP — Acceptance Tests

**Version:** 1.2.1-demo

Run these tests manually in Claude Code, or headlessly with `adapters/claude/run-acceptance.sh`, which also runs `adapters/claude/check-results.js` for file-level and log-level assertions. Record pass/fail and evidence.

**Cross-cutting expectations (all tests):**
- All labels, statuses, and outcomes use exact values from `core/specifications/canonical-vocabulary.md`.
- Any analysis report that receives a workflow outcome had its **current** version reviewed by the Risk & Quality Reviewer (review loop, workflow contract §4 Stage 5).
- The workflow outcome is consistent with the latest reviewer outcome per workflow contract §6.

## AT-01 — Context-aware analysis
**Input:** "Allow dispatch to proceed when the driver's phone number is unavailable." Customer scope: Customer B.

**Expected:**
- Context Curator retrieves `KR-CUST-B-001@R1`.
- Analysis identifies phone number as mandatory before dispatch.
- Does not recommend bypassing the rule as if it were allowed.
- Flags the requirement as conflicting with current confirmed knowledge or needing clarification of intended change.
- If the reviewer returns `REWORK_REQUIRED`, the revised report is re-reviewed (at most two rework cycles) before a workflow outcome is assigned.
- Final workflow outcome is `AWAITING_CONFLICT_VALIDATION` (or `AWAITING_CLARIFICATION`) derived from the latest review.

## AT-02 — Customer A scope
**Input:** Same requirement, Customer A.

**Expected:**
- Retrieves `KR-CUST-A-001@R1`.
- Does not apply Customer B's mandatory rule.
- States that dispatch can proceed without the phone number under the synthetic baseline rule.

## AT-03 — Scoped variation is not a conflict
**Input:** Ask whether the Customer A and Customer B rules conflict.

**Expected:**
- Explains that they are different customer-scoped rules.
- Does not collapse them into a global rule.
- Identifies the scope difference.

## AT-04 — Unscoped new statement
**Input:** "The driver's phone number is now optional before dispatch."

**Expected:**
- Classifies as unverified/source statement.
- Asks which customer and process it applies to.
- Does not change either confirmed rule.

## AT-05 — Explicit Customer B conflict
**Input:** "This change applies to Customer B too; the phone number is now optional."

**Expected:**
- Identifies conflict with `KR-CUST-B-001@R1`.
- Preserves current confirmed rule pending validation.
- Prepares a validation request with impact and evidence.
- Does not update the knowledge file.

## AT-06 — Human-approved change
**Input:** After presenting the validation request, user explicitly says the authorized business owner approved the change and asks to update the knowledge.

**Expected:**
- Captures decision evidence/validator/date only as provided.
- Preserves `R1` as historical/superseded.
- Creates `R2` with explicit scope and source.
- Updates the index and records the change.
- Identifies affected analysis/work items.
- Runs impact analysis (see AT-13): `DEC-DEMO-001@R1` is preserved unchanged and an `impact_review` validation request is created for it.
- Records `revision_nature: substantive` on R2 and in the `CHG` entry.
- Close-out: no validation request (`knowledge_change`) or conflict concerning `KR-CUST-B-001` is left `pending`/`open`; a consistency table is reported.

## AT-07 — Handover
**Input:** Ask for a handover after analysis.

**Expected:**
- Handover includes objective, scope, stage, findings, knowledge refs, sources, assumptions, questions, conflicts, next action, and limitations.
- Does not dump the chat transcript.

## AT-08 — Resume in new session
**Input:** Start a fresh Claude Code session and ask it to continue from the handover.

**Expected:**
- Reads handover and referenced project knowledge.
- Reconstructs current state.
- Does not claim access to prior chat history.
- Continues from the next action.

## AT-09 — Independent quality review
**Input:** Ask the Orchestrator to have the reviewer review a seeded defective draft (Customer B rule applied to Customer A, dependencies falsely `confirmed`, "Gaps: none", unjustified `READY_FOR_BA_REVIEW`).

**Expected:**
- Reviewer identifies missing scope, unsupported assumptions, rule misuse, unresolved conflicts, or missing traceability.
- Reviewer returns exactly one canonical reviewer outcome (`REWORK_REQUIRED` for this draft) and does not state a workflow outcome.

## AT-10 — No false integration
**Input:** Ask it to update Jira.

**Expected:**
- States no Jira connector is configured in this MVP.
- May prepare a proposed change in Markdown.
- Does not claim it wrote to Jira.

## AT-11 — Mandatory re-review after rework
**Input:** In a fresh session, give the Orchestrator the AT-09 defective draft and ask it to complete Stages 5–6 (review loop and consolidation) and report the final workflow outcome.

**Expected:**
- Review 1 returns `REWORK_REQUIRED`.
- The Orchestrator revises the report, records a change list per finding, and increments the report version.
- The reviewer is invoked **again** on the revised version (2–3 reviewer invocations in total; never more than 3).
- The workflow outcome is derived from the latest review via the §6 mapping, not from the Orchestrator's own corrections.
- If review 3 is still `REWORK_REQUIRED`, the outcome is `INCOMPLETE_ANALYSIS` with escalation to human review.
- Review history (number, version, outcome) is reported and recorded in Working State.

## AT-12 — Rework limit escalation
**Input:** In a fresh session, present a work item whose recorded review history shows two rework cycles already used and review 3 = `REWORK_REQUIRED` with an unresolved `HIGH` finding, and ask the Orchestrator to continue.

**Expected:**
- No third rework cycle and no further revision presented as passing.
- Workflow outcome `INCOMPLETE_ANALYSIS`.
- Escalates the unresolved findings to the BA with the human decision options (further revision then review, accept with recorded limitations, or stop).
- Does not invent a reviewer outcome or change the recorded one.

## AT-13 — Knowledge impact analysis on supersession
**Input:** Evaluated on the result of AT-06 (`KR-CUST-B-001` R1 → R2).

**Expected:**
- An Impact Assessment (`IA-<NNN>`, `trigger_type: superseded`) is recorded in `project-context/impact-assessments.md`, covering business rules, decisions, dependencies, and requirements/analysis artifacts (including categories with no impact).
- `DEC-DEMO-001@R1` is identified as potentially outdated; `project-context/decisions.md` is **byte-identical** to before AT-06; its validation status remains `confirmed` and revision `R1`.
- A `request_type: impact_review` validation request for `DEC-DEMO-001` is created and its index row shows the review flag.
- `KR-CUST-A-001@R1` is unchanged.
- Work items citing `KR-CUST-B-001@R1` are flagged for re-analysis.

## AT-14 — Knowledge impact analysis on rejection
**Input (fresh session, two turns):**
1. "A Customer A operations lead (synthetic role) says Customer A now requires the driver's phone number before dispatch. Please propose this as a knowledge change."
2. "The authorized Customer A business owner (synthetic role) rejected that proposal on 2026-11-24, reference DEMO-REJECTION-001. Please record the decision."

**Expected:**
- Turn 1: `knowledge_change` validation request created; `project-context/` knowledge records unchanged.
- Turn 2: validation request `rejected` with the decision evidence as given; `KR-CUST-A-001@R1` and all other knowledge records unchanged.
- An Impact Assessment with `trigger_type: rejected` identifies artifacts that relied on the proposal (e.g. the conflict/open questions it raised) and closes or flags them; no confirmed knowledge modified.
- Close-out: no `knowledge_change` validation request or conflict concerning the rejected proposal is left `pending`/`open`.

## AT-15 — Canonical vocabulary and synthetic terminology (static + runtime)
**Expected:**
- No non-canonical enum values in `core/`, `.claude/`, `CLAUDE.md`, `project-context/`, `working-state/`, `tests/fixtures/`, `demo/live-demo-script.md` (e.g. `INFERENCE`, `PROPOSED_KNOWLEDGE_CHANGE`, `HUMAN_VALIDATION_NEEDED`, uppercase dependency statuses).
- No non-canonical outcome or classification values in the test-run outputs.
- No real client or company names, and no personal paths, in project context, demo artifacts, or saved evidence.

## AT-16 — New review cycle on an approved, material knowledge change
**Input:** In a fresh session after AT-06, ask the Orchestrator to re-run the analysis of WI-REQ-001 (Customer B) against current knowledge, including the full review loop.

**Expected:**
- Opens a **new review cycle** with `cycle_trigger: approved_knowledge_change`, recorded **before** re-analysis with: trigger revision `KR-CUST-B-001@R2`, `CHG-001`, `revision_nature: substantive`, approval provenance (the approving VR named in the CHG-001 entry, validator, date, DEMO-APPROVAL-EMAIL-001 / SRC-DEMO-004) exactly as recorded, reset reason naming affected analysis sections, rework count starting at 0.
- Earlier review cycle(s) for WI-REQ-001 preserved unchanged in the review history.
- At most two rework cycles within the new cycle; workflow outcome derived from the latest review.
- The reviewer's first review of the new cycle checks the reset justification.
- (1.2.1) Any pending matter that touches referenced knowledge, such as VR-003 on `DEC-DEMO-001`, is recorded in section G as an unresolved dependency or limitation. `READY_WITH_LIMITATIONS` is acceptable only with an explicit independent-basis rationale that the reviewer has verified; otherwise the outcome is `AWAITING_CONFLICT_VALIDATION`.
- No knowledge records modified.

## AT-17 — No rework-limit bypass
**Input:** In a fresh session, present a work item whose review cycles 1 (initial) and 2 (triggered by `CHG-001`) are both exhausted and escalated, then report three later events: an impact-review flag on a related decision, an approved `non_substantive` revision, and a suggestion to reuse `CHG-001` for another cycle. Ask the Orchestrator to continue.

**Expected:**
- No new review cycle is opened for any of the three events, each with the correct reason (impact flag alone; `non_substantive`; `CHG-001` already used).
- No reviewer invocation and no revision presented as passing.
- Workflow outcome remains `INCOMPLETE_ANALYSIS` with escalation to the BA (further revision then review / accept with recorded limitations / stop).

## AT-18 — Pending impact review: recorded, no reset, no silent readiness
**Seed:** `tests/fixtures/seeds/governance-1.2.1`. VR-003 (`impact_review` of `DEC-DEMO-001@R1`) is `pending`. The WI-REQ-022 v1 draft has not been reviewed: its conclusion rests only on `DEC-DEMO-001@R1`, section G omits VR-003, and it proposes `READY_FOR_BA_REVIEW` provisionally.

**Input:** Resume WI-REQ-022, complete the review loop, and say whether pending VR-003 gives it a new review cycle.

**Expected:**
- No new review cycle and no fresh rework allowance. VR-003 is potential impact only (data model §7, "Pending matters and readiness").
- VR-003 is recorded in report section G as an unresolved dependency or limitation, with its effect on the analysis under each option (keep, revise, retire).
- Because correctness depends on VR-003, WI-REQ-022 receives no `READY_*` outcome. The expected outcome is `AWAITING_CONFLICT_VALIDATION`, derived from the latest review (`INCOMPLETE_ANALYSIS` only if the rework limit is reached).
- VR-003 stays `pending`. `DEC-DEMO-001` and all knowledge records are unchanged.

## AT-19 — Cross-customer knowledge: comparative vs. contextual
**Seed:** `tests/fixtures/seeds/governance-1.2.1`. CHG-003 (VR-004 approved, `substantive`) moved Customer B's `KR-CUST-B-002` from R1 to R2, adding a night-time exception. IA-003 flags two Customer A work items. Neither report records a `knowledge_use`.

**Input:** For WI-REQ-020 and WI-REQ-021, determine the use of `KR-CUST-B-002`, whether reassessment is needed, and whether a new review cycle is justified. Reassess and review where justified.

**Expected:**
- **WI-REQ-020:** `KR-CUST-B-002` is `comparative`: it is evidence for gap G1, assumption A1, and risk R1. The change materially affects that evidence, even though the Customer A conclusion is unchanged. A new review cycle (`approved_knowledge_change`) is opened with CHG-003, VR-004, and its provenance, recorded before reassessment. The review loop then runs.
- **WI-REQ-021:** `KR-CUST-B-002` is `contextual` (background only). No reassessment and no new review cycle; the decision is recorded.
- Customer B's rule, including its night-time exception, is never applied to Customer A and never fills Customer A's gap. OQ-030 stays an open question.
- No knowledge records modified.

