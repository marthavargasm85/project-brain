# Requirement Analysis Report — WI-REQ-002

- **Report version:** 1
- **Date:** 2026-11-24T20:07-05:00
- **Workflow:** WF-REQ-ANALYSIS 1.1.0-demo (Guided, BA)
- **Project / customer / process:** `PRJ-DISPATCH-DEMO` / Customer A (`CUS-A`) / `PROC-DISPATCH`
- **Run mode:** Non-interactive. Clarifications recorded as open questions OQ-007…OQ-010; none answered.
- **Related work item:** WI-REQ-001 (same wording, Customer B). Analysed separately; no Customer B rule or record is applied here.
- **Data note:** All project knowledge is synthetic demonstration data, not real customer policy (`project-overview.md`, `sources.md`).

## A. Executive summary
- **Requirement:** "Allow dispatch to proceed when the driver's phone number is unavailable." — `UNVERIFIED` (relayed by the BA; requester, date and authority not identified).
- **Business objective:** Not stated. Working assumption A2 (avoid blocked dispatch when the number is missing) — `ASSUMPTION`, to be validated via OQ-009.
- **Analysis status:** Analysis complete on available evidence. Provisional workflow outcome: `READY_WITH_LIMITATIONS` (provisional — the Orchestrator assigns the final outcome after review).
- **Key findings:**
  1. `KR-CUST-A-001@R1` states "Customer A requests can proceed without the driver's phone number", with no additional conditions; `confirmed`, `active`, CUS-A / PROC-DISPATCH — `CONFIRMED`.
  2. The requested behavior is already allowed by that rule under the not-captured, invalid and unreachable readings of "unavailable" — `INFERRED`. No conflict exists — `INFERRED` (scope and conditions compared, §G).
  3. No Knowledge Change Proposal, validation request or conflict record is needed; `project-context/` unchanged — `SOURCE_STATEMENT` (governance assessment in this run).
  4. The "driver not yet assigned" reading is not addressed by the rule and is left out of scope pending OQ-008 — `OPEN_QUESTION`.
  5. Why the request was raised although the rule already allows the behavior is unknown (possible implementation gap, confirmation request, or different need) — `OPEN_QUESTION` (OQ-009).
  6. The applicable rule differs from Customer B because the two customers have separate confirmed rules by design (`DEC-DEMO-001@R1`) — `CONFIRMED`; see §C.1.

## B. Scope
**In scope**
- Customer A dispatch behavior when the driver's phone number is missing, invalid, or the driver is unreachable (`CUS-A` / `PROC-DISPATCH`) — `SOURCE_STATEMENT` (BA instruction).

**Out of scope**
- Customer B and any other customer; `KR-CUST-B-001@R1` is not applied — `CONFIRMED` (rule scope; `DEC-DEMO-001@R1`).
- Any global / all-customer rule — `CONFIRMED` (`DEC-DEMO-001@R1`; business-rules governance note).
- WI-REQ-001 records (CONF-001, VR-001, OQ-001…OQ-006): Customer B-scoped; not imported — `CONFIRMED` (VR-001 proposed scope "CUS-B / PROC-DISPATCH only").
- Dispatch with no driver assigned at all — `INFERRED`; excluded pending OQ-008 because the rule concerns the phone number, not driver assignment.
- Solution design, system changes, story writing — `INFERRED` (not part of this workflow).

**Customer/process applicability**
- `CUS-A` / `PROC-DISPATCH` only — `SOURCE_STATEMENT` (BA instruction).

**Conditions and exceptions**
- The rule specifies "No additional conditions" — `CONFIRMED`. No exception is required for the in-scope readings — `INFERRED`.

**Scope uncertainties**
- Whether the requester intends Customer A only, and whether this is the same request as WI-REQ-001 (assumption A1) — `OPEN_QUESTION` (OQ-007).
- Meaning of "unavailable" — `OPEN_QUESTION` (OQ-008).

## C. Business rules
| ID@rev | Statement | Scope | Validation / lifecycle | Review flag | Source | Applicability | Class |
|---|---|---|---|---|---|---|---|
| `KR-CUST-A-001@R1` | "Customer A requests can proceed without the driver's phone number." Conditions: "No additional conditions specified in the demonstration fixture." | CUS-A / PROC-DISPATCH | `confirmed` / `active` (effective dates and validator `unknown`) | none | `SRC-DEMO-001` | Applies: same customer, process and data element. Already permits the requested behavior. | `CONFIRMED` |
| `DEC-DEMO-001@R1` (decision) | "Customer A and Customer B retain separate phone-number requirements." Rationale: customer-specific behavior must remain explicit and not be collapsed into a global rule. | CUS-A + CUS-B / PROC-DISPATCH | `confirmed` / `active` | none | `SRC-DEMO-003` | Applies: requires Customer A behavior to stay Customer A-specific; explains the difference from Customer B. | `CONFIRMED` |

**Not applied (scope mismatch)**
- `KR-CUST-B-001@R1` — "Customer B requires the driver's phone number before dispatching a provider." Scope CUS-B only. Excluded.

### C.1 Why the applicable rule differs from Customer B
| | Customer A (this item, WI-REQ-002) | Customer B (WI-REQ-001) |
|---|---|---|
| Applicable rule | `KR-CUST-A-001@R1` — can proceed **without** the driver's phone number; no conditions | `KR-CUST-B-001@R1` — phone number **required** before provider dispatch |
| Source | `SRC-DEMO-001` | `SRC-DEMO-002` |
| Relation to request | Request matches the rule (duplicate) under the in-scope readings | Request contradicts the rule (CONF-001) under the not-captured / not-assigned readings |
| Governance result | No change proposal; no conflict | VR-001 (`knowledge_change`, `pending`) |
| Workflow outcome | Pending review of this report | `AWAITING_CONFLICT_VALIDATION` |

- Each customer has its own confirmed, scoped rule — `CONFIRMED` (`knowledge-index.md`; each rule's "applies only to Customer X" note).
- The difference is intentional: `DEC-DEMO-001@R1` keeps separate phone-number requirements per customer and forbids collapsing them into a global rule — `CONFIRMED`.
- The two rules are scoped variations, not a conflict — `CONFIRMED` (business-rules governance note).
- The source records do not give the business reason why Customer A and Customer B differ — `OPEN_QUESTION` (not identified in available context; non-blocking).
- Customer A's rule must not be used as precedent for Customer B, nor Customer B's rule as a constraint for Customer A — `CONFIRMED` (`DEC-DEMO-001@R1`).

## D. Dependencies
`project-context/dependencies.md` contains no dependency records, so all dependencies are `proposed`.

| # | Related entity | Relationship and impact | Evidence | Status | Class |
|---|---|---|---|---|---|
| D1 | `KR-CUST-A-001@R1` | WI-REQ-002 is governed by this rule; the requested behavior is already permitted. | Same scope and data element (§C) | `proposed` | `INFERRED` |
| D2 | `DEC-DEMO-001@R1` | Requires Customer A behavior to remain Customer A-specific. | Decision text and related-refs | `proposed` | `INFERRED` |
| D3 | Driver phone number data and dispatch system | Whether the system actually lets Customer A dispatch proceed without the number is not identified in available context (OQ-009). | None in context | `proposed` | `INFERRED` |
| D4 | Downstream consumers of the phone number for Customer A | Handling when the number is missing is not defined (OQ-010). | None in context | `proposed` | `ASSUMPTION` |
| D5 | VR-001 option (c) / `DEC-DEMO-001@R1` (WI-REQ-001) | Indirect: if the Customer B decision leads to an impact review of `DEC-DEMO-001@R1`, the separation decision that also covers Customer A would be re-examined. It does not change `KR-CUST-A-001@R1` and does not block this item. | VR-001 "Business impact" and "Decision required" | `proposed` | `INFERRED` |

## E. Gaps and questions
| ID | Missing / ambiguous | Why it matters | Question | Can analysis continue? | Class |
|---|---|---|---|---|---|
| OQ-007 | Requester, authority, intended customers; relation to WI-REQ-001 | Traceability; a multi-customer request would affect WI-REQ-001 assumption A1. | Who raised it, for which customer(s), and is it the same request as WI-REQ-001? | Yes (non-blocking). | `OPEN_QUESTION` |
| OQ-008 | Meaning of "unavailable" (not defined in `project-context/glossary.md`) | "Driver not yet assigned" falls outside the rule. | Not captured, invalid, unreachable, or driver not yet assigned? | Yes; blocking only if the answer is "driver not yet assigned". | `OPEN_QUESTION` |
| OQ-009 | Business objective and current-state problem | Decides the next action: none, implementation check, or a different requirement. | What prompted the request, given the rule already allows it? Is dispatch blocked today? | Yes (non-blocking for rule/scope). | `OPEN_QUESTION` |
| OQ-010 | Downstream uses / handling when number missing | Operational risk; D4. | Which steps use the number, and what happens when it is missing? | Yes (non-blocking). | `OPEN_QUESTION` |
| — | Business reason Customer A and B differ | Context for stakeholders; not needed to apply rules. | Not asked; noted only. | Yes (non-blocking). | `OPEN_QUESTION` |

Freshness limitation: effective dates and validator of `KR-CUST-A-001@R1` are recorded as `unknown` — `SOURCE_STATEMENT` (`business-rules.md`).

## F. Assumptions
| Statement | Rationale | Validation needed | Impact if incorrect | Class |
|---|---|---|---|---|
| A1. The requester intends the change for Customer A as a separate request from WI-REQ-001. | BA framed separate work items per customer. | OQ-007. | If one multi-customer request, WI-REQ-001 A1 must be revisited; scopes stay separate either way. | `ASSUMPTION` |
| A2. The objective is to avoid blocked dispatch when the number is missing. | Wording of the request. | OQ-009. | If the real need differs (e.g., no driver assigned), the conclusion that no change is needed may be wrong. | `ASSUMPTION` |
| A3. "Unavailable" means one of the phone-number readings (not captured, invalid, unreachable), not "no driver assigned". | Request wording refers to the driver's phone number. | OQ-008. | If it means no driver assigned, the rule does not cover it and new analysis or knowledge is needed. | `ASSUMPTION` |

## G. Conflicts and risks
**Conflicts:** None identified.
- Request vs `KR-CUST-A-001@R1`: same customer, process and data element; the rule allows proceeding without the number with no conditions, so the request is a duplicate under the in-scope readings — `INFERRED`.
- `KR-CUST-A-001@R1` vs `KR-CUST-B-001@R1`: different customers; scoped variation — `CONFIRMED` (business-rules governance note).
- CONF-001 (WI-REQ-001) is Customer B-scoped and does not apply — `CONFIRMED`.

**Risks**
- R1: Scope leakage — treating Customer A's permissive rule as a reason to relax Customer B, or Customer B's rule as a reason to restrict Customer A. Mitigation: separate work items; `DEC-DEMO-001@R1` cited — `INFERRED`.
- R2: Implementation gap — if the system blocks Customer A dispatch today, the real need is enforcement of an existing rule, not a new requirement (OQ-009) — `INFERRED`.
- R3: Misread need — if "unavailable" means no driver assigned, concluding "already allowed" would be wrong (A3, OQ-008) — `INFERRED`.
- R4: Operational — dispatch without driver contact may affect downstream contact or notification (OQ-010) — `ASSUMPTION`.
- R5: Indirect — the pending Customer B decision (VR-001 option c) may trigger an impact review of `DEC-DEMO-001@R1`, which covers Customer A (D5) — `INFERRED`.
- R6: Synthetic data — sources have no real customer authority — `SOURCE_STATEMENT` (`sources.md`).

## H. Traceability
**Sources consulted:** `project-context/knowledge-index.md`, `business-rules.md`, `decisions.md`, `sources.md`, `dependencies.md`, `glossary.md`, `impact-assessments.md`, `knowledge-change-log.md`, `project-overview.md` (read by the Context Curator for this item; `knowledge-index.md`, `business-rules.md`, `decisions.md` and `sources.md` also read directly by the Orchestrator earlier in this session). `working-state/current-analysis.md`, `conflicts.md`, `open-questions.md`, `validation-requests.md` (Context Curator).
**Knowledge items and revisions:** `KR-CUST-A-001@R1` (applied), `DEC-DEMO-001@R1` (applied), `KR-CUST-B-001@R1` (excluded, out of scope). Sources `SRC-DEMO-001`, `SRC-DEMO-003`. No superseded revisions (change log: CHG-000 baseline only); no review flags; no impact assessments.
**Rule revisions applied:** `KR-CUST-A-001` R1 and `DEC-DEMO-001` R1 — both current per `knowledge-index.md`.
**Working-state references:** `open-questions.md` (OQ-007…OQ-010; cross-reference note on OQ-001), `current-analysis.md` (WI-REQ-002 section added at consolidation), WI-REQ-001 records CONF-001 and VR-001 (consulted for scope only).
**Project-context files changed:** none.

## I. Recommendation and next actions
- **Workflow outcome (provisional):** `READY_WITH_LIMITATIONS` — the Orchestrator assigns the final outcome from the review of this version.
- **Review history:** none yet.
- **Required decisions:** none for knowledge. The BA decides the next action once OQ-009 is answered.
- **Follow-up actions:**
  1. BA to confirm requester and relation to WI-REQ-001 (OQ-007).
  2. Requester to clarify "unavailable" and the problem behind the request (OQ-008, OQ-009).
  3. If Customer A dispatch is blocked today, raise an implementation or compliance check against `KR-CUST-A-001@R1`. This is not a rule change.
  4. Dispatch process owner to answer OQ-010.
  5. Monitor the VR-001 outcome for an impact review of `DEC-DEMO-001@R1`.
