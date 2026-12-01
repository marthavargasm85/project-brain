# Requirement Analysis Report — WI-REQ-001

- **Report version:** 3 (rework cycle 2 of 2, after Review 2 `REWORK_REQUIRED`)
- **Date:** 2026-11-24T19:57-05:00
- **Workflow:** WF-REQ-ANALYSIS 1.1.0-demo (Guided, BA)
- **Project / customer / process:** `PRJ-DISPATCH-DEMO` / Customer B (`CUS-B`) / `PROC-DISPATCH`
- **Run mode:** Non-interactive. Clarifications recorded as open questions (OQ-001…OQ-006); none answered.
- **Data note:** All project knowledge is synthetic demonstration data, not real customer policy (`project-overview.md`, `sources.md`).

## Change list (rework cycle 2)
| Finding | Severity | Change made | Where |
|---|---|---|---|
| RF-008 | MEDIUM | OQ-001 record now asks which customer(s) the change is intended for; Related field lists assumption A1 and WI-REQ-001 customer scope. Report text already referenced this; no report wording change beyond confirming alignment. | `open-questions.md` OQ-001; §B, §E, §F A1 (unchanged, now consistent) |
| RF-009 | LOW | "Invalid / unverified" reading reworded: contradiction depends on whether "available" means a valid, usable number — undetermined (OQ-002); stays `INFERRED`. | §G CONF-001; `conflicts.md` CONF-001 |
| RF-010 | LOW | VR-001 conflict description qualified to the not-captured / driver-not-assigned readings, with reference to CONF-001 condition comparison and OQ-002. | `validation-requests.md` VR-001 |
| RF-011 | LOW | §H marks `current-analysis.md` as updated at Stage 6 consolidation; the file is updated in this run. | §H; `current-analysis.md` |

## Change list (rework cycle 1)
| Finding | Severity | Change made | Where |
|---|---|---|---|
| RF-001 | MEDIUM | Conflict condition comparison now distinguishes each meaning of "unavailable"; CONF-001 kept open; VR-001 made dependent on OQ-002; new risk R5 (mis-framed VR). | §A finding 1, §G CONF-001, §G R5; `conflicts.md` CONF-001; `validation-requests.md` VR-001 prerequisites |
| RF-002 | MEDIUM | Added OQ-006 (business objective and expected value) with blocking status; §E and A2 now point to OQ-006. | §A objective, §E, §F A2; `open-questions.md` OQ-006 |
| RF-003 | MEDIUM | One classification per statement: BA-stated scope = `SOURCE_STATEMENT` everywhere; A1 reworded to a distinct statement (original requester's intended scope) = `ASSUMPTION`; business objective = `ASSUMPTION` everywhere (§A refers to A2). | §A, §B, §F |
| RF-004 | LOW | Split key finding 2 into separately labelled statements. | §A findings 2a–2c |
| RF-005 | LOW | Added classification column (`OPEN_QUESTION`) to §E. | §E |
| RF-006 | LOW | Added explicit question whether option (c) is consistent with `DEC-DEMO-001@R1` to the required decision (not answered). | §G, §I; VR-001 |
| RF-007 | LOW | Cited that "unavailable" is not defined in `glossary.md`. | §E OQ-002; OQ-002 |

## A. Executive summary
- **Requirement:** "Allow dispatch to proceed when the driver's phone number is unavailable." — `UNVERIFIED` (stakeholder request relayed by the BA; requester, date and authority not identified).
- **Business objective:** Not stated by the requester; working assumption A2 (avoid blocked/delayed dispatch) — `ASSUMPTION`, to be validated via OQ-006.
- **Analysis status:** Rules, scope, dependencies and gaps analysed on available evidence. Target behavior cannot be concluded: the request contradicts a confirmed Customer B rule under its most literal readings, and the meaning of "unavailable" is open. Workflow outcome: `AWAITING_CONFLICT_VALIDATION` (assigned by the Orchestrator from Review 3; see §I).
- **Key findings:**
  1. `KR-CUST-B-001@R1` (confirmed, active, CUS-B / PROC-DISPATCH) requires the driver's phone number before provider dispatch — `CONFIRMED`. Where "unavailable" means not captured or driver not yet assigned, the request contradicts it in the same scope — `CONFLICT` (CONF-001, open). Whether it contradicts under the "unreachable" reading depends on OQ-002 — `OPEN_QUESTION`.
  2a. `KR-CUST-B-001@R1` remains in force unchanged until an authorized decision — `CONFIRMED`.
  2b. The request is best treated as a proposed change to that rule rather than a gap fill — `INFERRED`.
  2c. It has been recorded as Knowledge Change Proposal VR-001 (`knowledge_change`, `pending`) in `working-state/validation-requests.md` — `SOURCE_STATEMENT` (working-state record).
  3. `KR-CUST-A-001@R1` (Customer A may proceed without the phone number) is out of scope and must not be used as precedent — `CONFIRMED` (scope restriction in the record and `DEC-DEMO-001@R1`).
  4. The objective, the meaning of "unavailable", exception conditions and downstream uses of the phone number are not identified in available context — `OPEN_QUESTION`.

## B. Scope
**In scope**
- Customer B dispatch gate on driver phone number availability (`CUS-B` / `PROC-DISPATCH`) — `SOURCE_STATEMENT` (BA instruction for this work item).
- Determining whether and under which conditions Customer B dispatch may proceed without the driver's phone number, subject to the VR-001 decision — `INFERRED`.

**Out of scope**
- Customer A and any other customer; `KR-CUST-A-001@R1` is not changed or relied on — `CONFIRMED` (`DEC-DEMO-001@R1`).
- Any global / all-customer rule — `CONFIRMED` (`DEC-DEMO-001@R1`; business-rules governance note).
- Other dispatch data elements or validations unrelated to the driver phone number — `INFERRED`.
- Solution design, system changes, story writing — `INFERRED` (not part of this workflow).

**Customer/process applicability**
- `CUS-B` / `PROC-DISPATCH` only — `SOURCE_STATEMENT` (BA instruction; `current-analysis.md` previously recorded Customer TBD).

**Scope uncertainties**
- Whether the original requester intends Customer B only (assumption A1) — `OPEN_QUESTION` (OQ-001). The BA-stated scope is used for this analysis; it is not materially ambiguous for the work item, but the requester's intent is unconfirmed.
- Meaning of "unavailable" — `OPEN_QUESTION` (OQ-002).
- Full removal vs. conditional exception — `OPEN_QUESTION` (OQ-003).
- Check point (provider assignment vs. sending) and whether a driver is always known at dispatch — `OPEN_QUESTION` (OQ-004).

## C. Business rules
| ID@rev | Statement | Scope | Validation / lifecycle | Review flag | Source | Applicability | Class |
|---|---|---|---|---|---|---|---|
| `KR-CUST-B-001@R1` | "Customer B requires the driver's phone number before dispatching a provider." Condition: "Phone number must be available before provider dispatch." | CUS-B / PROC-DISPATCH | `confirmed` / `active` (effective dates and validator `unknown`) | none | `SRC-DEMO-002` | Applies: same customer, process, data element and dispatch gate; the rule the request would change. Remains in force until VR-001 is decided. | `CONFIRMED` |
| `DEC-DEMO-001@R1` (decision) | "Customer A and Customer B retain separate phone-number requirements." Rationale: customer-specific behavior must remain explicit and not be collapsed into a global rule. | CUS-A + CUS-B / PROC-DISPATCH | `confirmed` / `active` | none | `SRC-DEMO-003` | Applies: any Customer B change stays Customer B-specific; relevant to option (c) consistency question. | `CONFIRMED` |

**Not applied (scope mismatch)**
- `KR-CUST-A-001@R1` — "Customer A requests can proceed without the driver's phone number." Scope CUS-A only. Excluded; not precedent for Customer B.

## D. Dependencies
`project-context/dependencies.md` contains no dependency records, so all dependencies are `proposed`.

| # | Related entity | Relationship and impact | Evidence | Status | Class |
|---|---|---|---|---|---|
| D1 | `KR-CUST-B-001@R1` | WI-REQ-001 is constrained by this rule; cannot be implemented (under contradicting readings) unless the rule is revised. | Same scope and data element (§C) | `proposed` | `INFERRED` |
| D2 | `DEC-DEMO-001@R1` | Requires the change to stay Customer B-specific; option (c) consistency must be decided (§G). | Decision text and related-refs | `proposed` | `INFERRED` |
| D3 | VR-001 decision by an authorized Customer B decision-maker | Decision dependency: target behavior blocked until decided; VR-001 itself depends on OQ-002. | VR-001, CONF-001 | `proposed` | `INFERRED` |
| D4 | Driver phone number data (capture/source system) | Data dependency: how the number is captured and how "unavailable" is detected. System not identified in available context. | Glossary "Driver phone number" | `proposed` | `INFERRED` |
| D5 | Downstream consumers of the phone number (e.g., provider/driver contact, customer notification, support) | Process dependency: dispatching without the number may degrade downstream contact. Consumers not identified in available context. | None in context | `proposed` | `ASSUMPTION` |
| D6 | `PROC-DISPATCH` — driver/provider association at dispatch time | Rule checks driver phone before provider dispatch; driver–provider relationship at that moment is undefined. | Glossary "Driver", "Dispatch" | `proposed` | `INFERRED` |

## E. Gaps and questions
| ID | Missing / ambiguous | Why it matters | Question | Can analysis continue? | Class |
|---|---|---|---|---|---|
| OQ-001 | Requester identity, authority, intended scope | A confirmed rule cannot change without authorized validation; determines VR-001 validator; confirms A1. | Who raised it, in what role, with what authority over Customer B dispatch policy, and for which customer(s)? | Partly — blocking for conclusion. | `OPEN_QUESTION` |
| OQ-002 | Meaning of "unavailable" (term not defined in `project-context/glossary.md`) | Decides whether CONF-001 is a real conflict and what behavior is needed. | Not captured, invalid, unreachable, or driver not yet assigned? | Yes for analysis; blocking for VR-001 framing. | `OPEN_QUESTION` |
| OQ-003 | Removal vs. conditional exception | Defines proposed revision and acceptance criteria. | Remove the requirement for Customer B, or allow only under defined conditions (fallback contact, time limit, later capture)? | Blocking for VR-001 wording. | `OPEN_QUESTION` |
| OQ-004 | Driver vs. provider at dispatch; check point | Rule ties driver phone to provider dispatch. | Is a driver always known at dispatch; is the check at assignment or sending? | Yes (non-blocking). | `OPEN_QUESTION` |
| OQ-005 | Downstream uses of the phone number | Operational risk; D4, D5. | Which steps/parties use the number, and what fallback applies? | Yes (non-blocking). | `OPEN_QUESTION` |
| OQ-006 | Business objective and expected value | Stage 1 requirement; needed to weigh options (b)/(c) against risk. | What problem does this solve, how often is the number unavailable, and what does a blocked dispatch cost? | Blocking for a concluded recommendation on VR-001 options; non-blocking for rule/scope/gap analysis. | `OPEN_QUESTION` |

Freshness limitation: effective dates and validator of `KR-CUST-B-001@R1` are recorded as `unknown` — `SOURCE_STATEMENT` (`business-rules.md`).

## F. Assumptions
| Statement | Rationale | Validation needed | Impact if incorrect | Class |
|---|---|---|---|---|
| A1. The original requester intends the change for Customer B only (matching the BA-stated scope). | BA framed the work item as Customer B. | OQ-001. | If broader, DEC-DEMO-001 and Customer A scope are affected; analysis must be redone. | `ASSUMPTION` |
| A2. The objective is to avoid blocked or delayed dispatch when the number is missing. | Wording of the request. | OQ-006. | Wrong objective could lead to the wrong option or exception design. | `ASSUMPTION` |
| A3. The phone number has downstream uses that may be affected. | The rule exists as a mandatory gate. | OQ-005. | If no downstream use, the change carries less risk. | `ASSUMPTION` |

## G. Conflicts and risks
**CONF-001 (open)** — `CONFLICT`
- Statement A: `KR-CUST-B-001@R1` — phone number required before provider dispatch; condition "Phone number must be available before provider dispatch" (CUS-B / PROC-DISPATCH, `confirmed`, `active`, `SRC-DEMO-002`).
- Statement B: request — allow dispatch when the phone number is unavailable (CUS-B / PROC-DISPATCH, `UNVERIFIED`).
- Scope comparison: identical customer, process, data element and gate.
- Condition comparison by meaning of "unavailable" (OQ-002):
  - not captured / driver not yet assigned → contradicts the rule's condition — `CONFLICT`;
  - invalid / unverified number → whether this contradicts depends on whether "available" in the rule means a valid, usable number; undetermined (OQ-002) — `INFERRED`;
  - driver unreachable with a number on record → rule's condition may already be met; request would concern contact failure, not KR-CUST-B-001; CONF-001 might be withdrawn — `INFERRED`.
- Impact: implementing a contradicting reading without validation violates a confirmed rule.
- Required human decision (VR-001, after OQ-002): (a) keep rule / reject request; (b) approve scoped conditional exception; (c) remove requirement for Customer B — and, for (c), whether it is consistent with `DEC-DEMO-001@R1` ("Customer A and Customer B retain separate phone-number requirements"). Not answered here. Validator `unknown`.
- Not a conflict: `KR-CUST-A-001@R1` vs `KR-CUST-B-001@R1` (different customers; scoped variation).

**Risks**
- R1: Customer scope leakage — using Customer A's rule to justify the Customer B change. Mitigation: excluded explicitly; DEC-DEMO-001 applies — `INFERRED`.
- R2: Operational — dispatch without driver contact may prevent reaching the driver/provider or notifying the customer (depends on OQ-005) — `ASSUMPTION`.
- R3: Governance — treating the request as approved because it came through the BA channel. Mitigation: VR-001 pending; no `project-context/` change — `INFERRED`.
- R4: Synthetic data — sources have no real customer authority; results are demonstration only — `SOURCE_STATEMENT` (`sources.md`).
- R5: Mis-framed validation request — if "unavailable" means "unreachable", VR-001 could lead to an unnecessary rule change while the real need (contact-failure handling) goes unaddressed. Mitigation: OQ-002 is a prerequisite of VR-001 — `INFERRED`.

## H. Traceability
**Sources consulted:** `project-context/knowledge-index.md`, `business-rules.md`, `decisions.md`, `sources.md` (read by the Context Curator and verified directly by the Orchestrator); `dependencies.md`, `glossary.md`, `impact-assessments.md`, `knowledge-change-log.md`, `project-overview.md` (read by the Context Curator; also read by Reviewer 1).
**Knowledge items and revisions:** `KR-CUST-B-001@R1` (applied), `DEC-DEMO-001@R1` (applied), `KR-CUST-A-001@R1` (excluded, out of scope). Sources `SRC-DEMO-002`, `SRC-DEMO-003` (`SRC-DEMO-001` for the excluded rule). No superseded revisions (change log: CHG-000 baseline only); no review flags; no impact assessments.
**Rule revisions applied:** `KR-CUST-B-001` R1 and `DEC-DEMO-001` R1 — both current per `knowledge-index.md`.
**Working-state references:** `conflicts.md` (CONF-001), `validation-requests.md` (VR-001), `open-questions.md` (OQ-001…OQ-006), `current-analysis.md` (WI-REQ-001; updated through Stage 5, final update with Review 3 and workflow outcome at Stage 6), `reports/WI-REQ-001-report-v1.md` and `reports/WI-REQ-001-report-v2.md` (superseded drafts).
**Project-context files changed:** none.

## I. Recommendation and next actions
- **Workflow outcome:** `AWAITING_CONFLICT_VALIDATION` — assigned by the Orchestrator from Review 3 (`AWAITING_HUMAN_VALIDATION`; pending decision concerns conflict CONF-001 and validation request VR-001; workflow §6 mapping). Not a business approval.
- **Review history:**
  - Review 1 — report v1 — `REWORK_REQUIRED` — findings RF-001, RF-002, RF-003 (MEDIUM), RF-004…RF-007 (LOW); all addressed in v2.
  - Review 2 — report v2 — `REWORK_REQUIRED` — RF-001…RF-007 verified resolved; new RF-008 (MEDIUM), RF-009…RF-011 (LOW); all addressed in v3 (see change list).
  - Review 3 — report v3 — `AWAITING_HUMAN_VALIDATION` — RF-008…RF-011 resolved; NF-001 (LOW, §H wording) corrected post-review (LOW-only, not material, no re-review required). Also aligned OQ-002 "invalid" wording in `open-questions.md` per reviewer note. No unresolved CRITICAL/HIGH/MEDIUM findings.
- **Required decisions:** OQ-002 answer (prerequisite), then VR-001 by an authorized Customer B dispatch decision-maker (validator `unknown`), including the option (c) / `DEC-DEMO-001@R1` consistency question.
- **Follow-up actions:**
  1. BA to identify the requester, authority and intended scope (OQ-001) and route VR-001.
  2. Requester to define "unavailable", the objective, and exception conditions (OQ-002, OQ-006, OQ-003).
  3. Dispatch process owner to answer OQ-004, OQ-005.
  4. After the decision: if approved, apply governance step 6 (new revision R2 of KR-CUST-B-001; R1 preserved as `superseded`); if rejected, record the rejection; in either case run impact analysis including `DEC-DEMO-001@R1`, then re-run this analysis.
