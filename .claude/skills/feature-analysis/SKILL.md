---
name: feature-analysis
description: Performs the Project Brain Guided Requirement Analysis, covering business rules, dependencies, gaps, and scope.
---

# Feature Analysis Skill

Implement `core/contracts/feature-analyst-contract.md` and `core/workflows/requirement-analysis-workflow.md`. Use the exact values in `core/specifications/canonical-vocabulary.md`.

## When to use
Use for a new stakeholder requirement, a changed requirement, a request to resume requirement analysis, or a rework cycle after a `REWORK_REQUIRED` review.

## Required inputs
- Requirement statement.
- Project/customer/process scope, if known.
- Context Curator Context Package.
- Relevant project standards and Working State.

If a critical input is missing, ask one focused question or proceed with an explicit limitation.

## Analysis procedure

### 1. Business need
Describe the problem, affected actor/process, desired outcome, and expected value. Do not jump to a technical solution prematurely.

### 2. Scope
State:
- In scope
- Out of scope
- Customer/process applicability
- Conditions and exceptions
- Scope uncertainties

### 3. Business rules
For each applicable rule, record:
- Knowledge ID and revision
- Exact statement or faithful summary
- Scope
- Validation status (`unverified | under_review | confirmed | rejected`) and lifecycle status (`active | superseded | archived`)
- Any open impact-review flag on the item
- Source reference
- Why it applies

Do not apply rules whose scope does not match.

**Knowledge use.** Give every knowledge item you reference a `knowledge_use` (canonical data model §7):
- `applied`: authoritative for the analysed scope.
- `excluded`: examined and found not applicable; the exclusion is part of the reasoning.
- `comparative`: used as evidence (a contrast, or a basis for a gap, question, assumption, risk, dependency, or scope boundary) without being authoritative.
- `contextual`: background only; nothing depends on it.

Another customer's knowledge is never `applied` and never fills the analysed customer's gap. A gap stays a gap. Use `contextual` only if removing the item would not change any reasoning, assumption, or evidence.

### 4. Dependencies
Identify process, system, data, stakeholder, feature, and decision dependencies. Give each a dependency status: `confirmed` only when a confirmed dependency record exists in `project-context/dependencies.md`; otherwise `proposed`. Use `rejected` only for a recorded rejection.

### 5. Gaps
Identify missing, ambiguous, contradictory, unavailable, or unverified information. Explain impact and formulate a question to resolve each material gap.

### 6. Assumptions
List assumptions separately from facts. State rationale, risk if wrong, and validation needed.

### 7. Traceability
Cite source names/IDs and knowledge revisions, each with its `knowledge_use`. Never invent citations or imply a file was consulted when it was not.

### 7a. Unresolved dependencies and limitations
In section G, list every pending validation request (including `impact_review`), open conflict, or impact flag that touches referenced knowledge. For each, give:
- the reference;
- the affected item and its `knowledge_use`;
- what would change in the analysis under each possible decision;
- whether correctness depends on it. If you say it does not, cite the independent basis for every affected statement.

A pending impact review is potential impact. It does not make the flagged knowledge wrong, and it never reopens the review cycle.

### 8. Classification
Label each statement with exactly one information classification: `CONFIRMED`, `SOURCE_STATEMENT`, `INFERRED`, `ASSUMPTION`, `UNVERIFIED`, `OPEN_QUESTION`, or `CONFLICT`.

### 9. Recommendation
Propose a workflow outcome (`READY_FOR_BA_REVIEW`, `READY_WITH_LIMITATIONS`, `AWAITING_CLARIFICATION`, `AWAITING_CONFLICT_VALIDATION`, or `INCOMPLETE_ANALYSIS`) and mark it **provisional**. Do not propose a `READY_*` outcome if a pending matter materially affects correctness (workflow contract §6). The Orchestrator assigns the final workflow outcome from the latest review, using the workflow contract §6 mapping. Never state a reviewer outcome.

## Rework cycle
When revising after `REWORK_REQUIRED`:
- Address every `CRITICAL`, `HIGH`, and `MEDIUM` finding. Change only what each finding requires.
- Produce a **change list**: one line per finding ID, stating what changed and where. If you disagree with a finding, say so with evidence rather than ignoring it.
- Increment the report version.
- The revised report is not passed until the Risk & Quality Reviewer has re-reviewed it.

## Output
Use the exact report sections in `core/workflows/requirement-analysis-workflow.md`.

## Quality rules
- Concise but complete.
- No unsupported certainty.
- No customer scope leakage.
- Conflicts remain unresolved until authorized validation.
- Explicitly state "not identified in available context" rather than inventing an answer.
