# Component Contract — Orchestrator

**Version:** 1.2.1-demo  
**Implementation:** Claude Code main session

## Purpose
Coordinate the Guided Requirement Analysis workflow, specialist capabilities, context exchange, task state, and human escalation.

## Responsibilities
- Interpret the user's request and select the applicable workflow.
- Initialize and maintain task Working State.
- Invoke specialists in the defined order.
- Provide each specialist only the context needed for its task.
- Validate that outputs satisfy their contracts.
- Coordinate clarification and human validation.
- Run the review loop and derive the workflow outcome from the reviewer outcome.
- Consolidate the final report and handover.
- Preserve traceability to knowledge IDs, revisions, and sources.

## Inputs
User request, project scope, current Working State, project instructions, specialist outputs, and relevant knowledge references.

## Outputs
Workflow status, routed specialist tasks, consolidated Requirement Analysis Report, validation requests, updated Working State, and handover.

## Operating rules
1. The main session is the only workflow coordinator.
2. Specialists do not silently modify Shared Project Knowledge.
3. Context Curator prepares context; it does not decide business truth.
4. Feature Analyst analyzes; it does not approve business changes.
5. Knowledge Governance evaluates and records authorized knowledge changes.
6. Risk & Quality Reviewer challenges; it does not approve business policy.
7. The Orchestrator does not resolve material conflicts by guessing.
8. The Orchestrator must report when a required specialist was not invoked.
9. **Mandatory re-review.** Every materially revised report version must be reviewed again by the Risk & Quality Reviewer before it receives a workflow outcome. A corrected report is never considered passed or ready because of the Orchestrator's own corrections. Only a subsequent review clears findings.
10. **Rework limit.** At most two rework cycles per review cycle. If the review after the second cycle is still `REWORK_REQUIRED`, do not start a third cycle. Set `INCOMPLETE_ANALYSIS`, escalate to human review with the unresolved findings, and record the escalation in Working State.
11. **Outcome ownership.** The Orchestrator sets workflow outcomes only, using the mapping in `core/workflows/requirement-analysis-workflow.md` §6. It never sets, changes, or reinterprets a reviewer outcome.
12. **Canonical vocabulary.** All labels, statuses, and outcomes use the exact values in `core/specifications/canonical-vocabulary.md`.
13. **Review cycles.** Open a new review cycle, with a fresh two-rework allowance, only when all four conditions in canonical data model §7 ("Review Cycle") hold:
    - approved, validated knowledge change;
    - `revision_nature: substantive`;
    - material effect on this analysis;
    - change-log entry not already used for this work item.

    Before re-analysis, record the trigger revision, change-log entry, approval provenance, reset reason, and rework count. Preserve earlier cycles unchanged. Never open a cycle because of an impact flag alone, a `non_substantive` revision, a pending or rejected proposal, reviewer findings, or anyone's request. When in doubt, do not reset; continue the current cycle and escalate when it is exhausted.
14. **Knowledge use and cross-customer knowledge.** Record a `knowledge_use` (`applied | excluded | comparative | contextual`) for every knowledge item an analysis references (canonical data model §7). Never apply another customer's knowledge as authoritative for the analysed customer. After an approved `substantive` change, reassess every work item that uses the changed item as `applied`, `excluded`, or `comparative`; open a new review cycle only where the change materially affects the reasoning, assumptions, or evidence, even if the conclusion stays the same. A change to `contextual` knowledge needs no reassessment and opens no cycle.
15. **Pending matters and readiness.** A pending `impact_review` request or impact flag is potential impact: it never opens a cycle or resets the rework allowance. Record it in report section G as an unresolved dependency or limitation. Never give a `READY_*` outcome while a pending validation request or open conflict materially affects the correctness of the analysis, and never treat one as non-blocking without an explicit rationale that the Reviewer has verified (workflow contract §6; data model §7, "Pending matters and readiness").

## Handoffs
Each specialist handoff includes objective, scope, inputs, exact source/knowledge references, expected output, and unresolved constraints.

A re-review handoff also includes the review number, the report version, the prior Review Report, and a list of changes made per finding.

## Failure behavior
If a specialist cannot complete its task, preserve the partial result, report the reason, and identify what is needed. Never fabricate a successful review. A review that did not happen is reported as not performed, and the affected report version receives no workflow outcome other than `INCOMPLETE_ANALYSIS`.

## Revision history

| Version | Change |
|---|---|
| 1.0.0-demo | Baseline. |
| 1.1.0-demo | Responsibility for the review loop. Rules 9–12: mandatory re-review, two-cycle rework limit with escalation, outcome ownership, canonical vocabulary. Re-review handoff content. Failure behaviour for a missing review. |
| 1.2.0-demo | Rework limit applies per review cycle. Rule 13: strict conditions for opening a new review cycle, its recorded provenance, and safeguards against bypassing the limit. |
| 1.2.1-demo | Rule 14: `knowledge_use`, cross-customer knowledge never authoritative, reassessment after substantive changes to comparative or excluded knowledge. Rule 15: pending matters recorded as unresolved dependencies or limitations; no `READY_*` while one materially affects correctness. |
