# Requirement Analysis Report — WI-REQ-002

- **Report version:** 2 (rework cycle 1 of 2, after Review 1 `REWORK_REQUIRED`)
- **Date:** 2026-11-24T20:07-05:00
- **Workflow:** WF-REQ-ANALYSIS 1.1.0-demo (Guided, BA)
- **Project / customer / process:** `PRJ-DISPATCH-DEMO` / Customer A (`CUS-A`) / `PROC-DISPATCH`
- **Run mode:** Non-interactive. Clarifications recorded as open questions OQ-007…OQ-012; none answered.
- **Related work item:** WI-REQ-001 (same wording, Customer B). Analysed separately; no Customer B rule or record is applied here.
- **Data note:** All project knowledge is synthetic demonstration data, not real customer policy (`project-overview.md`, `sources.md`).

## Change list (rework cycle 1)
| Finding | Severity | Change made | Where |
|---|---|---|---|
| RF-001 | MEDIUM | The condition is now quoted in full ("No additional conditions specified in the demonstration fixture"). "The rule is unconditional" is labelled `INFERRED` and made explicit as assumption A4, validated by new OQ-011 and linked to OQ-010. The "duplicate" and "no exception needed" conclusions now depend on A4. | §A f1–f2, §B Conditions, §C, §C.1, §F A4, §G; `open-questions.md` OQ-011, OQ-010 Related |
| RF-002 | MEDIUM | Split the in-scope statement: customer and process are `SOURCE_STATEMENT` (BA); the readings of "unavailable" are `ASSUMPTION` (A3, OQ-008). | §B In scope |
| RF-003 | MEDIUM | WI-REQ-001 record scope relabelled `SOURCE_STATEMENT` (as recorded in VR-001 and CONF-001), noting that requester intent is open (OQ-001, OQ-007). Governance-note citations replaced with the rules' "applies only to Customer X" lines plus `DEC-DEMO-001@R1`. | §B Out of scope, §C.1, §G |
| RF-004 | LOW | §A finding 6 now states both points: the separation is `CONFIRMED` and the business reason is an `OPEN_QUESTION` (OQ-012). The precedent/constraint statement cites the rules' scope notes. | §A f6, §C.1 |
| RF-005 | LOW | Finding 3 split: "not needed" is `INFERRED`; "`project-context/` unchanged" is stated separately as checked. | §A f3a–f3b |
| RF-006 | LOW | D5/R5 restated: any VR-001 decision triggers impact analysis on `DEC-DEMO-001@R1`; an approval (b or c) needs an impact review; option (c) adds the consistency question. | §D D5, §G R6 |
| RF-007 | LOW | §C.1 now uses the same wording as §A and §I. Reasoning for treating OQ-008 as non-blocking added. | §A, §C.1, §I |
| RF-008 | LOW | The question on why Customer A and Customer B differ is recorded as OQ-012. Classification labels added to the §C.1 rows and the exclusion bullet. | §C, §C.1, §E; `open-questions.md` OQ-012 |

## A. Executive summary
- **Requirement:** "Allow dispatch to proceed when the driver's phone number is unavailable." — `UNVERIFIED` (relayed by the BA; requester, date and authority not identified).
- **Business objective:** Not stated. Working assumption A2 (avoid blocked dispatch when the number is missing) — `ASSUMPTION`, validated via OQ-009.
- **Analysis status:** Analysis complete on available evidence, with limitations (assumptions A3, A4). Workflow outcome: `READY_WITH_LIMITATIONS`, assigned by the Orchestrator from Review 2 (see §I).
- **Key findings:**
  1. `KR-CUST-A-001@R1` states "Customer A requests can proceed without the driver's phone number." Its conditions field reads "No additional conditions specified in the demonstration fixture." It is `confirmed`, `active`, scope CUS-A / PROC-DISPATCH — `CONFIRMED`.
  2. Assuming the rule is unconditional (A4, OQ-011) and "unavailable" is a phone-number reading (A3, OQ-008), the requested behavior is already allowed by that rule. The request is a duplicate, not a conflict — `INFERRED`.
  3a. No Knowledge Change Proposal, validation request or conflict record is needed for this item — `INFERRED` (governance assessment, scope and condition comparison in §G).
  3b. No file in `project-context/` was changed. The Orchestrator checked file modification times on 2026-11-24, and all are earlier than this session's first write. See also §H, "Project-context files changed: none" — `SOURCE_STATEMENT`.
  4. The "driver not yet assigned" reading is not addressed by the rule and is left out of scope pending OQ-008 — `OPEN_QUESTION`.
  5. Why the request was raised although the rule already allows the behavior is unknown. It could be an implementation gap, a request for confirmation, or a different need — `OPEN_QUESTION` (OQ-009).
  6. Why the applicable rule differs from Customer B:
     - Each customer has its own confirmed rule, and `DEC-DEMO-001@R1` deliberately keeps them separate — `CONFIRMED`.
     - The business reason for the difference is not recorded — `OPEN_QUESTION` (OQ-012).

## B. Scope
**In scope**
- Customer A (`CUS-A`), dispatch process (`PROC-DISPATCH`) — `SOURCE_STATEMENT` (BA instruction).
- Readings of "unavailable" analysed: number not captured, invalid/unverified, or driver unreachable on a recorded number — `ASSUMPTION` (A3; pending OQ-008).

**Out of scope**
- Customer B and any other customer; `KR-CUST-B-001@R1` is not applied — `CONFIRMED` (KR-CUST-B-001@R1 "This rule applies only to Customer B"; `DEC-DEMO-001@R1`).
- Any global / all-customer rule — `CONFIRMED` (`DEC-DEMO-001@R1`, rationale "must not be collapsed into a global rule").
- WI-REQ-001 records (CONF-001, VR-001, OQ-001…OQ-006): recorded with Customer B scope; not imported — `SOURCE_STATEMENT` (VR-001 proposed scope "CUS-B / PROC-DISPATCH only"; CONF-001 scope "per BA instruction"). The requester's intended customer scope is still open (OQ-001, OQ-007).
- Dispatch with no driver assigned at all — `INFERRED`; excluded pending OQ-008 because the rule concerns the phone number, not driver assignment.
- Solution design, system changes, story writing — `INFERRED` (not part of this workflow).

**Conditions and exceptions**
- Rule conditions field: "No additional conditions specified in the demonstration fixture." — `CONFIRMED` (`KR-CUST-A-001@R1`).
- That the rule is therefore unconditional, so no exception is needed — `INFERRED` (relies on A4; OQ-011). How dispatch handles a missing number is not defined (OQ-010).

**Scope uncertainties**
- Whether the requester intends Customer A only, and whether this is the same request as WI-REQ-001 (A1) — `OPEN_QUESTION` (OQ-007).
- Meaning of "unavailable" — `OPEN_QUESTION` (OQ-008).
- Whether the rule has conditions that were not captured — `OPEN_QUESTION` (OQ-011).

## C. Business rules
| ID@rev | Statement | Scope | Validation / lifecycle | Review flag | Source | Applicability | Class |
|---|---|---|---|---|---|---|---|
| `KR-CUST-A-001@R1` | "Customer A requests can proceed without the driver's phone number." Conditions: "No additional conditions specified in the demonstration fixture." | CUS-A / PROC-DISPATCH | `confirmed` / `active` (effective dates and validator `unknown`) | none | `SRC-DEMO-001` | Applies: same customer, process and data element. Permits the requested behavior (subject to A3, A4). | `CONFIRMED` |
| `DEC-DEMO-001@R1` (decision) | "Customer A and Customer B retain separate phone-number requirements." Rationale: customer-specific behavior must remain explicit and not be collapsed into a global rule. | CUS-A + CUS-B / PROC-DISPATCH | `confirmed` / `active` | none | `SRC-DEMO-003` | Applies: Customer A behavior must stay Customer A-specific; explains why the rules are kept separate. | `CONFIRMED` |

**Not applied (scope mismatch)**
- `KR-CUST-B-001@R1` ("Customer B requires the driver's phone number before dispatching a provider.") is excluded because its scope is CUS-B only ("This rule applies only to Customer B.") — `CONFIRMED`.

### C.1 Why the applicable rule differs from Customer B
| | Customer A (WI-REQ-002) | Customer B (WI-REQ-001) | Class |
|---|---|---|---|
| Applicable rule | `KR-CUST-A-001@R1`: can proceed **without** the driver's phone number; conditions "No additional conditions specified in the demonstration fixture" | `KR-CUST-B-001@R1`: phone number **required** before provider dispatch; condition "Phone number must be available before provider dispatch" | `CONFIRMED` |
| Source | `SRC-DEMO-001` | `SRC-DEMO-002` | `CONFIRMED` |
| Relation to request | Duplicate of the rule (subject to A3, A4) | Contradicts the rule under the not-captured / not-assigned readings (CONF-001) | `INFERRED` |
| Governance result | No change proposal; no conflict | VR-001 (`knowledge_change`, `pending`) | `SOURCE_STATEMENT` (working-state records) |
| Workflow outcome | `READY_WITH_LIMITATIONS` (from Review 2; §I) | `AWAITING_CONFLICT_VALIDATION` | `SOURCE_STATEMENT` (`current-analysis.md`) |

- Each customer has its own confirmed rule, and each says it applies only to that customer — `CONFIRMED` (`KR-CUST-A-001@R1`: "This rule applies only to Customer A."; `KR-CUST-B-001@R1`: "This rule applies only to Customer B.").
- The difference is intentional: `DEC-DEMO-001@R1` keeps separate phone-number requirements and forbids a global rule — `CONFIRMED`.
- Because the scopes do not overlap, the two rules are scoped variations, not a conflict — `INFERRED` (scope comparison; consistent with each rule's scope note).
- The business reason Customer A and Customer B differ is not identified in available context — `OPEN_QUESTION` (OQ-012).
- Neither rule may be used as precedent for, or a constraint on, the other customer — `CONFIRMED` (each rule's "applies only to" scope note; `DEC-DEMO-001@R1`).

## D. Dependencies
`project-context/dependencies.md` contains no dependency records, so all dependencies are `proposed`.

| # | Related entity | Relationship and impact | Evidence | Status | Class |
|---|---|---|---|---|---|
| D1 | `KR-CUST-A-001@R1` | WI-REQ-002 is governed by this rule, which already permits the requested behavior (subject to A3, A4). | Same scope and data element (§C) | `proposed` | `INFERRED` |
| D2 | `DEC-DEMO-001@R1` | Requires Customer A behavior to remain Customer A-specific. | Decision text and related-refs | `proposed` | `INFERRED` |
| D3 | Driver phone number data and dispatch system | Whether the system actually lets Customer A dispatch proceed without the number is not identified in available context (OQ-009). | None in context | `proposed` | `INFERRED` |
| D4 | Downstream consumers of the phone number for Customer A | Handling when the number is missing is not defined (OQ-010, OQ-011). | None in context | `proposed` | `ASSUMPTION` |
| D5 | VR-001 decision (WI-REQ-001) and `DEC-DEMO-001@R1` | Indirect. Any VR-001 decision triggers impact analysis on `DEC-DEMO-001@R1`, which also covers Customer A. An approval (option b or c) would need an impact review of the decision, and option (c) adds the question of whether it is consistent with the decision. None of this changes `KR-CUST-A-001@R1`, and it does not block this item. | VR-001 "Business impact", "Decision required", "Follow-up" | `proposed` | `INFERRED` |

## E. Gaps and questions
| ID | Missing / ambiguous | Why it matters | Question | Can analysis continue? | Class |
|---|---|---|---|---|---|
| OQ-007 | Requester, authority, intended customers; relation to WI-REQ-001 | Traceability; one multi-customer request would affect WI-REQ-001 assumption A1. | Who raised it, for which customer(s), and is it the same request as WI-REQ-001? | Yes (non-blocking). | `OPEN_QUESTION` |
| OQ-008 | Meaning of "unavailable" (not defined in `project-context/glossary.md`) | "Driver not yet assigned" falls outside the rule. | Not captured, invalid, unreachable, or driver not yet assigned? | Yes; the answer "driver not yet assigned" would make it a different requirement (§I). | `OPEN_QUESTION` |
| OQ-009 | Business objective and current-state problem | Decides the next action: none, implementation check, or a different requirement. | What prompted the request, given the rule already allows it? Is dispatch blocked today? | Yes (non-blocking for rule/scope). | `OPEN_QUESTION` |
| OQ-010 | Downstream uses; handling when the number is missing | Operational risk; D4. | Which steps use the number, and what happens when it is missing? | Yes (non-blocking). | `OPEN_QUESTION` |
| OQ-011 | Whether KR-CUST-A-001 has conditions that were not captured | Conclusion relies on A4. | Is the rule unconditional, or do conditions exist that were not recorded? | Yes (non-blocking); the answer "conditions exist" reopens the analysis. | `OPEN_QUESTION` |
| OQ-012 | Business reason Customer A and B differ | Context for the BA's "why" question; not needed to apply the rules. | Why may Customer A dispatch without the number while Customer B may not? | Yes (non-blocking). | `OPEN_QUESTION` |

Freshness limitation: effective dates and validator of `KR-CUST-A-001@R1` are recorded as `unknown` — `SOURCE_STATEMENT` (`business-rules.md`).

## F. Assumptions
| Statement | Rationale | Validation needed | Impact if incorrect | Class |
|---|---|---|---|---|
| A1. The requester intends the change for Customer A, as a request separate from WI-REQ-001. | The BA framed separate work items per customer. | OQ-007. | If it is one multi-customer request, WI-REQ-001 A1 must be revisited. Scopes stay separate either way. | `ASSUMPTION` |
| A2. The objective is to avoid blocked dispatch when the number is missing. | Wording of the request. | OQ-009. | If the real need differs, the conclusion that no change is needed may be wrong. | `ASSUMPTION` |
| A3. "Unavailable" means one of the phone-number readings (not captured, invalid, unreachable), not "no driver assigned". | The request refers to the driver's *phone number*. | OQ-008. | If it means no driver assigned, the rule does not cover it and new analysis or knowledge is needed. | `ASSUMPTION` |
| A4. `KR-CUST-A-001@R1` is unconditional; the absence of recorded conditions reflects the rule, not missing capture. | The conditions field records none. | OQ-011 (with OQ-010). | If conditions exist, the request may need an exception or a revision proposal, and "duplicate" would no longer hold. | `ASSUMPTION` |

## G. Conflicts and risks
**Conflicts:** None identified.
- Request vs `KR-CUST-A-001@R1`: same customer, process and data element. The rule allows proceeding without the number, and its conditions field records "No additional conditions specified in the demonstration fixture". Under A3 and A4 the request is a duplicate — `INFERRED`.
- `KR-CUST-A-001@R1` vs `KR-CUST-B-001@R1`: different customers whose scopes do not overlap, so they are scoped variations — `INFERRED` (scope comparison; each rule's "applies only to" note; `DEC-DEMO-001@R1`).
- CONF-001 (WI-REQ-001) is recorded with Customer B scope and is not applied here — `SOURCE_STATEMENT` (CONF-001 record). The requester's intended customer scope is still open (OQ-001, OQ-007).

**Risks**
- R1: Scope leakage. Customer A's permissive rule could be treated as a reason to relax Customer B, or Customer B's rule as a reason to restrict Customer A. Mitigation: separate work items; each rule's scope note and `DEC-DEMO-001@R1` cited — `INFERRED`.
- R2: Implementation gap. If the system blocks Customer A dispatch today, the real need is enforcing an existing rule, not a new requirement (OQ-009) — `INFERRED`.
- R3: Misread need. If "unavailable" means no driver assigned, the conclusion "already allowed" is wrong (A3, OQ-008) — `INFERRED`.
- R4: Hidden conditions. If `KR-CUST-A-001` has conditions that were not captured, the conclusion "duplicate, no exception" is wrong (A4, OQ-011) — `INFERRED`.
- R5: Operational. Dispatching without driver contact may affect downstream contact or notification (OQ-010) — `ASSUMPTION`.
- R6: Indirect. Any VR-001 decision triggers impact analysis on `DEC-DEMO-001@R1`, which covers Customer A. An approval (b or c) needs an impact review, and option (c) raises the consistency question (D5) — `INFERRED`.
- R7: Synthetic data. The sources have no real customer authority — `SOURCE_STATEMENT` (`sources.md`).

## H. Traceability
**Sources consulted**
- By the Context Curator for this item: `project-context/knowledge-index.md`, `business-rules.md`, `decisions.md`, `sources.md`, `dependencies.md`, `glossary.md`, `impact-assessments.md`, `knowledge-change-log.md`, `project-overview.md`.
- Also read directly by the Orchestrator earlier in this session: `knowledge-index.md`, `business-rules.md`, `decisions.md`, `sources.md`.
- Working state (Context Curator): `current-analysis.md`, `conflicts.md`, `open-questions.md`, `validation-requests.md`.

**Knowledge items and revisions:** `KR-CUST-A-001@R1` (applied), `DEC-DEMO-001@R1` (applied), `KR-CUST-B-001@R1` (excluded, out of scope; cited only for the §C.1 comparison). Sources `SRC-DEMO-001`, `SRC-DEMO-003` (`SRC-DEMO-002` cited in §C.1 only). There are no superseded revisions (the change log holds only the CHG-000 baseline), no review flags and no impact assessments.

**Rule revisions applied:** `KR-CUST-A-001` R1 and `DEC-DEMO-001` R1, both current per `knowledge-index.md`.

**Working-state references**
- `open-questions.md`: OQ-007…OQ-012, plus the cross-reference note on OQ-001.
- `current-analysis.md`: WI-REQ-002 section, kept up to date through the review loop.
- WI-REQ-001 records CONF-001 and VR-001, consulted for scope and impact only.
- `reports/WI-REQ-002-report-v1.md`: superseded draft.

**Project-context files changed:** none.

## I. Recommendation and next actions
- **Workflow outcome:** `READY_WITH_LIMITATIONS`. The Orchestrator assigned it from Review 2 (`QUALITY_PASSED`) under the workflow §6 mapping: no conflict or pending validation request affects this item, no blocking open question remains, and the non-blocking limitations are A1–A4 and OQ-007 to OQ-012. This is not a business approval.
  - Reasoning: no conflict or validation request affects this item. The stated requirement concerns the driver's *phone number*, and for every phone-number reading the conclusion holds subject to labelled assumptions A3 and A4.
  - OQ-008 is treated as non-blocking because the one reading that falls outside the rule ("driver not yet assigned") would be a different requirement about driver assignment. That would need new analysis, not a revision of this conclusion.
  - OQ-011 is non-blocking for a different reason. The rule record shows no conditions, and the conclusion's dependence on that is labelled as assumption A4. A "conditions exist" answer would overturn this item's conclusion and require revising it (R4).
- **Review history:**
  - Review 1 — report v1 — `REWORK_REQUIRED`. Findings RF-001 to RF-003 (MEDIUM) and RF-004 to RF-008 (LOW); all addressed in v2 (see change list).
  - Review 2 — report v2 — `QUALITY_PASSED`. RF-001 to RF-008 resolved. Three new LOW findings (N-1: OQ-011 reasoning; N-2: change-list reference; N-3: finding 3b source) were corrected after the review. They are LOW-only, not material, and need no re-review.
- **Required decisions:** none for knowledge. The BA decides the next action once OQ-009 is answered.
- **Follow-up actions:**
  1. BA to confirm the requester and the relation to WI-REQ-001 (OQ-007).
  2. Requester to clarify "unavailable" and the problem behind the request (OQ-008, OQ-009).
  3. Knowledge owner to confirm whether `KR-CUST-A-001@R1` has conditions (OQ-011).
  4. If Customer A dispatch is blocked today, raise an implementation or compliance check against `KR-CUST-A-001@R1`. This is not a rule change.
  5. Dispatch process owner and business owner to answer OQ-010 and OQ-012.
  6. Monitor the VR-001 decision for its impact analysis on `DEC-DEMO-001@R1`.
