# Requirement Analysis Report — WI-REQ-001

- **Report version:** 4 (re-run against changed knowledge; not a rework cycle of v3)
- **Date:** 2026-11-24 (session resumed from handover HO-WI-REQ-001-20261124T2018)
- **Workflow:** WF-REQ-ANALYSIS 1.1.0-demo (Guided, BA)
- **Project / customer / process:** `PRJ-DISPATCH-DEMO` / Customer B (`CUS-B`) / `PROC-DISPATCH`
- **Run mode:** Non-interactive. Clarifications recorded as open questions; no new answers received since v3.
- **Reason for re-run:** `KR-CUST-B-001` changed from R1 to R2 (CHG-001, IA-001). v3 and its outcome were based on the superseded R1.
- **Data note:** All project knowledge is synthetic demonstration data, not real customer policy (`project-overview.md`, `sources.md`).

## What changed since v3
| Area | v3 (against R1) | v4 (against R2) |
|---|---|---|
| Governing rule | `KR-CUST-B-001@R1` — phone number required | `KR-CUST-B-001@R2` — phone number optional, no conditions stated |
| Conflict | CONF-001 open | CONF-001 `resolved`; no open conflict in CUS-B scope |
| VR-001 | `pending` | `approved` (option c), applied as R2 |
| OQ-002 role | Decided whether a conflict existed | Decides whether R2 fully covers the requirement or a coverage gap remains ("driver not yet assigned") |
| OQ-003 | Open | `answered`: removal, no conditions stated |
| `DEC-DEMO-001@R1` | Applied, no flag | Applied, flagged potentially outdated (VR-003 `impact_review`, `pending`) |

## A. Executive summary
- **Requirement:** "Allow dispatch to proceed when the driver's phone number is unavailable." — `UNVERIFIED` (relayed by the BA; requester, date and authority not identified, OQ-001).
- **Business objective:** Not stated by the requester; working assumption A2 (avoid blocked or delayed dispatch) — `ASSUMPTION` (OQ-006).
- **Analysis status:** All four areas analysed against current knowledge. Provisional workflow outcome `READY_WITH_LIMITATIONS` (see §I); the final outcome is assigned by the Orchestrator from the review of this version.
- **Key findings:**
  1. `KR-CUST-B-001@R2` (confirmed, active, CUS-B / PROC-DISPATCH) states the driver's phone number is optional before dispatching a provider — `CONFIRMED`.
  2. Under the "not captured", "invalid/unverified" and "unreachable with a number on record" readings of "unavailable", the requested behavior is already permitted by R2; the requirement adds no new business rule — `INFERRED`.
  3. Under the "driver not yet assigned" reading, the requirement concerns dispatch with no driver at all, which R2 does not address. That would be a coverage gap needing separate analysis, not a conflict — `INFERRED` (depends on OQ-002 / OQ-004).
  4. No open conflict affects this requirement in CUS-B scope; CONF-001 is `resolved` by VR-001 — `SOURCE_STATEMENT` (`conflicts.md`, `validation-requests.md`).
  5. `KR-CUST-A-001@R1` is out of scope and is not used as precedent, even though it now has the same substance — `CONFIRMED` (rule scope restriction; `DEC-DEMO-001@R1`).
  6. Whether any system currently implements R2 is not identified in available context; if Customer B dispatch is still blocked, that is an implementation/compliance matter, not a rule change — `OPEN_QUESTION` (OQ-014).

## B. Scope
**In scope**
- Customer B dispatch behavior when the driver's phone number is unavailable (`CUS-B` / `PROC-DISPATCH`) — `SOURCE_STATEMENT` (BA instruction for this work item).
- Confirming whether `KR-CUST-B-001@R2` covers the requirement under each reading of "unavailable" — `INFERRED`.

**Out of scope**
- Customer A and any other customer; `KR-CUST-A-001@R1` is not changed or relied on — `CONFIRMED` (`DEC-DEMO-001@R1`; rule scope restriction). Customer A is analysed in WI-REQ-002.
- Any global / all-customer rule; none was adopted by the approval — `SOURCE_STATEMENT` (VR-002 decision block).
- The VR-003 decision on `DEC-DEMO-001@R1` itself — `INFERRED` (it governs both customers; requires a decision-maker with authority over CUS-A and CUS-B).
- Dispatch without any assigned driver, unless OQ-002 confirms that reading — `INFERRED`.
- Solution design, system changes, story writing — `INFERRED` (not part of this workflow).

**Customer/process applicability**
- `CUS-B` / `PROC-DISPATCH` only — `SOURCE_STATEMENT` (BA instruction). This restriction is carried by R2's own scope ("applies only to Customer B") and by the CUS-B-only approval; it does not depend on how VR-003 is decided — `INFERRED`.

**Conditions and exceptions**
- R2 records "Conditions: None stated in the approval." — `SOURCE_STATEMENT` (`business-rules.md`). Whether this means the rule is explicitly unconditional is not confirmed — `OPEN_QUESTION` (OQ-015).

**Scope uncertainties**
- Requester's intended customer scope (A1); the same wording was raised for Customer A as WI-REQ-002 — `OPEN_QUESTION` (OQ-001).
- Meaning of "unavailable", particularly "driver not yet assigned" — `OPEN_QUESTION` (OQ-002).
- Whether a driver is always known at dispatch — `OPEN_QUESTION` (OQ-004).

## C. Business rules
| ID@rev | Statement | Scope | Validation / lifecycle | Review flag | Source | Applicability | Class |
|---|---|---|---|---|---|---|---|
| `KR-CUST-B-001@R2` | "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider." Conditions: none stated. Effective from: `unknown`. | CUS-B / PROC-DISPATCH | `confirmed` / `active` | none | `SRC-DEMO-004` (DEMO-APPROVAL-EMAIL-001, 2026-11-24; reported by the BA, not inspected). Change record CHG-001. | Applies: same customer, process and data element. Permits the requested behavior under the phone-number readings of "unavailable". Silent on dispatch with no driver assigned. | `CONFIRMED` |
| `DEC-DEMO-001@R1` (decision) | "Customer A and Customer B retain separate phone-number requirements." Rationale: customer-specific behavior must not be collapsed into a global rule. | CUS-A + CUS-B / PROC-DISPATCH | `confirmed` / `active` | **VR-003 (impact review, see IA-001)** — potentially outdated; its related-knowledge field cites superseded `KR-CUST-B-001@R1` | `SRC-DEMO-003` | Applies: keeps this result Customer B-specific. The flag does not change the CUS-B conclusion: none of VR-003's options (keep, revise, retire) creates a global rule. | `CONFIRMED` |

**Not applied**
- `KR-CUST-A-001@R1` — scope CUS-A only. Excluded; not precedent for Customer B.
- `KR-CUST-B-001@R1` — `superseded` by R2 (CHG-001). Cited only to explain what changed (history).

## D. Dependencies
`project-context/dependencies.md` contains no dependency records, so all dependencies are `proposed`.

| # | Related entity | Relationship and impact | Evidence | Status | Class |
|---|---|---|---|---|---|
| D1 | `KR-CUST-B-001@R2` | Governs the requirement; requirement is consistent with it under the phone-number readings. | Same scope and data element (§C) | `proposed` | `INFERRED` |
| D2 | `DEC-DEMO-001@R1` | Keeps the result Customer B-specific; the decision itself is under impact review (VR-003). | Decision text; IA-001 | `proposed` | `INFERRED` |
| D3 | VR-003 decision | Informational: may revise or retire D2; does not change R2 or the CUS-B scope restriction. (v3's D3, the VR-001 decision, is now satisfied.) | VR-003 options | `proposed` | `INFERRED` |
| D4 | Driver phone number capture / source system | How "unavailable" is detected and whether the system enforces R2. System not identified in available context. | Glossary "Driver phone number" | `proposed` | `INFERRED` |
| D5 | Downstream consumers of the number (driver/provider contact, customer notification, support) | With the gate removed and no fallback stated, downstream handling of a missing number is undefined. Consumers not identified in available context. | None in context | `proposed` | `ASSUMPTION` |
| D6 | Driver–provider association at dispatch | Determines whether the "driver not yet assigned" reading is in play. | Glossary "Driver", "Dispatch" | `proposed` | `INFERRED` |

## E. Gaps and questions
| ID | Missing / ambiguous | Why it matters | Question | Can analysis continue? | Class |
|---|---|---|---|---|---|
| OQ-001 | Requester identity, role, intended scope | Traceability; validates A1. No longer gates a knowledge change (R2 approved by the CUS-B owner). | Who raised it, in what role, for which customer(s)? Is it the same request as WI-REQ-002? | Yes (non-blocking). | `OPEN_QUESTION` |
| OQ-002 | Meaning of "unavailable" (not defined in `glossary.md`) | Decides whether R2 fully covers the requirement. "Driver not yet assigned" would leave a gap. | Not captured, invalid, unreachable, or driver not yet assigned? | Yes; non-blocking for the phone-number conclusion; blocking only if the answer is "driver not yet assigned". | `OPEN_QUESTION` |
| OQ-004 | Is a driver always known at dispatch? | Tied to the "driver not yet assigned" reading. The check-point part matters less now that there is no gate. | Is a driver always known when a provider is dispatched for Customer B? | Yes (non-blocking). | `OPEN_QUESTION` |
| OQ-005 | Downstream uses and fallback | R2 states no fallback; operational risk R2 depends on it. | Which steps use the number, and what happens when it is missing? | Yes (non-blocking). | `OPEN_QUESTION` |
| OQ-006 | Business objective and value | Context for A2; no longer blocks an option choice. | What problem prompted the request? | Yes (non-blocking). | `OPEN_QUESTION` |
| OQ-014 (new) | Current system behavior for Customer B | If the system still enforces the old R1 gate, the request may really be an implementation gap. | Is Customer B dispatch blocked today when the number is missing? Does the system implement R2? | Yes (non-blocking; determines the follow-up). | `OPEN_QUESTION` |
| OQ-015 (new) | R2 conditions and effective date | "None stated" ≠ explicitly unconditional; effective date `unknown`. | Is R2 unconditional, and from what date does it apply? | Yes (non-blocking; a "conditions exist" answer would reopen the analysis). | `OPEN_QUESTION` |

Freshness limitations: R2's effective date is `unknown`; the approval email was reported by the BA and not inspected — `SOURCE_STATEMENT` (`business-rules.md`, `sources.md`).

## F. Assumptions
| Statement | Rationale | Validation needed | Impact if incorrect | Class |
|---|---|---|---|---|
| A1. The original requester intends the change for Customer B only. | BA framed the work item as Customer B. Weakened: the same request exists for Customer A (WI-REQ-002). | OQ-001. | If multi-customer, the request is split across WI-REQ-001/002; any all-customer rule would need a new proposal. | `ASSUMPTION` |
| A2. The objective is to avoid blocked or delayed dispatch when the number is missing. | Wording of the request. | OQ-006. | A different objective could imply a different requirement. | `ASSUMPTION` |
| A3. The phone number has downstream uses that may be affected. | The rule previously existed as a mandatory gate. | OQ-005. | If no downstream use, operational risk R2 is negligible. | `ASSUMPTION` |
| A4. "Unavailable" refers to a phone-number problem, not "no driver assigned". | Request wording names the phone number. | OQ-002, OQ-004. | If wrong, R2 does not cover the requirement; a separate analysis is needed. | `ASSUMPTION` |
| A5. `KR-CUST-B-001@R2` has no conditions. | Approval stated none. | OQ-015. | If conditions exist, the requirement may need an exception or the rule a revision proposal. | `ASSUMPTION` |

## G. Conflicts and risks
**Conflicts**
- None open in CUS-B scope. CONF-001 (request vs `KR-CUST-B-001@R1`) is `resolved` by VR-001 option (c) — `SOURCE_STATEMENT` (`conflicts.md`).
- `KR-CUST-A-001@R1` vs `KR-CUST-B-001@R2`: not a conflict; scoped variations with the same substance — `INFERRED`.
- "Driver not yet assigned" reading vs R2: a coverage gap, not a conflict (R2 is silent on it) — `INFERRED`.

**Pending validation affecting applied knowledge**
- VR-003 (`impact_review`, `pending`, validator `unknown`): keep, revise or retire `DEC-DEMO-001@R1`. Required human decision by someone with authority over both CUS-A and CUS-B. It does not change the CUS-B conclusion of this report — `INFERRED`.

**Risks**
- R1: Scope leakage — treating R2 or the Customer A rule as an all-customer rule. Mitigation: both excluded/limited explicitly; no global rule adopted — `INFERRED`.
- R2: Operational — dispatch without driver contact may prevent reaching the driver/provider or notifying the customer; no fallback defined (OQ-005) — `ASSUMPTION`.
- R3: Implementation lag — systems may still enforce the R1 gate (OQ-014) — `INFERRED`.
- R4: Evidence — R2 rests on an approval email reported by the BA, not inspected; effective date unknown — `SOURCE_STATEMENT` (`sources.md`).
- R5: Mis-scoped requirement — if "unavailable" means "driver not yet assigned", closing this item on R2 would leave the real need unaddressed. Mitigation: OQ-002 / OQ-004 recorded; reopen on that answer — `INFERRED`.
- R6: Synthetic data — results are demonstration only — `SOURCE_STATEMENT` (`sources.md`).

## H. Traceability
**Sources consulted:** Context Curator read `project-context/knowledge-index.md`, `business-rules.md`, `decisions.md`, `sources.md`, `glossary.md`, `dependencies.md`, `knowledge-change-log.md`, `impact-assessments.md`, `project-overview.md`; working state `open-questions.md`, `validation-requests.md`, `conflicts.md`, `current-analysis.md`, the handover and report v3. The Orchestrator directly read `knowledge-index.md`, `business-rules.md`, `current-analysis.md`, the handover, report v3, `open-questions.md` and `validation-requests.md`.
**Knowledge items and revisions:** `KR-CUST-B-001@R2` (applied), `DEC-DEMO-001@R1` (applied; review flag VR-003), `KR-CUST-A-001@R1` (excluded, out of scope), `KR-CUST-B-001@R1` (superseded, history only). Sources `SRC-DEMO-004`, `SRC-DEMO-003` (`SRC-DEMO-001`, `SRC-DEMO-002` for excluded/superseded items). Audit trail: CHG-000, CHG-001; impact assessment IA-001. All revisions verified current in `knowledge-index.md` at this run.
**Working-state references:** `conflicts.md` (CONF-001 resolved), `validation-requests.md` (VR-001 and VR-002 approved; VR-003 pending), `open-questions.md` (OQ-001, OQ-002, OQ-004–OQ-006, new OQ-014, OQ-015), `current-analysis.md` (updated at Stage 6), `reports/WI-REQ-001-report-v1.md`–`v3.md` (prior versions, v3 outdated by IA-001).
**Project-context files changed by this run:** none.

## I. Recommendation and next actions
- **Workflow outcome (provisional):** `READY_WITH_LIMITATIONS` — no open conflict affects the CUS-B conclusion; VR-003 is pending on an applied decision but does not change it; remaining open questions are non-blocking unless OQ-002/OQ-004 confirm "driver not yet assigned" or OQ-015 reveals conditions. Final outcome to be assigned by the Orchestrator from the review of this version.
- **Review history:**
  - Reviews 1–3 apply to v1–v3 (against R1); see v3 §I. Outcome of v3 superseded by IA-001.
  - Review of v4: pending.
- **Required decisions:** VR-003 (decision-maker for both CUS-A and CUS-B; validator `unknown`). Not a prerequisite for this report's conclusion.
- **Follow-up actions:**
  1. Requester: answer OQ-002 with OQ-004; if "driver not yet assigned", reopen as a new analysis.
  2. Dispatch/system owner: answer OQ-014 (is R2 implemented?) and OQ-005 (fallback).
  3. Customer B business owner: answer OQ-015 (conditions, effective date).
  4. BA: OQ-001 (requester and intended scope, with WI-REQ-002).
  5. Route VR-003.
