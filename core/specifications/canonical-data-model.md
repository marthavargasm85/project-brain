# Project Brain Framework — Canonical Data Model

**Version:** 1.2.1-demo  
**Status:** MVP canonical specification

## 1. Purpose

Define platform-independent structures for durable knowledge, current work, analysis outputs, dependencies, validation, and handovers.

The model is conceptual and can be represented in Markdown or structured formats. Claude Code implementation details must not leak into canonical entity definitions.

All enumerated values used below are defined once, authoritatively, in `core/specifications/canonical-vocabulary.md`. Value lists repeated here are for readability only.

## 2. Common metadata

Where applicable, records should carry:
- `id`: stable unique identifier;
- `record_type`;
- `title` or `statement`;
- `scope`;
- `source`;
- `status`;
- `created_at`;
- `updated_at`;
- `revision`;
- `owner` or responsible party;
- `related_refs`.

Do not invent metadata values. Use `unknown` or omit optional values when unavailable.

## 3. Scope

Scope describes where a fact or decision applies.

Canonical dimensions may include:
- project;
- customer;
- business process;
- product or feature;
- geography or operating unit;
- effective period;
- conditions and exceptions.

A rule with `customer_id = CUS-B` is not global. An absent scope is not permission to assume global applicability.

## 4. Knowledge Item

A Knowledge Item is a durable project fact, rule, decision, constraint, or other reusable knowledge.

Required conceptual fields:
- `knowledge_id`
- `knowledge_type`: `business_rule | decision | system_fact | policy | constraint | glossary_term | exception`
- `statement`
- `scope`
- `source_refs`
- `validation_status`
- `lifecycle_status`
- `revision`
- `revision_nature` (vocabulary §8): `substantive | non_substantive`. Required for every revision after the first; set by the Knowledge Steward when an approved revision is recorded.
- `effective_from` / `effective_to` when applicable
- `validated_by` / `validated_at` when known
- `related_knowledge_refs`

Validation status (vocabulary §3): `unverified | under_review | confirmed | rejected`

Lifecycle status (vocabulary §4): `active | superseded | archived`

Validation and lifecycle are separate. A confirmed rule may later become superseded without becoming historically false.

## 5. Source Reference

A Source Reference identifies evidence used to support a statement.

Fields:
- `source_id`
- `source_type`
- `source_name`
- `location_or_pointer`
- `author_or_origin` when known
- `captured_at` when known
- `source_date` when known
- `excerpt_or_summary`
- `authority_assessment`

Authority must be assessed in context. A transcript can evidence that someone said something; it does not automatically prove the statement was approved.

## 6. Dependency Record

A Dependency Record links a source entity to a consumer entity.

Fields:
- `dependency_id`
- `source_entity_ref`
- `consumer_entity_ref`
- `relationship_type`: `governed_by | derived_from | constrained_by | validated_against | references | impacts`
- `scope`
- `strength`: `hard | informational`
- `validation_status` (vocabulary §5): `proposed | confirmed | rejected`
- `evidence_refs`
- `validated_by` / `validated_at` when known

Only confirmed dependencies may be treated as established relationships. Proposed dependencies must remain visibly proposed.

## 7. Requirement Analysis Report

A Requirement Analysis Report contains:
- `analysis_id`
- `requirement_statement`
- `business_objective`
- `scope_in`
- `scope_out`
- `applicable_rules`
- `dependencies`
- `gaps`
- `assumptions`
- `open_questions`
- `conflicts`
- `risks`
- `source_refs`
- `knowledge_revision_refs`: each with exact `ID@R<n>` and its `knowledge_use` (vocabulary §8): `applied | excluded | comparative | contextual`
- `unresolved_dependencies_and_limitations`: every pending validation request, open conflict, or potential impact (vocabulary §8) that touches knowledge the analysis references, with its effect on the analysis (see "Pending matters and readiness" below)
- `report_version`: increments on every material revision
- `reviewer_outcome`: outcome of the review of the current `report_version` (vocabulary §6)
- `review_cycles`: ordered list of Review Cycles (below). Each cycle is preserved independently and never merged or rewritten.
- `rework_cycle_count`: rework cycles used **within the current review cycle**: 0, 1, or 2
- `workflow_outcome` (vocabulary §7): set by the Orchestrator only after the current `report_version` has been reviewed
- `next_actions`

A **material revision** is any change to scope, applied rules, dependencies, gaps, assumptions, conflicts, conclusions, or workflow outcome, or any change made to resolve a `CRITICAL`, `HIGH`, or `MEDIUM` finding. Editorial changes that resolve only `LOW` findings are not material.

### Review Cycle

A review cycle is an initial review plus at most two rework cycles, so at most three reviews. The two-rework limit applies within each cycle.

Fields:
- `cycle_number`: 1, 2, …
- `cycle_trigger` (vocabulary §8): `initial | approved_knowledge_change`
- `opened_at`
- For `approved_knowledge_change` cycles only:
  - `trigger_knowledge_revision`: exact `ID@R<n>` of the new revision
  - `trigger_change_ref`: the change-log entry (`CHG-<NNN>`)
  - `revision_nature`: must be `substantive`
  - `approval_provenance`: approving validation request, validator, decision date, and decision evidence or source, exactly as recorded
  - `reset_reason`: which analysis sections or conclusions the revision materially affects, and why
- `rework_count`: 0–2 within this cycle
- `reviews`: Review Report references in order
- `cycle_result`: the last reviewer outcome and the workflow outcome derived from it, or `INCOMPLETE_ANALYSIS` (escalated)

A new cycle may be opened only when **all** of these hold:
1. the knowledge change was approved by an explicit, authorized human decision and recorded: a new revision that is `confirmed`, a change-log entry, and decision evidence;
2. its `revision_nature` is `substantive`;
3. it materially affects this work item's analysis, meaning the revised item is `applied`, `excluded`, or `comparative` in the analysis (not `contextual`), and the change alters the reasoning, assumptions, or evidence supporting the analysis: an applicable rule, scope boundary, comparison, conflict, dependency, gap, assumption, risk, or conclusion. This holds **even if the final conclusion remains unchanged**;
4. no earlier cycle of this work item was opened by the same change-log entry.

None of the following opens a cycle: an impact flag or pending `impact_review` request on its own (potential impact, vocabulary §8), a pending or rejected proposal, a `non_substantive` revision, a revision to an item the analysis does not rely on, including one whose `knowledge_use` is `contextual`, a reviewer finding, or a request by the BA or Orchestrator. If any condition is uncertain, no new cycle is opened. The current cycle's count continues, and the normal escalation path applies.

### Knowledge use and cross-customer knowledge

Every knowledge item an analysis references carries a `knowledge_use` (vocabulary §8). It is recorded in the report's traceability section and in Working State, so that later impact decisions are made against what the analysis actually relied on.

Cross-customer rule:
- Knowledge scoped to another customer is **never authoritative** for the analysed customer. It is never `applied`, never classified `CONFIRMED` for the analysed scope, and never used to fill a gap in the analysed customer's own knowledge. A gap stays a gap (`OPEN_QUESTION` or labelled `ASSUMPTION`).
- If it is `contextual`, an approved change to it does not trigger reassessment or a new review cycle.
- If it is `excluded` or `comparative`, an approved `substantive` change to it requires **reassessment** of the affected parts of the analysis. The reassessment determines whether condition 3 holds: a new review cycle is justified only if the change materially affects the reasoning, assumptions, or evidence supporting the analysis, even if the final conclusion is unchanged.
- If an approved change brings the item's scope to cover the analysed customer, it is no longer another customer's knowledge for that analysis. Its `knowledge_use` is reassessed as for any in-scope item.

### Pending matters and readiness

- A `pending` `impact_review` request, an impact flag, or `potentially_outdated: yes` is **potential impact**. It does not open a review cycle, does not reset the rework allowance, and does not change the flagged record.
- It must be recorded in the analysis as an unresolved dependency or a limitation, with: the request or conflict reference; the knowledge it concerns and that item's `knowledge_use`; which reasoning, assumptions, or evidence would be affected under each possible decision; and the follow-up action once it is decided.
- If a pending validation request or open conflict **materially affects the correctness of the analysis** (at least one possible decision would change an applied rule, scope boundary, or conclusion, or remove the only basis for a statement the analysis relies on), the work item must not receive a `READY_*` workflow outcome. The mapping in workflow contract §6 gives `AWAITING_CONFLICT_VALIDATION`.
- A pending matter may be treated as non-blocking (`READY_WITH_LIMITATIONS`) only when the report states explicitly why correctness does not depend on it, for example because every affected statement has an independent basis that is cited. The Reviewer verifies this rationale. If the rationale is missing or uncertain, the matter is treated as affecting correctness.
- Potential impact becomes **confirmed substantive impact** only through an authorized decision recorded as an approved `substantive` revision. Only then can conditions 1–4 above open a review cycle.

## 8. Working State

Working State is temporary execution context, not durable project truth.

Fields:
- `work_item_id`
- `objective`
- `current_stage`
- `current_status`
- `workflow_outcome` (vocabulary §7)
- `review_cycles`: summary of each cycle (number, trigger, rework count, result)
- `rework_cycle_count`: within the current review cycle
- `confirmed_facts`
- `working_hypotheses`
- `assumptions`
- `open_questions`
- `unresolved_conflicts`
- `artifacts_created`
- `next_actions`
- `knowledge_refs`: with `knowledge_use` per item (vocabulary §8)
- `handover_updated_at`

A Working State entry may reference confirmed knowledge but must not silently redefine it.

## 9. Validation Request

Fields:
- `validation_request_id`
- `request_type` (vocabulary §8): `knowledge_change | impact_review`
- `subject_ref`
- `existing_knowledge_ref`
- `proposed_statement`
- `proposed_scope`
- `source_refs`
- `conflict_description`
- `business_impact`
- `decision_required`
- `requested_validator`
- `status` (vocabulary §8): `pending | approved | rejected | deferred`
- `impact_assessment_ref`: for `impact_review` requests, the Impact Assessment that raised it
- `decision_evidence`
- `decided_by`
- `decided_at`

## 10. Handover

A Handover must preserve:
- current objective and scope;
- current workflow stage;
- relevant confirmed knowledge references and revisions;
- sources consulted;
- analysis completed;
- decisions already made;
- assumptions and their status;
- open questions;
- unresolved conflicts;
- artifacts created;
- remaining work;
- recommended next action;
- human validation required.

A handover is a curated state snapshot, not a full transcript.

## 11. Conflict

A Conflict is an identified incompatibility or unresolved discrepancy between statements, rules, sources, or expected behavior.

Fields:
- `conflict_id`
- `subject`
- `statement_a`
- `statement_b`
- `scope_a`
- `scope_b`
- `source_refs`
- `conflict_type`
- `impact`
- `resolution_status` (vocabulary §8): `open | resolved | withdrawn`
- `validation_request_ref`

Do not label two statements contradictory until their scopes and conditions have been compared. Customer A and Customer B can legitimately have different rules.

## 12. Review Report

Produced by the Risk & Quality Reviewer for one specific report version.

Fields:
- `review_id`
- `analysis_ref` and `report_version` reviewed
- `review_number`: 1 for the initial review; 2 and 3 for re-reviews after rework cycles 1 and 2
- `review_cycle`: the cycle number this review belongs to
- `reviewer_outcome` (vocabulary §6)
- `findings`: each with `severity` (vocabulary §8), finding, evidence, affected section, recommended correction, and on re-review `prior_finding_status` (`resolved | unresolved`)
- `coverage`: business rules, dependencies, gaps, and scope, each `PASS | PARTIAL | FAIL`
- `remaining_human_decisions`

## 13. Impact Assessment

Produced by the Knowledge Steward whenever a knowledge item is added, modified, superseded, or rejected.

Fields:
- `impact_assessment_id`
- `trigger_type` (vocabulary §8): `added | modified | superseded | rejected`
- `trigger_ref`: the change-log entry, knowledge revision, or validation request that triggered it
- `affected_items`: each with
  - `affected_ref` (exact ID and revision)
  - `affected_record_type` (vocabulary §8): `business_rule | decision | dependency | requirement | analysis_artifact`
  - `impact_description`
  - `potentially_outdated`: `yes | no`
  - `action` (vocabulary §8): `none | flag_for_review | validation_request`
  - `validation_request_ref` when `action = validation_request`
- `no_impact_checked`: record types searched where nothing was affected, so an absence of impact is explicit
- `assessed_at`

Flags and impact-review requests are recorded in the Impact Assessment, in validation requests, and in the knowledge index's review-flag metadata. They are **never** written into the affected knowledge record itself. An affected confirmed item keeps its statement, scope, validation status, lifecycle status, and revision until an authorized decision changes it through the normal change lifecycle.

## 14. Identity and traceability

IDs should be stable, unique, human-readable where practical, and never reused for a different entity. References should point to exact records or revisions when available.

## 15. Integrity rules

- Never promote unverified information to confirmed knowledge automatically.
- Never discard prior confirmed revisions when a rule changes.
- Never broaden a scoped rule without explicit evidence and validation.
- Never represent an inference as a source statement.
- Never represent a proposed dependency as confirmed.
- Never claim a source was checked if it was not accessed.
- Never modify related confirmed knowledge as a side effect of another change. Impact produces flags and validation requests, not edits.
- Never assign a workflow outcome to a report version that has not been reviewed.
- Never open a review cycle except under the conditions in §7 "Review Cycle". The rework limit must not be bypassed by revising knowledge.
- Never apply another customer's knowledge as authoritative for the analysed customer (§7, "Knowledge use and cross-customer knowledge").
- Never give a `READY_*` workflow outcome while a pending validation request or open conflict materially affects the correctness of the analysis, or without an explicit, reviewed rationale that it does not (§7, "Pending matters and readiness").
- After a validation decision (approved, rejected, or deferred), every related validation request, conflict, and open question records a status consistent with that decision. No record may still show `open` or `pending` for a matter the decision settled.

## Revision history

| Version | Change |
|---|---|
| 1.0.0-demo | Baseline. |
| 1.1.0-demo | Enumerations now reference canonical-vocabulary.md. Report `review_status` replaced by `report_version`, `reviewer_outcome`, `review_history`, `rework_cycle_count`, and `workflow_outcome`. Defined material revision. Added Review Report (§12) and Impact Assessment (§13). Added `request_type` and `impact_assessment_ref` to Validation Request. Defined Conflict `resolution_status` values. Two integrity rules added. Former §12–13 renumbered to §14–15. |
| 1.2.0-demo | Review Cycle structure (§7): per-cycle provenance, two-rework limit within each cycle, and strict conditions for opening a new cycle. Added `revision_nature` to Knowledge Item, `review_cycle` to Review Report, and `review_cycles` to Working State. Two integrity rules added: no bypassing the rework limit; governance records consistent after a decision. |
| 1.2.1-demo | Clarifications in §7. `knowledge_use` on each referenced knowledge item, and the cross-customer rule: another customer's knowledge is never authoritative; contextual use never triggers reassessment; comparative or excluded use requires reassessment after a substantive change. Condition 3 now covers reasoning, assumptions, and evidence, even when the conclusion is unchanged. New "Pending matters and readiness" subsection: potential vs. confirmed substantive impact; pending impact reviews are recorded as unresolved dependencies or limitations and never open a cycle; no `READY_*` outcome while a pending matter materially affects correctness. Report field `unresolved_dependencies_and_limitations`. Two integrity rules added. |
