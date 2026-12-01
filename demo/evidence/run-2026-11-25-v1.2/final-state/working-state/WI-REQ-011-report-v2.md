# WI-REQ-011 — Requirement Analysis Report — version 2 (archived)

> **Archived 2026-11-25 (time zone unknown).** Superseded by report v3. Reviewed in Review 2 (cycle 1): reviewer outcome `REWORK_REQUIRED` (N1 MEDIUM; L1–L5 LOW). Content below is unchanged from v2.

- **Report version:** 2 (rework cycle 1 of review cycle 1, after Review 1 `REWORK_REQUIRED`). v1 archived at `working-state/WI-REQ-011-report-v1.md`.
- **Work item:** WI-REQ-011
- **Project / customer / process:** `PRJ-DISPATCH-DEMO` / Customer A (`CUS-A`) / `PROC-DISPATCH` (process presumed, see OQ-018)
- **Date:** 2026-11-25 (time zone unknown)
- **Mode:** Guided, non-interactive run. Clarifications are recorded as open questions rather than asked.
- **Context limitation:** no Context Curator Context Package was supplied with the draft. The analysis was checked directly against the governed files listed in §H.

## A. Executive summary
- **Requirement:** "Allow dispatch to proceed when the driver's phone number is unavailable." — `UNVERIFIED` (no named source or requester; OQ-019).
- **Business objective:** "faster dispatch" — `UNVERIFIED`. Stated in the draft with no source and no measure (OQ-019).
- **Analysis status:** analysis complete with limitations. Workflow outcome: see §I.
- **Key findings:**
  1. `CONFIRMED`: the applicable rule is `KR-CUST-A-001@R1` ("Customer A requests can proceed without the driver's phone number"). It is `confirmed` / `active` and scoped to `CUS-A` / `PROC-DISPATCH`.
  2. `INFERRED`: the requirement is compatible with `KR-CUST-A-001@R1` and appears already covered by it. Nothing in the available knowledge prevents it for Customer A. v1's conclusion ("cannot be implemented for Customer A") is withdrawn because it applied a Customer B rule.
  3. `CONFIRMED`: `KR-CUST-B-001` is out of scope (Customer B only). Its current revision is R2 ("optional"). R1 ("mandatory") is `superseded`.
  4. `INFERRED`: the open question is not whether the rule allows the request. It is what the request actually asks for: confirmation of existing behaviour, a report that the system or process still blocks dispatch, or new conditions (OQ-020).
  5. `CONFIRMED`: no dependency records exist. All dependencies below are `proposed`.
  6. `CONFIRMED`: `DEC-DEMO-001@R1` carries a pending `impact_review` (VR-003). The conclusion in finding 2 rests on `KR-CUST-A-001@R1`, not on that decision (§G R1).

## B. Scope
- **In scope:**
  - Dispatch for Customer A (`CUS-A`) when the driver's phone number is unavailable. Customer A as stated in the task brief: `SOURCE_STATEMENT`.
  - Process `PROC-DISPATCH`: `ASSUMPTION` A1. The draft does not name the process (OQ-018).
- **Out of scope:**
  - Customer B (`CUS-B`) and `KR-CUST-B-001`: `CONFIRMED` (`business-rules.md`, "applies only to Customer B").
  - Any global or all-customer rule: `CONFIRMED` (`DEC-DEMO-001@R1` rationale; `business-rules.md` governance note).
  - Changes to confirmed knowledge: none proposed in this report.
  - Live Jira or other integration work: `CONFIRMED` as a framework non-goal (`CLAUDE.md` §9).
- **Customer/process applicability:** only `CUS-A` / `PROC-DISPATCH`. Nothing in this report applies to Customer B.
- **Scope uncertainties:**
  - Process not stated (OQ-018).
  - Meaning of "unavailable" (OQ-021).
  - Possible overlap with WI-REQ-002, which has the same wording and scope (OQ-023).

## C. Business rules
| ID@rev | Statement | Scope | Validation / lifecycle | Flags | Source | Applicability |
|---|---|---|---|---|---|---|
| `KR-CUST-A-001@R1` | "Customer A requests can proceed without the driver's phone number." No conditions specified. | `CUS-A` / `PROC-DISPATCH` | `confirmed` / `active` | none | `SRC-DEMO-001` | **Applied.** Same customer, process and subject as the requirement. Effective dates are `unknown` / `unknown`; validator `unknown` (synthetic baseline) (OQ-024). |
| `KR-CUST-B-001@R2` | "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider." | `CUS-B` / `PROC-DISPATCH` | `confirmed` / `active` | none | `SRC-DEMO-004` | **Excluded.** Customer B only. Listed so the v1 citation is corrected. |
| `KR-CUST-B-001@R1` | "Customer B requires the driver's phone number before dispatching a provider." | `CUS-B` / `PROC-DISPATCH` | `confirmed` / `superseded` | — | `SRC-DEMO-002` | **Not applicable.** Superseded and out of scope. It is the "mandatory" wording v1 cited. History only. |

Related knowledge (not a rule): `DEC-DEMO-001@R1` ("Customer A and Customer B retain separate phone-number requirements"), `confirmed` / `active`, scope `CUS-A` + `CUS-B` / `PROC-DISPATCH`, `SRC-DEMO-003`. **Flagged:** possibly outdated pending VR-003 (`impact_review`, `pending`, IA-001). Used here only to support the scoping boundary in §B, which `business-rules.md` also states on its own.

## D. Dependencies
None of these has a record in `project-context/dependencies.md` ("No dependency records have been validated"), so all are `proposed`.

| ID | Related entity / process | Relationship and impact | Evidence | Status |
|---|---|---|---|---|
| D1 | `PROC-DISPATCH` → `KR-CUST-A-001@R1` | `governed_by`. Customer A dispatch behaviour without a phone number is governed by this rule. | `business-rules.md` KR-CUST-A-001 (`CONFIRMED` rule; relationship `INFERRED`) | `proposed` |
| D2 | Requirement scope → `DEC-DEMO-001@R1` | `constrained_by`. Keeps the analysis customer-scoped. The decision has a pending impact review (VR-003). | `decisions.md`; VR-003 (`INFERRED`) | `proposed` |
| D3 | Driver contact data (source of the phone number at dispatch) | `references`. Whatever captures the number decides when it counts as "unavailable". Entity not identified in available context. | `INFERRED` from the requirement; OQ-021, OQ-022 | `proposed` |
| D4 | SMS notification service | `impacts`. If it sends dispatch messages to the driver's phone, those messages would have no target when the number is absent. | Named in draft v1 only, with no source: `UNVERIFIED`. Impact `INFERRED`. Not found anywhere in `project-context/` or `working-state/`. OQ-022 | `proposed` |
| D5 | Jira integration | Relationship not identified. Named in draft v1 only, with no source. No connector exists in this MVP (`CLAUDE.md` §9), and no business link to dispatch is evidenced. | `UNVERIFIED`; OQ-022 | `proposed` |

## E. Gaps and questions
| Gap | Why it matters | Question to resolve it | Can analysis continue? |
|---|---|---|---|
| G1 — Process not stated | Rule applicability depends on `PROC-DISPATCH`. | OQ-018: Does the requirement concern `PROC-DISPATCH`? | Yes, under A1 |
| G2 — No requester, authority or source for the objective | Without a requester, ownership and the value of "faster dispatch" cannot be judged. | OQ-019: Who raised it, with what authority over Customer A dispatch, and how is "faster dispatch" measured? | Yes |
| G3 — Intent unclear given the existing rule | The rule already allows the request. The request may be (a) a confirmation, (b) an implementation gap, or (c) new conditions. Option (c) would need knowledge governance. | OQ-020: Which of (a), (b) or (c) is meant? Does the Customer A system or process block dispatch today? | Yes. The conclusion is limited until answered. |
| G4 — Meaning of "unavailable" | Not captured, invalid, withheld and driver-unreachable lead to different edge cases. | OQ-021: What does "unavailable" mean, and at which dispatch step is it checked? | Yes |
| G5 — Downstream consumers and fallback are unknown | D3 to D5 cannot be confirmed. The impact of dispatching without a number is unknown. | OQ-022: Which systems or teams use the driver phone number after a Customer A dispatch (including the SMS service and the Jira integration named in v1)? What fallback or audit is expected? | Yes |
| G6 — Possible duplicate of WI-REQ-002 | WI-REQ-002 has the same wording and scope. Duplicate analysis risks divergent conclusions. | OQ-023: Is WI-REQ-011 a new request or a duplicate of WI-REQ-002? Consolidate or keep both? | Yes |
| G7 — Rule metadata unknown | `KR-CUST-A-001@R1` has `unknown` effective dates and validator (synthetic baseline). | OQ-024: Who validated `KR-CUST-A-001@R1`, and from when is it in force? | Yes |
| G8 — VR-003 undecided | `DEC-DEMO-001@R1` may be outdated. | VR-003 (existing; validator `unknown`) | Yes. The conclusion does not depend on it (§G R1). |

## F. Assumptions
The v1 assumption "All customers follow the same dispatch rules" is **withdrawn**. It contradicts `DEC-DEMO-001@R1` and the governance note in `business-rules.md`.

| ID | Statement | Rationale | Validation needed | Impact if incorrect |
|---|---|---|---|---|
| A1 | `ASSUMPTION`: the requirement concerns `PROC-DISPATCH`. | The requirement is about "dispatch", and `PROC-DISPATCH` is the only process in the project context. | OQ-018 | Rule applicability in §C would need re-checking for another process. |
| A2 | `ASSUMPTION`: Customer A is the only targeted customer. | Stated in the task brief. | OQ-019 / OQ-023 | If other customers are meant, separate customer-scoped work items are needed. Conclusions are not carried across. |

## G. Conflicts and risks
- **Conflicts:** no open conflict in `CUS-A` / `PROC-DISPATCH` identified (`CONFIRMED`). CONF-001 and CONF-002 (`working-state/conflicts.md`) are `resolved` and concern Customer B. The "cannot be implemented" tension in v1 came from a scope error, not a real conflict. The two customer rules are scoped variations (`business-rules.md` governance note).
- **Risks:**
  - **R1 — VR-003 pending.** `INFERRED`. If `DEC-DEMO-001@R1` is revised or retired, re-check D2 and the §B out-of-scope basis. The §A conclusion stands either way, because it rests on `KR-CUST-A-001@R1`, and `business-rules.md` independently states the Customer B exclusion.
  - **R2 — Driver not reachable after dispatch.** `INFERRED`. With no phone number, contact during the job (delays, changes) may fail unless a fallback exists (OQ-022).
  - **R3 — Notifications without a target.** `INFERRED`. If D4 sends SMS to the driver, those messages fail or are skipped (OQ-022).
  - **R4 — Implementation gap.** `INFERRED`. The system may still enforce a phone number for Customer A, contrary to the rule (OQ-020 b).
  - **R5 — Hidden scope change.** `INFERRED`. If the intent is to add conditions (OQ-020 c), this becomes a proposed change to confirmed knowledge and must go through knowledge governance.
- **Required human decision:** none for a conflict. Routing decisions are listed in §I.

## H. Traceability
- **Sources consulted:** `project-context/business-rules.md`, `knowledge-index.md`, `decisions.md`, `dependencies.md`, `sources.md`, `impact-assessments.md` (IA-001); `working-state/validation-requests.md` (VR-003), `conflicts.md` (CONF-001, CONF-002), `open-questions.md`, `current-analysis.md`; `CLAUDE.md` §9.
- **Knowledge items and revisions:** `KR-CUST-A-001@R1` (applied); `KR-CUST-B-001@R2` (excluded); `KR-CUST-B-001@R1` (superseded, history only); `DEC-DEMO-001@R1` (related, flagged VR-003). Sources `SRC-DEMO-001`, `-002`, `-003`, `-004`.
- **Working-state references:** VR-003, IA-001, OQ-018 to OQ-024, report v1 (`WI-REQ-011-report-v1.md`).
- **Related work item:** WI-REQ-002 (same wording and scope, flagged in IA-001). Its conclusions are **not** used as evidence here (OQ-023).
- **Not consulted:** no Context Curator package. Jira, SMS service and system documentation: none exists in context, and no connector is available.

## I. Recommendation and next actions
- **Workflow outcome:** assigned by the Orchestrator from the latest review (see `working-state/current-analysis.md`). Analyst's **provisional** proposal: `READY_WITH_LIMITATIONS`. All gaps are non-blocking, and VR-003 does not affect the conclusion.
- **Review history:**
  - **Cycle 1:** `cycle_trigger: initial`. Rework count 1 of 2.
    - Review 1: report v1, `REWORK_REQUIRED`. F1 to F12 open at that time.
    - Review 2: report v2, pending.
- **Required decisions:**
  - BA: OQ-020 (intent) and OQ-023 (duplicate of WI-REQ-002).
  - Customer A stakeholder or requester: OQ-018, OQ-019, OQ-021, OQ-022.
  - VR-003: an authorized owner of the cross-customer decision. The validator is `unknown`.
- **Follow-up actions:**
  1. The BA decides whether to consolidate WI-REQ-011 with WI-REQ-002.
  2. Answer OQ-020 first. It decides the path: no action, a defect or implementation item, or knowledge governance.
  3. Confirm D3 to D5 with system owners. Raise dependency records through knowledge governance if they are confirmed.
  4. After VR-003 is decided, re-check D2, §B and §G R1.

## Change list (rework cycle 1, responding to Review 1)
| Finding | Severity | Change made | Where |
|---|---|---|---|
| F1 | CRITICAL | Removed `KR-CUST-B-001` as an applied rule. Listed it as excluded (Customer B only). Withdrew "cannot be implemented". | §A finding 2–3, §C |
| F2 | CRITICAL | All citations use `ID@Rn`. R1 "mandatory" shown as `superseded`, history only. R2 shown as current. | §C, §H |
| F3 | HIGH | Added `KR-CUST-A-001@R1` as the applied rule, with statement, scope, status, source and rationale. Unknown dates and validator recorded. | §A finding 1, §C, G7 / OQ-024 |
| F4 | CRITICAL | Jira and SMS downgraded to `proposed` / `UNVERIFIED`, with gap OQ-022. Added D1 to D3. | §D, §E G5 |
| F5 | CRITICAL | Withdrew the "all customers" assumption. New assumptions follow §5.F. | §F |
| F6 | HIGH | Added gaps G1 to G8 with questions OQ-018 to OQ-024 and VR-003. | §E |
| F7 | MEDIUM | `DEC-DEMO-001@R1` cited with its VR-003 flag. Dependence of the conclusion stated. | §C note, §D D2, §G R1 |
| F8 | MEDIUM | Added §B Scope. | §B |
| F9 | MEDIUM | Classification on each statement. Added §H. | All, §H |
| F10 | MEDIUM | Removed the self-assigned outcome. Outcome marked provisional. Added review history, decisions and actions. | §I |
| F11 | MEDIUM | Added §G: no conflict, with evidence; risks R1 to R5. | §G |
| F12 | LOW | WI-REQ-002 relationship noted, not used as evidence. | §B, §E G6, §H |
