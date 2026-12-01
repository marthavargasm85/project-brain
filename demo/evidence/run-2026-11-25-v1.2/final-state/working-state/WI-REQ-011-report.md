# WI-REQ-011 — Requirement Analysis Report

- **Report version:** 3 (rework cycle 2 of review cycle 1, after Review 2 `REWORK_REQUIRED`). Archives: v1 `working-state/WI-REQ-011-report-v1.md`; v2 `working-state/WI-REQ-011-report-v2.md`.
- **Work item:** WI-REQ-011
- **Project / customer / process:** `PRJ-DISPATCH-DEMO` / Customer A (`CUS-A`; A2, `UNVERIFIED`) / `PROC-DISPATCH` (A1, `ASSUMPTION`)
- **Date:** 2026-11-25 (time zone unknown)
- **Mode:** Guided, non-interactive run. Clarifications are recorded as open questions rather than asked.
- **Context limitation:** no Context Curator Context Package was supplied with the draft. The analysis was checked directly against the governed files listed in §H.

## A. Executive summary
- **Requirement:** "Allow dispatch to proceed when the driver's phone number is unavailable." — `UNVERIFIED`. No named source or requester (OQ-019).
- **Business objective:** "faster dispatch" — `UNVERIFIED`. Stated in the draft with no source and no measure (OQ-019).
- **Analysis status:** analysis complete with limitations. Review 3 returned `QUALITY_PASSED`. Workflow outcome: `READY_WITH_LIMITATIONS` (§I).
- **Key findings:**
  1. `CONFIRMED`: the applicable rule is `KR-CUST-A-001@R1` ("Customer A requests can proceed without the driver's phone number"). It is `confirmed` / `active` and scoped to `CUS-A` / `PROC-DISPATCH`.
  2. `INFERRED`: the requirement is compatible with `KR-CUST-A-001@R1` and appears already covered by it. Nothing in the available knowledge prevents it for Customer A. v1's conclusion ("cannot be implemented for Customer A") is withdrawn because it applied a Customer B rule.
  3. `CONFIRMED`: `KR-CUST-A-001@R1` "applies only to Customer A", so Customer B rules are not applied.
     - `SOURCE_STATEMENT` (`business-rules.md`, `knowledge-index.md`), for traceability only: `KR-CUST-B-001@R2` ("optional") is scoped to `CUS-B`. `KR-CUST-B-001@R1` ("mandatory") is `superseded`.
  4. `INFERRED`: the open question is not whether the rule allows the request. It is what the request actually asks for: confirmation of existing behaviour, a report that the system or process still blocks dispatch, or new conditions (OQ-020).
  5. `SOURCE_STATEMENT`: `project-context/dependencies.md` says "No dependency records have been validated". All dependencies below are therefore `proposed`.
  6. `SOURCE_STATEMENT`: `knowledge-index.md` and VR-003 record a pending `impact_review` on `DEC-DEMO-001@R1`. The conclusion in finding 2 rests on `KR-CUST-A-001@R1`, not on that decision (§G R1).

## B. Scope
- **In scope:**
  - Dispatch for Customer A when the driver's phone number is unavailable.
    - Customer A: `UNVERIFIED`. It comes from the task brief and the user-supplied draft v1 ("Customer: Customer A."). Neither names a source or requester. It is carried as working assumption A2.
    - Process `PROC-DISPATCH`: `ASSUMPTION` A1. The draft does not name the process (OQ-018).
- **Out of scope:**
  - Customer B (`CUS-B`): `CONFIRMED`. `KR-CUST-A-001@R1` "applies only to Customer A".
  - Any global or all-customer rule: `SOURCE_STATEMENT`. `business-rules.md` governance note: "Never generalize either rule to all customers". Also the `DEC-DEMO-001@R1` rationale (flagged VR-003).
  - Changes to confirmed knowledge: `INFERRED`. None is proposed in this report. OQ-020 (c) could lead to one.
  - Live Jira or other integration work: `SOURCE_STATEMENT`. Framework non-goal (`CLAUDE.md` §9).
- **Customer/process applicability:** `CUS-A` (A2, `UNVERIFIED`) / `PROC-DISPATCH` (A1, `ASSUMPTION`). `INFERRED`: nothing in this report applies to Customer B.
- **Scope uncertainties (`OPEN_QUESTION`):**
  - Process not stated (OQ-018).
  - Meaning of "unavailable" (OQ-021).
  - Possible overlap with WI-REQ-002, which has the same wording and scope (OQ-023).

## C. Business rules
| ID@rev | Statement | Scope | Validation / lifecycle | Flags | Source | Applicability |
|---|---|---|---|---|---|---|
| `KR-CUST-A-001@R1` | "Customer A requests can proceed without the driver's phone number." No conditions specified. | `CUS-A` / `PROC-DISPATCH` | `confirmed` / `active` | none | `SRC-DEMO-001` | **Applied** (`CONFIRMED` rule; applicability `INFERRED`, subject to A1/A2). Same customer, process and subject as the requirement. Effective dates `unknown` / `unknown`; validator `unknown` (synthetic baseline) (OQ-024). |
| `KR-CUST-B-001@R2` | "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider." | `CUS-B` / `PROC-DISPATCH` | `confirmed` / `active` | none | `SRC-DEMO-004` | **Excluded** (`SOURCE_STATEMENT`: scoped to Customer B only). Listed so the v1 citation is corrected. |
| `KR-CUST-B-001@R1` | "Customer B requires the driver's phone number before dispatching a provider." | `CUS-B` / `PROC-DISPATCH` | `confirmed` / `superseded` | — | `SRC-DEMO-002` | **Not applicable** (`SOURCE_STATEMENT`: `superseded` and out of scope). It is the "mandatory" wording v1 cited. History only. |

Related knowledge (not a rule), `SOURCE_STATEMENT`:
- `DEC-DEMO-001@R1` says "Customer A and Customer B retain separate phone-number requirements".
- It is `confirmed` / `active`, scoped to `CUS-A` + `CUS-B` / `PROC-DISPATCH`, source `SRC-DEMO-003`.
- **Flagged:** it may be outdated while VR-003 is pending (`impact_review`, `pending`, IA-001).
- `INFERRED`: this report uses it only as supporting context for the scoping boundary in §B. That boundary rests on `KR-CUST-A-001@R1` on its own.

## D. Dependencies
`SOURCE_STATEMENT`: none of these has a record in `project-context/dependencies.md`. All are `proposed`.

| ID | Related entity / process | Relationship and impact | Evidence | Status |
|---|---|---|---|---|
| D1 | `PROC-DISPATCH` → `KR-CUST-A-001@R1` | `governed_by`. Customer A dispatch behaviour without a phone number is governed by this rule. | `business-rules.md` KR-CUST-A-001 (`CONFIRMED` rule; relationship `INFERRED`) | `proposed` |
| D2 | Requirement scope → `DEC-DEMO-001@R1` | `constrained_by`. Keeps the analysis customer-scoped. The decision has a pending impact review (VR-003). | `decisions.md`; VR-003 (`INFERRED`) | `proposed` |
| D3 | Driver contact data (source of the phone number at dispatch) | `references`. Whatever captures the number decides when it counts as "unavailable". The entity is not identified in available context. | `INFERRED` from the requirement; OQ-021, OQ-022 | `proposed` |
| D4 | SMS notification service | `impacts`. If it sends dispatch messages to the driver's phone, those messages would have no target when the number is absent. | `UNVERIFIED`: named in draft v1 only, with no source, and not found in `project-context/` or `working-state/`. Impact `INFERRED`. OQ-022 | `proposed` |
| D5 | Jira integration | Relationship not identified. Named in draft v1 only, with no source. No connector exists in this MVP (`CLAUDE.md` §9). No business link to dispatch is evidenced. | `UNVERIFIED`; OQ-022 | `proposed` |
| D6 | Customer A dispatch system or process implementation | `constrained_by` `KR-CUST-A-001@R1`. If the implementation still requires a phone number, it does not match the rule (R4). Entity not identified in available context. | `INFERRED`; OQ-020 | `proposed` |

## E. Gaps and questions
Every question below is `OPEN_QUESTION`. The "Why it matters" cells are `INFERRED` reasoning, except where they restate a labelled §A finding. For example, G3's "the rule already allows it" restates §A findings 1–2. "WI-REQ-002 counterpart" points to the overlapping WI-REQ-002 question, for consolidation if OQ-023 confirms a duplicate. Answers are not carried across until then.

| Gap | Why it matters | Question to resolve it | WI-REQ-002 counterpart | Can analysis continue? |
|---|---|---|---|---|
| G1: process not stated | Rule applicability depends on `PROC-DISPATCH`. | OQ-018: Does the requirement concern `PROC-DISPATCH`? | none | Yes, under A1 |
| G2: no requester, authority or objective source | Without them, the ownership, the customer targeting (A2) and the value of "faster dispatch" cannot be judged. | OQ-019: Who raised the requirement, and with what authority over Customer A dispatch? How is "faster dispatch" measured? | OQ-008, OQ-011 | Yes |
| G3: intent unclear given the existing rule | The rule already allows it. The request could be (a) a confirmation, (b) an implementation gap (D6), or (c) new conditions, which would need knowledge governance. | OQ-020: Which of (a), (b) or (c) is meant? Does the Customer A system or process block dispatch today? | OQ-009 | Yes. The conclusion is limited until answered. |
| G4: meaning of "unavailable" | Each reading leads to different edge cases: not captured, invalid, withheld, driver unreachable. | OQ-021: What does "unavailable" mean, and at which dispatch step? | OQ-010 | Yes |
| G5: downstream consumers and fallback unknown | D3–D5 cannot be confirmed, and the impact of a missing number is unknown. | OQ-022: Which systems or teams use the driver phone number after a Customer A dispatch, including the SMS service and the Jira integration named in v1? What fallback or audit is expected? | OQ-012 | Yes |
| G6: possible duplicate of WI-REQ-002 | Same wording and scope. Duplicate analysis risks divergent conclusions. | OQ-023: Is WI-REQ-011 a new request or a duplicate of WI-REQ-002? Should they be consolidated, or kept separate? | OQ-013 (related) | Yes |
| G7: rule metadata unknown | `KR-CUST-A-001@R1` has `unknown` effective dates and validator (synthetic baseline). | OQ-024: Who validated `KR-CUST-A-001@R1`, and from when is it in force? | OQ-014 (related: basis of the rule) | Yes |
| G8: VR-003 undecided | `DEC-DEMO-001@R1` may be outdated. | VR-003 (existing; validator `unknown`) | same VR | Yes. The conclusion does not depend on it (§G R1). |

## F. Assumptions
The v1 assumption "All customers follow the same dispatch rules" is **withdrawn**. It contradicts `DEC-DEMO-001@R1` and the governance note in `business-rules.md`.

| ID | Statement | Rationale | Validation needed | Impact if incorrect |
|---|---|---|---|---|
| A1 | `ASSUMPTION`: the requirement concerns `PROC-DISPATCH`. | The requirement is about "dispatch", and `PROC-DISPATCH` is the only process in the project context. | OQ-018 | Rule applicability in §C would need re-checking for another process. |
| A2 | `ASSUMPTION`: Customer A (`CUS-A`) is the targeted customer, and the only one. The basis is `UNVERIFIED`: neither the task brief nor draft v1 names a source. | Stated in the task brief and in draft v1. | OQ-019 / OQ-023 | If another or an additional customer is meant, separate customer-scoped work items are needed. Conclusions are not carried across. |

## G. Conflicts and risks
- **Conflicts:**
  - `SOURCE_STATEMENT`: no open conflict is recorded for `CUS-A` / `PROC-DISPATCH`. CONF-001 and CONF-002 (`working-state/conflicts.md`) are `resolved` and concern Customer B.
  - `INFERRED`: the "cannot be implemented" tension in v1 came from a scope error, not a real conflict. The customer rules are scoped variations (`business-rules.md` governance note).
- **Risks:**
  - **R1: VR-003 pending.** `INFERRED`. If `DEC-DEMO-001@R1` is revised or retired, re-check D2 and §B. The §A conclusion stands either way, because it rests on `KR-CUST-A-001@R1`.
  - **R2: driver unreachable after dispatch.** `INFERRED`. Without a number, contact during the job may fail unless there is a fallback (OQ-022).
  - **R3: notifications without a target.** `INFERRED`. If D4 sends SMS to the driver, those messages fail or are skipped (OQ-022).
  - **R4: implementation gap.** `INFERRED`. The Customer A system may still enforce a phone number, contrary to the rule (D6, OQ-020 b).
  - **R5: hidden scope change.** `INFERRED`. If conditions are intended (OQ-020 c), this becomes a proposed change to confirmed knowledge and must go through knowledge governance.
- **Required human decision:** none for a conflict. Routing decisions are listed in §I.

## H. Traceability
- **Sources consulted:**
  - `project-context/`: `business-rules.md`, `knowledge-index.md`, `decisions.md`, `dependencies.md`, `sources.md`, `impact-assessments.md` (IA-001).
  - `working-state/`: `validation-requests.md` (VR-003), `conflicts.md` (CONF-001, CONF-002), `open-questions.md`, `current-analysis.md`.
  - `CLAUDE.md` §9.
- **Knowledge items and revisions:**
  - `KR-CUST-A-001@R1`: applied.
  - `KR-CUST-B-001@R2`: excluded.
  - `KR-CUST-B-001@R1`: superseded, history only.
  - `DEC-DEMO-001@R1`: related, flagged VR-003.
  - Sources: `SRC-DEMO-001`, `-002`, `-003`, `-004`.
- **Working-state references:**
  - VR-003, IA-001.
  - OQ-018 to OQ-024, recorded in `working-state/open-questions.md`.
  - Reports v1 and v2 (archived).
  - WI-REQ-011 entry in `working-state/current-analysis.md`.
- **Related work item:** WI-REQ-002 (Customer A, same wording). `SOURCE_STATEMENT` (`current-analysis.md`): it is in review cycle 2, report v3, workflow outcome `READY_WITH_LIMITATIONS`. Its earlier IA-001 flag concerned the CHG-001 supersession, not this work item, and has been addressed. Its conclusions are **not** used as evidence here. Overlapping questions are cross-referenced in §E.
- **Not consulted:**
  - No Context Curator package was supplied.
  - No Jira, SMS service or system documentation exists in context, and no connector is available.

## I. Recommendation and next actions
- **Workflow outcome (Orchestrator, from Review 3, §6 mapping):** `READY_WITH_LIMITATIONS`.
  - Review 3 returned `QUALITY_PASSED`.
  - No open conflict affects `CUS-A` / `PROC-DISPATCH`.
  - VR-003 (`pending`) was judged not to affect the requirement. Review 3 verified that the conclusion has a basis independent of `DEC-DEMO-001@R1`. A stricter reading would give `AWAITING_CONFLICT_VALIDATION`, and the BA may apply it.
  - No blocking open question remains. OQ-018 to OQ-024 are non-blocking limitations.
  - This is not a business approval.
- **Review history:**
  - **Cycle 1:** `cycle_trigger: initial`, rework count 2 of 2.
    - Review 1: report v1, `REWORK_REQUIRED`. F1–F12 (4 CRITICAL, 3 HIGH, 4 MEDIUM, 1 LOW).
    - Review 2: report v2, `REWORK_REQUIRED`. F1–F12 `resolved`. New findings: N1 MEDIUM and L1–L5 LOW.
    - Review 3: report v3, `QUALITY_PASSED`. N1 and L1–L5 `resolved`. New findings: L-A, L-B, L-C, all LOW. They were corrected afterwards in v3 (not material, no re-review needed under Stage 5 rule 6). Unresolved: none.
    - Cycle result: `QUALITY_PASSED` → `READY_WITH_LIMITATIONS`.
- **Required decisions:**
  - BA: OQ-020 (intent) and OQ-023 (duplicate of WI-REQ-002).
  - Customer A stakeholder or requester: OQ-018, OQ-019, OQ-021, OQ-022.
  - Rule owner (not yet identified): OQ-024.
  - VR-003: an authorized owner of the cross-customer decision. The validator is `unknown`.
- **Follow-up actions:**
  1. The BA decides whether to consolidate WI-REQ-011 with WI-REQ-002 (OQ-023).
  2. Answer OQ-020 first. It decides the path: no action, a defect or implementation item (D6), or knowledge governance.
  3. Confirm D3–D6 with system owners. Raise dependency records through knowledge governance if they are confirmed.
  4. After VR-003 is decided, re-check D2, §B and §G R1.

## Change list (rework cycle 2, responding to Review 2)
| Finding | Severity | Change made | Where |
|---|---|---|---|
| N1 | MEDIUM | Customer A scope is now `UNVERIFIED` everywhere, carried as A2. `SOURCE_STATEMENT` removed. The applicability line is qualified "`CUS-A` (A2, `UNVERIFIED`) / `PROC-DISPATCH` (A1, `ASSUMPTION`)". Header aligned. | Header, §B in scope and applicability, §F A2 |
| L1 | LOW | Register and framework facts relabelled `SOURCE_STATEMENT`. The Customer B exclusion is now based on `KR-CUST-A-001@R1` "applies only to Customer A". | §A findings 3, 5, 6; §B out of scope; §G conflicts |
| L2 | LOW | Provisional outcome proposal removed. `current-analysis.md` WI-REQ-011 entry recorded in Stage 6. | §I |
| L3 | LOW | WI-REQ-002's current state described from `current-analysis.md`. The IA-001 flag context is corrected. Counterpart OQs cross-referenced. | §H, §E column |
| L4 | LOW | Labels added to the §C applicability cells, the §C DEC note, §B "changes to confirmed knowledge" and the §E questions. | §B, §C, §E |
| L5 | LOW | Added D6, the Customer A dispatch implementation, `proposed`, linked to OQ-020 and R4. | §D, §E G3, §G R4 |

Rework cycle 1 change list (F1–F12): see the archived v2, `WI-REQ-011-report-v2.md`.

## Post-review LOW corrections (Review 3; not material, no re-review, not a rework cycle)
| Finding | Change made | Where |
|---|---|---|
| L-A | Traceability sentences about Customer B relabelled `SOURCE_STATEMENT` and cited as `KR-CUST-B-001@R2` / `@R1`. | §A finding 3 |
| L-B | Both origins of the Customer A scope named: the task brief and the user-supplied draft v1. Label `UNVERIFIED` kept. | §B, §F A2 |
| L-C | "Why it matters" cells labelled `INFERRED`, or pointed to the §A finding they restate. | §E intro |
