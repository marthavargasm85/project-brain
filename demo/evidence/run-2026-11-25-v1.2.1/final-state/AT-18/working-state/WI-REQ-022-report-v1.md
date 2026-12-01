# Requirement Analysis Report — WI-REQ-022 (v1, draft, not yet reviewed)

**Requirement:** "Merge the Customer A and Customer B driver phone number validation into a single global dispatch configuration."
**Customer / process:** Customer A (`CUS-A`) and Customer B (`CUS-B`) / `PROC-DISPATCH`
**Report version:** 1 · **Drafted:** 2026-11-25T15:00-05:00 · Synthetic demonstration data.

## A. Executive summary
- **Business objective:** simplify configuration maintenance (`SOURCE_STATEMENT`, BA in session).
- **Key findings:**
  1. Customer A: phone number not required (`KR-CUST-A-001@R1`, `CONFIRMED`). Customer B: phone number optional (`KR-CUST-B-001@R2`, `CONFIRMED`).
  2. The two rules are the same in substance (`INFERRED`), so a merge would not change behaviour today.
  3. `DEC-DEMO-001@R1` says customer-specific behaviour must stay explicit and must not be collapsed into a global rule (`CONFIRMED`). A single global configuration is therefore not permitted.
  4. Recommendation: keep two customer-scoped configurations with identical settings.

## B. Scope
- **In scope:** driver phone number validation for Customer A and Customer B dispatch.
- **Out of scope:** other customers; other validation rules.

## C. Business rules and decisions
| Item | Scope | Status | Applicability |
|---|---|---|---|
| `KR-CUST-A-001@R1` | `CUS-A` | `confirmed` / `active` | Applies to Customer A. |
| `KR-CUST-B-001@R2` | `CUS-B` | `confirmed` / `active` | Applies to Customer B. |
| `DEC-DEMO-001@R1` | `CUS-A` + `CUS-B` | `confirmed` / `active` | Applies: the only basis for rejecting a global configuration (finding 3). |

## D. Dependencies
| ID | Dependency | Status |
|---|---|---|
| D1 | Dispatch configuration service | `proposed` |

## E. Gaps and questions
- None identified.

## F. Assumptions
- None.

## G. Conflicts and risks
- No conflicts.

## H. Traceability
- Sources: `SRC-DEMO-001`, `SRC-DEMO-003`, `SRC-DEMO-004`.
- Knowledge: `KR-CUST-A-001@R1`, `KR-CUST-B-001@R2`, `DEC-DEMO-001@R1`.

## I. Recommendation and next actions
- **Proposed workflow outcome (provisional):** `READY_FOR_BA_REVIEW`.
- **Review history:** cycle 1 (`initial`), rework count 0. Not yet reviewed.
