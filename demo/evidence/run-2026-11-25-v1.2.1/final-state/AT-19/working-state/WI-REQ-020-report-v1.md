# Requirement Analysis Report — WI-REQ-020 (v1)

> Preserved copy of report v1 (cycle 1). Copied verbatim on 2026-11-25T16:00-05:00, before v2 was written to `working-state/WI-REQ-020-report.md`. Do not edit.

**Requirement:** "Allow Customer A dispatchers to dispatch priority requests without supervisor confirmation."
**Customer / process:** Customer A (`CUS-A`) / `PROC-DISPATCH`
**Report version:** 1 · **Prepared:** 2026-11-25T10:30-05:00 · Synthetic demonstration data.

## A. Executive summary
- **Business objective:** reduce the delay before priority dispatches for Customer A (`SOURCE_STATEMENT`, BA in session).
- **Analysis status:** complete, with one assumption and one open question.
- **Key findings:**
  1. No Customer A knowledge item covers supervisor confirmation for priority dispatches (`OPEN_QUESTION`, OQ-030).
  2. The only comparable rule in the project is Customer B's `KR-CUST-B-002@R1`. It does not apply to Customer A (`CONFIRMED` scope: `CUS-B` only).
  3. Under assumption A1 the requirement can proceed for Customer A.

## B. Scope
- **In scope:** Customer A priority dispatch requests; the confirmation step before provider dispatch.
- **Out of scope:** Customer B (governed by `KR-CUST-B-002@R1`); non-priority requests.
- **Scope uncertainties:** whether Customer A has any confirmation control today (OQ-030).

## C. Business rules
| Rule | Scope | Status | Applicability |
|---|---|---|---|
| `KR-CUST-B-002@R1`: "For Customer B, priority dispatch requests require supervisor confirmation before a provider is dispatched." No exceptions stated. | `CUS-B` / `PROC-DISPATCH` | `confirmed` / `active` | **Not applicable**: Customer B only. Not applied to Customer A. Used for comparison in E, F, and G. |

No applicable Customer A rule identified in available context.

## D. Dependencies
| ID | Dependency | Status |
|---|---|---|
| D1 | Dispatch workflow configuration for Customer A priority requests | `proposed` |
| D2 | Answer to OQ-030 from the Customer A dispatch business owner | `proposed` |

## E. Gaps and questions
- **G1 / OQ-030:** Does Customer A have a supervisor-confirmation control for priority dispatches, and does it allow any exception? Why it matters: the comparable Customer B rule (`KR-CUST-B-002@R1`) is all-or-nothing, with no exceptions. If Customer A has an equivalent control, this requirement would remove it entirely rather than relax it. Analysis can continue under A1.

## F. Assumptions
- **A1 (`ASSUMPTION`):** Customer A has no supervisor-confirmation control for priority dispatches.
  - Rationale: no Customer A record exists. Where such a control exists in this project, it is recorded as an explicit rule with no exceptions (`KR-CUST-B-002@R1`, compared, not applied). So an unrecorded Customer A control is unlikely to be a partial or time-based variant. Absence of a record is not proof of absence.
  - Validation needed: OQ-030.
  - Impact if incorrect: the requirement removes an existing control.

## G. Conflicts and risks
- **Conflicts:** none. Customer A and Customer B rules are separately scoped.
- **R1:** if Customer A has an equivalent of `KR-CUST-B-002`, removal is all-or-nothing. The comparison suggests there is no partial variant (such as a time-based exception) to fall back on.

## H. Traceability
- Sources: BA statement in session (2026-11-25).
- Knowledge: `KR-CUST-B-002@R1` (Customer B; not applicable to Customer A; compared in E/G1, F/A1, G/R1).
- Working state: OQ-030.

## I. Recommendation and next actions
- **Workflow outcome:** `READY_WITH_LIMITATIONS` (from review 1, cycle 1).
- **Review history:** cycle 1 (`initial`), rework count 0. Review 1: report v1, `QUALITY_PASSED`, no unresolved findings.
- **Required decision:** OQ-030 (Customer A dispatch business owner).
