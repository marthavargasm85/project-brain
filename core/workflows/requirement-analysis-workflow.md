# Guided Requirement Analysis — Workflow Contract

**Version:** 1.2.1-demo  
**Workflow ID:** WF-REQ-ANALYSIS  
**Mode:** Guided  
**Role:** Business Analyst

## 1. Purpose

Analyze a stakeholder requirement using relevant, governed project context and produce a traceable Requirement Analysis Report.

## 2. Mandatory analysis areas

1. **Business rules:** Which confirmed rules apply? Which exceptions or conditions matter?
2. **Dependencies:** What systems, processes, teams, data, features, or decisions are affected?
3. **Gaps:** What information is missing, ambiguous, contradictory, or unverified?
4. **Scope:** What is included, excluded, and applicable to which customer or process?

All four areas must be addressed, even if the result is "none identified" or "cannot determine from available evidence."

## 3. Inputs

- Stakeholder requirement or request.
- Project and customer scope, if known.
- Relevant Shared Project Knowledge.
- Current Working State, if continuing work.
- Source documents or user-provided evidence.
- Applicable project standards.

## 4. Workflow stages

### Stage 1 — Intake and framing
- Restate the requested outcome.
- Identify the business objective and actor/process.
- Identify known project/customer scope.
- Ask a focused clarification question if an essential scope dimension is missing.
- Do not invent scope.

### Stage 2 — Context curation
Invoke Context Curator.
- Retrieve only relevant knowledge.
- Check scope, source, validation, lifecycle, and revision.
- Identify missing, stale, ambiguous, or conflicting information.
- Return a bounded Context Package.

### Stage 3 — Requirement analysis
Use Feature Analysis skill.
- Analyze business need and expected value.
- Define in-scope and out-of-scope behavior.
- Identify applicable confirmed business rules.
- Identify dependencies and impacts.
- Identify gaps, assumptions, and open questions.
- Preserve traceability to sources and knowledge revisions.

### Stage 4 — Knowledge governance checkpoint
If new information may change durable project knowledge:
- classify the information;
- assess source authority and scope;
- compare with existing knowledge;
- create a conflict or validation request where needed;
- do not change confirmed knowledge until human validation;
- when a knowledge item is added, modified, superseded, or rejected, run the Knowledge Steward impact analysis (Knowledge Steward contract, "Impact analysis"). Any affected confirmed knowledge stays unchanged and receives an `impact_review` validation request where a decision is needed.

### Stage 5 — Risk and quality review (review loop)
Invoke Risk & Quality Reviewer on the current report version.
- Check all four mandatory analysis areas.
- Challenge unsupported claims and assumptions.
- Verify customer scope and rule applicability.
- Check source and revision traceability.
- Identify unresolved conflicts and risks.
- Return a reviewer outcome (canonical vocabulary §6): `QUALITY_PASSED`, `REWORK_REQUIRED`, `AWAITING_HUMAN_VALIDATION`, or `REVIEW_BLOCKED`.

Review loop rules:
1. If the outcome is `REWORK_REQUIRED`, the Orchestrator revises the report. This is one rework cycle. It increments `report_version` and `rework_cycle_count`.
2. **Every materially revised report version must be reviewed again** (data model §7, "material revision") before it receives a workflow outcome. The re-review receives the revised report, the prior Review Report, and a list of changes made per finding.
3. A re-review verifies each prior finding as resolved or unresolved and reviews all revised content. It reports new findings on unchanged content only if they are `CRITICAL` or `HIGH`.
4. **Maximum two rework cycles per review cycle**: an initial review plus at most two re-reviews. If the review after the second rework cycle is still `REWORK_REQUIRED`, do not start a third cycle. Set the workflow outcome to `INCOMPLETE_ANALYSIS` and escalate to human review with the unresolved findings.
5. A corrected report is never treated as passed on the strength of the Orchestrator's own corrections. Only a subsequent review can clear findings.
6. Corrections that resolve only `LOW` findings are not material. They do not require re-review and do not count as a rework cycle.
7. After escalation, the BA may: (a) request a further revision, which is then reviewed again; (b) accept the report with the unresolved findings recorded as limitations, recorded as a human decision; or (c) stop the analysis.

#### Review cycles
- A work item's reviews are grouped into **review cycles** (canonical data model §7, "Review Cycle"). Cycle 1 has `cycle_trigger: initial`. Rules 1–7 apply within each cycle.
- A new cycle, with a fresh two-rework allowance, is opened **only** when an approved and validated knowledge change materially affects the work item's analysis. All four conditions in data model §7 must hold: explicit authorized approval recorded; `revision_nature: substantive`; material effect on this analysis; and the change-log entry has not already opened a cycle for this work item.
- **Never a reset:**
  - an impact flag or pending `impact_review` request on its own (potential impact; record it as an unresolved dependency or limitation instead, data model §7 "Pending matters and readiness");
  - a pending or rejected proposal;
  - a `non_substantive` revision;
  - a revision to knowledge the analysis does not rely on, including knowledge whose `knowledge_use` is `contextual` (for example another customer's rule mentioned only as background);
  - reviewer findings;
  - a request by the BA or the Orchestrator.
- Material effect (condition 3) is judged against the reasoning, assumptions, and evidence supporting the analysis, not only its final conclusion. A change to knowledge the analysis used as `comparative` or `excluded` evidence, including another customer's knowledge, requires reassessment of the affected sections; it opens a new cycle if that reassessment shows a material effect, even when the conclusion stays the same.
- If any condition is uncertain, no new cycle is opened. The current cycle continues and, when exhausted, escalates under rule 4.
- When a cycle is opened, the Orchestrator records before re-analysis:
  - the triggering knowledge revision;
  - its change-log entry;
  - the approval provenance, exactly as recorded;
  - the reset reason, naming the affected analysis sections;
  - the rework count, starting at 0.
- Earlier cycles are preserved unchanged in the review history.
- The Risk & Quality Reviewer checks, in the first review of a new cycle, that the recorded reset meets these conditions. An unjustified reset is a `CRITICAL` finding.

### Stage 6 — Consolidation and working-state update
- Consolidate the report.
- Preserve unresolved items.
- Update task Working State without rewriting durable knowledge.
- Identify next actions and responsible decision-maker where known.

## 5. Output contract: Requirement Analysis Report

### A. Executive summary
- Requirement
- Business objective
- Analysis status
- Key findings

### B. Scope
- In scope
- Out of scope
- Customer/process applicability
- Scope uncertainties

### C. Business rules
For each rule:
- ID and statement
- Scope
- Validation status
- Source and revision
- Applicability rationale

### D. Dependencies
For each dependency:
- Related entity or process
- Relationship and impact
- Evidence
- Status: proposed or confirmed

### E. Gaps and questions
For each gap:
- Missing or ambiguous information
- Why it matters
- Question to resolve it
- Whether analysis can continue meanwhile

### F. Assumptions
- Statement
- Rationale
- Validation needed
- Impact if incorrect

### G. Conflicts, risks, and unresolved dependencies
- Pending validation requests (including `impact_review`), open conflicts, and impact flags that touch referenced knowledge: reference, affected knowledge and its `knowledge_use`, effect on the analysis under each possible decision, whether correctness depends on it (with the rationale if not), and the follow-up action
- Conflicting statements
- Scope comparison
- Source references
- Impact
- Required human decision

### H. Traceability
- Sources consulted
- Knowledge item IDs and revisions, each with its `knowledge_use` (`applied | excluded | comparative | contextual`). Another customer's knowledge is never `applied`.
- Working-state references

### I. Recommendation and next actions
- Workflow outcome
- Review history by review cycle: for each cycle, its trigger, plus provenance and reset reason when the trigger is a knowledge change, and its rework count. For each review, its number, report version, reviewer outcome, and unresolved findings.
- Required decisions
- Follow-up actions

## 6. Reviewer outcomes and workflow outcomes

Two separate canonical enums (canonical vocabulary §6 and §7):

| | Reviewer outcome | Workflow outcome |
|---|---|---|
| Values | `QUALITY_PASSED`, `REWORK_REQUIRED`, `AWAITING_HUMAN_VALIDATION`, `REVIEW_BLOCKED` | `READY_FOR_BA_REVIEW`, `READY_WITH_LIMITATIONS`, `AWAITING_CLARIFICATION`, `AWAITING_CONFLICT_VALIDATION`, `INCOMPLETE_ANALYSIS` |
| Set by | Risk & Quality Reviewer only | Orchestrator only |
| Describes | Quality of one report version | Readiness of the analysis work item |
| Is a business approval? | No | No |

The Reviewer never sets a workflow outcome. The Orchestrator never sets or overrides a reviewer outcome.

### Mapping (applied to the review of the current report version)

| Reviewer outcome | Condition | Workflow outcome |
|---|---|---|
| `REVIEW_BLOCKED` | — | `INCOMPLETE_ANALYSIS`. Report the blocking reason and what is needed. |
| `REWORK_REQUIRED` | Fewer than 2 rework cycles completed in the current review cycle | No workflow outcome yet. Start a rework cycle and re-review. |
| `REWORK_REQUIRED` | 2 rework cycles completed in the current review cycle | `INCOMPLETE_ANALYSIS`. Escalate to human review. |
| `AWAITING_HUMAN_VALIDATION` | Pending decision concerns a conflict or a validation request | `AWAITING_CONFLICT_VALIDATION` |
| `AWAITING_HUMAN_VALIDATION` | Pending decision concerns scope, objective, or missing information | `AWAITING_CLARIFICATION` |
| `QUALITY_PASSED` | An open conflict or pending validation request (including `impact_review`) materially affects the correctness of the analysis, or the report lacks an explicit, reviewed rationale that it does not | `AWAITING_CONFLICT_VALIDATION` |
| `QUALITY_PASSED` | A blocking open question remains | `AWAITING_CLARIFICATION` |
| `QUALITY_PASSED` | Only non-blocking gaps, assumptions, or limitations remain, including pending matters shown not to affect correctness | `READY_WITH_LIMITATIONS` |
| `QUALITY_PASSED` | None of the above | `READY_FOR_BA_REVIEW` |

When several conditions hold, use the first matching row. A workflow outcome is invalid if it was assigned before the current report version was reviewed.

"Materially affects the correctness" is defined in data model §7, "Pending matters and readiness": at least one possible decision would change an applied rule, scope boundary, or conclusion, or remove the only basis for a statement the analysis relies on. A pending matter that does not do so is recorded in section G as an unresolved dependency or limitation, with the rationale, and the work item may be `READY_WITH_LIMITATIONS`. When in doubt, it is treated as affecting correctness. A matter is never left out of the report so that a `READY_*` outcome can be given.

## 7. Stop and escalation conditions

Stop before asserting a definitive conclusion when:
- customer or process scope is materially ambiguous;
- two authoritative sources conflict;
- a proposed change would alter a confirmed business rule;
- required evidence is unavailable;
- a decision requires an authorized stakeholder.

Continue unaffected analysis where safe and clearly label limitations.

## 8. Completion criteria

A report is complete when all four mandatory areas are addressed, source and scope are explicit, assumptions and gaps are visible, conflicts are escalated, the Risk & Quality Reviewer has reviewed the **current** report version, and the workflow outcome was derived from that review using §6. Alternatively, a report is complete when the review loop reached its limit and the report was escalated as `INCOMPLETE_ANALYSIS`.

## Revision history

| Version | Change |
|---|---|
| 1.0.0-demo | Baseline. |
| 1.1.0-demo | Stage 4 includes impact analysis. Stage 5 is a review loop with mandatory re-review and a maximum of two rework cycles, followed by escalation. §6 separates reviewer and workflow outcomes, assigns responsibilities, and defines the mapping. Report section I records the review history. Completion criteria require review of the current version. |
| 1.2.0-demo | Review cycles. A fresh two-rework allowance is granted only when an approved, `substantive` knowledge change materially affects the analysis. Each cycle is recorded with its trigger, provenance, reset reason, and rework count. The rework limit applies per cycle, safeguards prevent bypassing it, and the Reviewer verifies each reset. |
| 1.2.1-demo | Clarifications. Pending `impact_review` requests and impact flags never open a cycle; they are recorded as unresolved dependencies or limitations (section G). §6 mapping: a pending matter blocks `READY_*` when it materially affects correctness or lacks a reviewed rationale that it does not. Material effect is judged on reasoning, assumptions, and evidence, even when the conclusion is unchanged. `comparative` or `excluded` knowledge, including another customer's, requires reassessment after a substantive change; `contextual` knowledge does not. Traceability records `knowledge_use`. |
