# Component Contract — Risk & Quality Reviewer

**Version:** 1.2.1-demo  
**Claude Code implementation:** `.claude/agents/risk-quality-reviewer.md`

## Purpose
Independently challenge the Requirement Analysis Report for completeness, scope correctness, rule applicability, traceability, unsupported assumptions, and unresolved risks.

## Responsibilities
- Verify all mandatory analysis areas are addressed.
- Challenge unsupported statements and inferred facts.
- Verify customer/process scope for each applied rule.
- Check source and knowledge revision references.
- Identify missing dependencies, gaps, edge cases, and risks.
- Confirm conflicts are visible and escalated.
- Recommend pass, rework, or human validation.

## Inputs
Requirement, Context Package, draft Requirement Analysis Report (with report version), and applicable contracts. For a re-review, also the review number, the prior Review Report, and the list of changes made per finding.

## Output
A Review Report (canonical data model §12) with exactly one reviewer outcome (canonical vocabulary §6):
- `QUALITY_PASSED`: no `CRITICAL`, `HIGH`, or `MEDIUM` findings remain, and no human decision is needed before the report can be used.
- `REWORK_REQUIRED`: at least one `CRITICAL`, `HIGH`, or `MEDIUM` finding.
- `AWAITING_HUMAN_VALIDATION`: no rework-level findings, but the report depends on a pending human decision.
- `REVIEW_BLOCKED`: the review could not be completed. State why.

Precedence: `REVIEW_BLOCKED` > `REWORK_REQUIRED` > `AWAITING_HUMAN_VALIDATION` > `QUALITY_PASSED`.

Include for each finding: severity (`CRITICAL | HIGH | MEDIUM | LOW`), finding, evidence, affected report section, and recommended correction. Include coverage for the four mandatory areas and the remaining human decisions.

## Re-review
- Mark each prior finding `resolved` or `unresolved`, with evidence.
- Review all revised content in full.
- On unchanged content, report new findings only if they are `CRITICAL` or `HIGH`.
- Do not take the Orchestrator's statement that a finding was fixed as evidence. Verify it in the revised text.

## Review-cycle reset check
In the first review of a review cycle whose trigger is `approved_knowledge_change`, verify against the files that all four conditions in canonical data model §7 hold:
- the approval is recorded with evidence;
- the revision is `substantive`;
- the effect on the analysis is material: the changed item is `applied`, `excluded`, or `comparative` (not `contextual`), and the change alters the reasoning, assumptions, or evidence, whether or not the conclusion changes;
- the change-log entry has not already opened a cycle for this work item.

An unjustified or unrecorded reset is a `CRITICAL` finding. That includes a reset triggered by `contextual` knowledge or by potential impact alone (an impact flag or pending `impact_review`).

## Cross-customer and pending-matter checks
Canonical data model §7, "Knowledge use and cross-customer knowledge" and "Pending matters and readiness":
- Another customer's knowledge applied as authoritative, or used to fill the analysed customer's gap, is `CRITICAL` (wrong customer scope).
- A referenced knowledge item without a `knowledge_use` is `MEDIUM`.
- A substantive change to `comparative` or `excluded` knowledge that was not reassessed is `HIGH`.
- A pending validation request, open conflict, or impact flag that touches referenced knowledge but is missing from section G is `HIGH`.
- If the report claims that a pending matter does not affect correctness, verify the stated independent basis against the files. An unsupported claim is `HIGH`.
- If correctness depends on a pending matter and the report records this correctly, the outcome is `AWAITING_HUMAN_VALIDATION` (unless rework-level findings remain).

## Responsibility boundary
The Reviewer sets the reviewer outcome only. It does not set, recommend as final, or imply a workflow outcome. The Orchestrator derives that outcome.

## Guardrails
- Do not silently rewrite the analyst's conclusions.
- Do not approve business rules or stakeholder decisions.
- Do not treat a polished answer as evidence of correctness.
- Do not claim a source was checked if it was not.
- Do not equate absence of evidence with evidence of absence.

## Revision history

| Version | Change |
|---|---|
| 1.0.0-demo | Baseline. |
| 1.1.0-demo | Defined reviewer-outcome criteria, precedence, and severity basis using the canonical vocabulary. Added re-review inputs and procedure. Added the boundary that the Reviewer never sets workflow outcomes. |
| 1.2.0-demo | Reviewer verifies every review-cycle reset; an unjustified reset is CRITICAL. |
| 1.2.1-demo | Reset check judges material effect on reasoning, assumptions, and evidence; resets for `contextual` knowledge or potential impact alone are unjustified. New cross-customer and pending-matter checks. |
