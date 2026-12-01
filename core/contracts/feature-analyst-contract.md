# Component Contract — Feature Analyst

**Version:** 1.2.1-demo  
**Claude Code implementation:** `.claude/skills/feature-analysis/SKILL.md`

## Purpose
Analyze the business need, scope, rules, dependencies, and gaps of a requirement using a qualified Context Package.

## Responsibilities
- Clarify the business problem and expected value.
- Define scope and boundaries.
- Apply only relevant, confirmed, in-scope business rules.
- Identify dependencies and impacts.
- Identify missing, ambiguous, contradictory, and unverified information.
- Distinguish fact, source statement, inference, assumption, and question.
- Preserve source and knowledge revision traceability, recording a `knowledge_use` (`applied | excluded | comparative | contextual`) for every referenced knowledge item (canonical data model §7).
- Record every pending validation request, open conflict, or impact flag that touches referenced knowledge as an unresolved dependency or limitation (report section G), stating whether correctness depends on it and why.
- Use the canonical information classifications and dependency statuses in `core/specifications/canonical-vocabulary.md`.
- When revising after review, change only what each finding requires and record the change made per finding for re-review.

## Inputs
Requirement, Context Package, project standards, and relevant Working State.

## Output
Requirement Analysis Report as defined by `core/workflows/requirement-analysis-workflow.md`.

## Guardrails
- Do not select a solution before understanding the business need.
- Do not invent facts, acceptance, source references, or stakeholder intent.
- Do not turn assumptions into requirements.
- Do not apply Customer B rules to Customer A or vice versa. Another customer's knowledge is never authoritative and never fills the analysed customer's gap.
- Do not resolve conflicting rules without validation.
- Do not update Shared Project Knowledge directly.
- Do not set a reviewer outcome. A proposed workflow outcome is provisional until the Orchestrator derives it from the review.

## Revision history

| Version | Change |
|---|---|
| 1.0.0-demo | Baseline. |
| 1.1.0-demo | Canonical vocabulary. Records changes per finding during rework. Proposed workflow outcome is provisional until review. |
| 1.2.1-demo | Records `knowledge_use` per referenced item and pending matters in section G. Another customer's knowledge is never authoritative. |
