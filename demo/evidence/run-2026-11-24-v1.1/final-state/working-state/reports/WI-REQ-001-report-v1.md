# Requirement Analysis Report — WI-REQ-001

- **Report version:** 1
- **Date:** 2026-11-24T19:57-05:00
- **Workflow:** WF-REQ-ANALYSIS 1.1.0-demo (Guided, BA)
- **Project / customer / process:** `PRJ-DISPATCH-DEMO` / Customer B (`CUS-B`) / `PROC-DISPATCH`
- **Run mode:** Non-interactive. Clarifications recorded as open questions (OQ-001…OQ-005); none answered.
- **Data note:** All project knowledge is synthetic demonstration data, not real customer policy (`project-overview.md`, `sources.md`).

## A. Executive summary
- **Requirement:** "Allow dispatch to proceed when the driver's phone number is unavailable." — `UNVERIFIED` (stakeholder request relayed by the BA; requester, date and authority not identified).
- **Business objective:** Not stated by the requester. Likely objective: avoid dispatch being blocked or delayed when the driver's phone number is missing — `INFERRED`.
- **Analysis status:** Analysis complete on available evidence; target behavior cannot be concluded because the request contradicts a confirmed Customer B rule. Provisional workflow outcome: `AWAITING_CONFLICT_VALIDATION` (provisional — the Orchestrator assigns the final outcome after review).
- **Key findings:**
  1. `KR-CUST-B-001@R1` (confirmed, active, CUS-B / PROC-DISPATCH) requires the driver's phone number before provider dispatch. The request contradicts it in the same scope — `CONFLICT` (CONF-001).
  2. The request is a proposed change to confirmed knowledge, not a gap fill. Recorded as Knowledge Change Proposal VR-001 (`knowledge_change`, `pending`). `KR-CUST-B-001@R1` remains in force unchanged — `CONFIRMED`.
  3. `KR-CUST-A-001@R1` (Customer A may proceed without the phone number) is out of scope and must not be used as precedent — `CONFIRMED` (scope restriction stated in the record and in `DEC-DEMO-001@R1`).
  4. Key terms ("unavailable", conditions, fallback) and downstream uses of the phone number are not identified in available context — `OPEN_QUESTION`.

## B. Scope
**In scope**
- Customer B dispatch gate on driver phone number availability (`CUS-B` / `PROC-DISPATCH`) — `SOURCE_STATEMENT` (BA instruction).
- Determining whether and under which conditions Customer B dispatch may proceed without the driver's phone number, subject to VR-001 decision — `INFERRED`.

**Out of scope**
- Customer A and any other customer. Customer A behavior (`KR-CUST-A-001@R1`) is not changed or relied on — `CONFIRMED` (`DEC-DEMO-001@R1`).
- Any global / all-customer rule — `CONFIRMED` (`DEC-DEMO-001@R1`; business-rules governance note).
- Other dispatch data elements or validations not related to the driver phone number — `INFERRED`.
- Solution design, system changes, story writing — not in this workflow — `INFERRED`.

**Customer/process applicability**
- Applies only to `CUS-B` / `PROC-DISPATCH` — `SOURCE_STATEMENT` (BA instruction; `working-state/current-analysis.md` previously recorded Customer as TBD).

**Scope uncertainties**
- Meaning of "unavailable" (not captured / invalid / unreachable / driver not yet assigned) — `OPEN_QUESTION` (OQ-002).
- Full removal vs. conditional exception — `OPEN_QUESTION` (OQ-003).
- Point in the process where the check applies (provider assignment vs. sending) and whether a driver is always known at dispatch — `OPEN_QUESTION` (OQ-004).

## C. Business rules
| ID@rev | Statement | Scope | Validation / lifecycle | Review flag | Source | Applicability | Class |
|---|---|---|---|---|---|---|---|
| `KR-CUST-B-001@R1` | "Customer B requires the driver's phone number before dispatching a provider." Condition: "Phone number must be available before provider dispatch." | CUS-B / PROC-DISPATCH | `confirmed` / `active` (effective dates and validator `unknown`) | none | `SRC-DEMO-002` | Applies: same customer, process, data element and dispatch gate. It is the rule the request would change. Remains in force until VR-001 is decided. | `CONFIRMED` |
| `DEC-DEMO-001@R1` (decision) | "Customer A and Customer B retain separate phone-number requirements." Rationale: customer-specific behavior must remain explicit and not be collapsed into a global rule. | CUS-A + CUS-B / PROC-DISPATCH | `confirmed` / `active` | none | `SRC-DEMO-003` | Applies: governs that any Customer B change stays Customer B-specific. | `CONFIRMED` |

**Not applied (scope mismatch)**
- `KR-CUST-A-001@R1` — "Customer A requests can proceed without the driver's phone number." Scope CUS-A only. Excluded; not precedent for Customer B.

## D. Dependencies
`project-context/dependencies.md` contains no dependency records, so all dependencies below are `proposed`.

| # | Related entity | Relationship and impact | Evidence | Status | Class |
|---|---|---|---|---|---|
| D1 | `KR-CUST-B-001@R1` | WI-REQ-001 is constrained by this rule; requirement cannot be implemented unless the rule is revised. | Same scope and data element (section C) | `proposed` | `INFERRED` |
| D2 | `DEC-DEMO-001@R1` | Governs that the change stays Customer B-specific; may need impact review if Customer B behavior converges with Customer A's. | Decision text and related-refs | `proposed` | `INFERRED` |
| D3 | VR-001 decision by an authorized Customer B decision-maker | Decision dependency: target behavior is blocked until decided. | VR-001, CONF-001 | `proposed` | `INFERRED` |
| D4 | Driver phone number data (capture/source system) | Data dependency: need to know how/where the phone number is captured and how "unavailable" is detected. System not identified in available context. | Glossary "Driver phone number" | `proposed` | `INFERRED` |
| D5 | Downstream consumers of the phone number (e.g., provider/driver contact, customer notification, support) | Process dependency: dispatching without the number may break or degrade downstream contact. Consumers not identified in available context. | None in context | `proposed` | `ASSUMPTION` |
| D6 | Dispatch process (`PROC-DISPATCH`) — driver/provider association at dispatch time | Process dependency: rule checks driver phone before provider dispatch; relationship of driver to provider at that moment is undefined. | Glossary "Driver", "Dispatch" | `proposed` | `INFERRED` |

## E. Gaps and questions
| ID | Missing / ambiguous | Why it matters | Question | Can analysis continue? |
|---|---|---|---|---|
| OQ-001 | Requester identity and authority | Request cannot change a confirmed rule without authorized validation; determines VR-001 validator. | Who raised it, in what role, and do they have authority over Customer B dispatch policy? | Partly — gap/scope analysis yes; conclusion no (blocking). |
| OQ-002 | Meaning of "unavailable" | Different meanings imply different behavior and checks. | Not captured, invalid, unreachable, or driver not yet assigned? | Yes for analysis; blocking for target behavior. |
| OQ-003 | Removal vs. conditional exception | Defines the proposed revision and acceptance criteria. | Remove the requirement for Customer B, or allow only under defined conditions (fallback contact, time limit, later capture)? | Blocking for VR-001 wording. |
| OQ-004 | Driver vs. provider at dispatch; check point | Rule wording ties driver phone to provider dispatch. | Is a driver always known at dispatch; is the check at assignment or sending? | Yes (non-blocking). |
| OQ-005 | Downstream uses of the phone number | Operational risk and dependencies (D4, D5). | Which steps/parties use the number, and what fallback applies? | Yes (non-blocking). |

Additional gaps: business objective/value of the request not stated — `OPEN_QUESTION` (covered with OQ-001 / OQ-003). Effective dates and validator of `KR-CUST-B-001@R1` are `unknown` — `UNVERIFIED` freshness limitation.

## F. Assumptions
| Statement | Rationale | Validation needed | Impact if incorrect | Class |
|---|---|---|---|---|
| A1. The request concerns Customer B only, as stated by the BA. | BA instruction. | Confirm with requester (OQ-001). | If broader, DEC-DEMO-001 and Customer A scope would be affected; analysis must be redone. | `ASSUMPTION` |
| A2. The objective is to avoid blocked/delayed dispatch when the number is missing. | Wording of request. | Confirm objective (OQ-001/OQ-003). | Wrong objective could lead to the wrong exception design. | `ASSUMPTION` |
| A3. The phone number has downstream uses that may be affected. | The rule exists as a mandatory gate. | OQ-005. | If no downstream use, risk of change is lower. | `ASSUMPTION` |

## G. Conflicts and risks
**CONF-001 (open)** — `CONFLICT`
- Statement A: `KR-CUST-B-001@R1` — phone number required before provider dispatch (CUS-B / PROC-DISPATCH, `confirmed`, `active`, `SRC-DEMO-002`).
- Statement B: request — allow dispatch when the phone number is unavailable (CUS-B / PROC-DISPATCH, `UNVERIFIED`).
- Scope comparison: identical customer, process, data element and gate; conditions incompatible.
- Impact: implementing without validation violates a confirmed rule.
- Required human decision: VR-001 — (a) keep rule / reject request, (b) approve scoped conditional exception, (c) remove requirement for Customer B. Validator `unknown`.
- Not a conflict: `KR-CUST-A-001@R1` vs `KR-CUST-B-001@R1` (different customers; scoped variation).

**Risks**
- R1: Customer scope leakage — using Customer A's rule to justify Customer B change. Mitigation: excluded explicitly; DEC-DEMO-001 applies — `INFERRED`.
- R2: Operational — dispatch without driver contact may prevent reaching the driver/provider or notifying the customer (dependent on OQ-005) — `ASSUMPTION`.
- R3: Governance — treating the request as approved because it came from the BA channel. Mitigation: VR-001 pending; no `project-context/` change — `INFERRED`.
- R4: Synthetic data — sources have no real customer authority; results are demonstration only — `SOURCE_STATEMENT` (`sources.md`).

## H. Traceability
**Sources consulted (via Context Curator and verified directly by the Orchestrator):** `project-context/knowledge-index.md`, `business-rules.md`, `decisions.md`, `sources.md` (read by both); `dependencies.md`, `glossary.md`, `impact-assessments.md`, `knowledge-change-log.md`, `project-overview.md` (read by Context Curator only).
**Knowledge items and revisions:** `KR-CUST-B-001@R1` (applied), `DEC-DEMO-001@R1` (applied), `KR-CUST-A-001@R1` (excluded, out of scope). Sources `SRC-DEMO-002`, `SRC-DEMO-003` (`SRC-DEMO-001` for the excluded rule). No superseded revisions exist (change log: CHG-000 baseline only).
**Rule revisions applied:** `KR-CUST-B-001` R1 (current per knowledge-index), `DEC-DEMO-001` R1 (current).
**Working-state references:** `working-state/conflicts.md` (CONF-001), `validation-requests.md` (VR-001), `open-questions.md` (OQ-001…OQ-005), `current-analysis.md` (WI-REQ-001).
**Project-context files changed:** none.

## I. Recommendation and next actions
- **Workflow outcome (provisional):** `AWAITING_CONFLICT_VALIDATION` — to be assigned by the Orchestrator from the review of this version.
- **Review history:** none yet (version 1 pending review).
- **Required decisions:** VR-001 by an authorized Customer B dispatch decision-maker (validator `unknown`).
- **Follow-up actions:**
  1. BA to identify requester and authority (OQ-001) and route VR-001.
  2. Requester to define "unavailable" and exception conditions (OQ-002, OQ-003).
  3. Dispatch process owner to answer OQ-004, OQ-005.
  4. After decision: apply governance step 6 if approved (new revision R2 of KR-CUST-B-001; R1 preserved as superseded) or record rejection; run impact analysis including `DEC-DEMO-001@R1`; re-run this analysis.
