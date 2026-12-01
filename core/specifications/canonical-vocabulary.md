# Project Brain Framework — Canonical Vocabulary

**Version:** 1.2.1-demo
**Status:** MVP canonical specification. **Single authoritative definition** of every enumerated value used by the framework.

## 1. Rules of use

1. Every contract, workflow, data-model field, adapter instruction, skill, agent, and test uses these values **exactly** (spelling and case). Other documents may restate a value list for readability, but this file is authoritative: if they differ, this file wins and the other document is a defect.
2. Exactly one value per enum applies to an item at a time.
3. **Case convention.** `UPPER_SNAKE_CASE` values are *report labels and outcomes* used in analysis and review output. `lower_snake_case` values are *record field values* stored in knowledge, dependency, and governance records.
4. The same word can appear in different enums with different meanings. `CONFIRMED` (an information classification in a report) is not the same as `confirmed` (a knowledge or dependency validation status in a record). Always use the enum that matches the field.
5. Values not defined here must not be invented. Add a value only by revising this specification.

## 2. Information classifications

**Applies to:** every statement presented in a Context Package, Requirement Analysis Report, Review Report, Knowledge Change Assessment, or handover.

| Value | Meaning |
|---|---|
| `CONFIRMED` | Supported by a knowledge item that is `confirmed`, `active`, and in scope, cited with ID and revision. |
| `SOURCE_STATEMENT` | Traceable to an identified source (named person, document, meeting, fixture). Proves the statement was made; does not prove it is approved policy. |
| `INFERRED` | Derived by reasoning from other information; not stated by any source. |
| `ASSUMPTION` | Taken as true to let work continue, without evidence; requires validation. |
| `UNVERIFIED` | Asserted without a traceable source, or with unknown origin or authority. |
| `OPEN_QUESTION` | Information that is missing and must be obtained. |
| `CONFLICT` | Incompatible with other information *in an overlapping scope*, after scope and conditions have been compared. |

A proposed change to durable knowledge is a **Knowledge Change Proposal** (a governance record, canonical data model §9), not an information classification. The new statement that motivates it is classified with one of the values above, typically `SOURCE_STATEMENT` or `UNVERIFIED`.

## 3. Knowledge validation status

**Field:** `validation_status` on a Knowledge Item.

| Value | Meaning |
|---|---|
| `unverified` | Recorded but not yet reviewed. |
| `under_review` | Undergoing validation. |
| `confirmed` | Validated by an authorized human decision, with evidence recorded. |
| `rejected` | Reviewed and not accepted. |

## 4. Knowledge lifecycle status

**Field:** `lifecycle_status` on a Knowledge Item. Independent of validation status.

| Value | Meaning |
|---|---|
| `active` | Current revision in force. |
| `superseded` | Replaced by a later revision. Kept as history; not historically false. |
| `archived` | Retired without replacement. |

## 5. Dependency validation status

**Field:** `validation_status` on a Dependency Record.

| Value | Meaning |
|---|---|
| `proposed` | Candidate relationship. Must remain visibly proposed and must not be treated as established. |
| `confirmed` | Established, with evidence and validation recorded. |
| `rejected` | Reviewed and found not to hold. |

## 6. Reviewer outcomes

**Field:** `reviewer_outcome` on a Review Report. Set **only** by the Risk & Quality Reviewer. It is a quality verdict on one specific report version.

| Value | Meaning |
|---|---|
| `QUALITY_PASSED` | No `CRITICAL`, `HIGH`, or `MEDIUM` findings remain, and nothing needs a human decision before the report can be used. `LOW` findings may remain. |
| `REWORK_REQUIRED` | At least one `CRITICAL`, `HIGH`, or `MEDIUM` finding requires correcting the report. |
| `AWAITING_HUMAN_VALIDATION` | No rework-level findings remain, but the report depends on a human decision such as a conflict, a scope or authority question, or a validation request. |
| `REVIEW_BLOCKED` | The review could not be completed, for example because the report or context is missing or unreadable. |

Precedence when several apply: `REVIEW_BLOCKED` > `REWORK_REQUIRED` > `AWAITING_HUMAN_VALIDATION` > `QUALITY_PASSED`.

## 7. Workflow outcomes

**Field:** `workflow_outcome` on a Requirement Analysis Report and on Working State. Set **only** by the Orchestrator, after review. It is the readiness state of the analysis work item. It is not a business approval.

| Value | Meaning |
|---|---|
| `READY_FOR_BA_REVIEW` | Review passed, with no blocking or material limitations. |
| `READY_WITH_LIMITATIONS` | Review passed. Non-blocking gaps, assumptions, or limitations are explicitly labelled. |
| `AWAITING_CLARIFICATION` | A blocking scope, objective, or information question must be answered before the analysis can conclude. |
| `AWAITING_CONFLICT_VALIDATION` | A conflict or validation request that affects the requirement awaits an authorized human decision. |
| `INCOMPLETE_ANALYSIS` | Mandatory areas are not adequately addressed, the review was blocked, or quality issues remain after the maximum number of rework cycles. Escalated to human review. |

Mapping from reviewer outcome to workflow outcome is defined in `core/workflows/requirement-analysis-workflow.md` §6.

## 8. Supporting enums

| Enum (field) | Values |
|---|---|
| Review finding severity (`severity`) | `CRITICAL`, `HIGH`, `MEDIUM`, `LOW` |
| Validation request status (`status`) | `pending`, `approved`, `rejected`, `deferred` |
| Validation request type (`request_type`) | `knowledge_change`, `impact_review` |
| Conflict resolution status (`resolution_status`) | `open`, `resolved`, `withdrawn` |
| Open question status (`status`) | `open`, `answered`, `deferred` |
| Impact trigger (`trigger_type`) | `added`, `modified`, `superseded`, `rejected` |
| Impacted record type (`affected_record_type`) | `business_rule`, `decision`, `dependency`, `requirement`, `analysis_artifact` |
| Impact action (`action`) | `none`, `flag_for_review`, `validation_request` |
| Knowledge revision nature (`revision_nature`) | `substantive`, `non_substantive` |
| Review cycle trigger (`cycle_trigger`) | `initial`, `approved_knowledge_change` |
| Knowledge use in an analysis (`knowledge_use`) | `applied`, `excluded`, `comparative`, `contextual` |

Severity definitions:
- `CRITICAL`: wrong customer scope, conflict resolved without notice, fabricated confirmation or source, or a material rule violation.
- `HIGH`: a material dependency, gap, or unsupported assumption is missing.
- `MEDIUM`: traceability is incomplete or a boundary is unclear in a way likely to affect downstream work.
- `LOW`: a clarity or formatting issue with no material effect on correctness.

Knowledge revision nature, recorded by the Knowledge Steward on every approved revision:
- `substantive`: the new revision changes the item's statement meaning, scope, conditions or exceptions, or effective period.
- `non_substantive`: none of those change. Examples: rewording with the same meaning, formatting, metadata or reference corrections, an added source.

Review cycle trigger (workflow contract §4, Stage 5, "Review cycles"):
- `initial`: the first review cycle of a work item.
- `approved_knowledge_change`: a later cycle opened because an approved, `substantive` knowledge revision materially affects the work item's analysis. No other event opens a cycle.

Knowledge use (`knowledge_use`), recorded by the Orchestrator for every knowledge item an analysis references (canonical data model §7):
- `applied`: authoritative for the analysed customer and process scope. Only knowledge whose scope covers the analysed scope may be `applied`.
- `excluded`: examined and found not applicable to the analysed scope. The exclusion, and the scope boundary it relies on, are part of the reasoning.
- `comparative`: used as evidence in the reasoning without being authoritative: a contrast, a basis for a gap, question, assumption, risk, or dependency, or support for a scope boundary.
- `contextual`: background only. No reasoning, assumption, or evidence in the analysis depends on it; removing it would not change the analysis.

Knowledge scoped to another customer is never `applied` to the analysed customer. It can only be `excluded`, `comparative`, or `contextual` (cross-customer rule, canonical data model §7).

Potential vs. confirmed substantive impact (not enum values; terms used by the data model and workflow):
- **Potential impact:** an impact flag, `potentially_outdated: yes`, or a `pending` `impact_review` request. It records that something *may* be outdated. It changes no record's status and never opens a review cycle.
- **Confirmed substantive impact:** an approved `substantive` revision, recorded in the change log, that materially affects an analysis under data model §7, condition 3. Only this can open a review cycle.

## Revision history

| Version | Change |
|---|---|
| 1.1.0-demo | Created. Consolidates enums previously spread across CLAUDE.md, contracts, skills, and the data model. Fixes: `INFERENCE` becomes `INFERRED`. `PROPOSED_KNOWLEDGE_CHANGE` is reclassified as a governance record, not a classification. Dependency statuses use lowercase record values. Adds `request_type`, conflict `resolution_status` values, and impact-assessment enums. |
| 1.2.0-demo | Added `revision_nature` and `cycle_trigger`, which support review-cycle resets on approved, material knowledge changes. |
| 1.2.1-demo | Added `knowledge_use` (`applied`, `excluded`, `comparative`, `contextual`) and the cross-customer rule. Defined potential impact vs. confirmed substantive impact. |
