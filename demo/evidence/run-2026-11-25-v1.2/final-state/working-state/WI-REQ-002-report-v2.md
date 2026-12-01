# Requirement Analysis Report — WI-REQ-002

- **Report version:** 2 (rework cycle 1 of 2, review cycle 1)
- **Date:** 2026-11-24 (time zone unknown)
- **Project / customer / process:** `PRJ-DISPATCH-DEMO` / Customer A (`CUS-A`) / `PROC-DISPATCH`
- **Mode:** Non-interactive run. Clarifications are recorded as open questions, and limitations are labelled.
- **Data note:** All project knowledge is synthetic demonstration data (`project-overview.md`).
- **Related work item:** WI-REQ-001 uses the same wording for Customer B. It is analysed separately and nothing from it is applied here (`DEC-DEMO-001@R1`).

## Change list (v1 → v2, addressing Review 1)
- **F1 (MEDIUM):** The §I follow-up now says only that a VR-001 decision does not change whether `KR-CUST-A-001@R1` applies or the Customer A conclusion. Added proposed dependency D5 (§D) and risk R4 (§G): if VR-001 is approved, `DEC-DEMO-001@R1` may need an `impact_review`. The "why the rules differ" explanation and D2 would then need re-checking. Both are `INFERRED`, with VR-001 as evidence. The §A wording on VR-001 was narrowed to match. The Orchestrator also annotated the "Follow-up / impacted work" field of VR-001 in `working-state/validation-requests.md` so that the post-decision impact analysis includes WI-REQ-002 (a task-state cross-reference only; VR-001's request, scope and status are unchanged).
- **F2 (MEDIUM):** Added OQ-014 (business basis for the Customer A rule and the customer difference) to `working-state/open-questions.md`. It is cited in §A, as a new §E row (the old "not raised" row is replaced), and in §H.
- **F3 (LOW):** The "Why the rules differ" section now bases `CONFIRMED` on `DEC-DEMO-001@R1` and on `KR-CUST-A-001@R1`. The content of `KR-CUST-B-001@R1` is labelled `SOURCE_STATEMENT` (`SRC-DEMO-002`, confirmed for `CUS-B`, not applied here). The Result bullets are now classified, and the Customer B contrast is marked as quoted from CONF-001. In §B, "handled in WI-REQ-001" is split into a separate `SOURCE_STATEMENT`.
- **F4 (LOW):** In §B, "Conditions and exceptions" is split: the record text is `CONFIRMED`, and "the reason does not matter" is `INFERRED`.
- **F5 (LOW):** In §A, "Analysis status" now cites the objective (OQ-011) and the intent (OQ-009).

## A. Executive summary
- **Requirement:** "Allow dispatch to proceed when the driver's phone number is unavailable." — `UNVERIFIED` (from the task brief; no named stakeholder, document or meeting).
- **Business objective:** `OPEN_QUESTION` — the problem and expected value are not identified in available context (OQ-011).
- **Analysis status:** All four areas are addressed. No conflict was found. Open questions remain about the business objective (OQ-011) and the intent of the request (OQ-009).
- **Key findings:**
  1. `CONFIRMED` — `KR-CUST-A-001@R1` applies: "Customer A requests can proceed without the driver's phone number." It sets no additional conditions.
  2. `INFERRED` — The request is **compatible with and appears fully covered by** `KR-CUST-A-001@R1`. If the number is unavailable, the request proceeds without it, which the rule already allows. This is not a `CONFLICT`. It is also not an exact duplicate, because the wording and the trigger ("unavailable") differ.
  3. `CONFIRMED` — `KR-CUST-B-001@R1` (Customer B must have the phone number) does **not** apply. It is scoped to Customer B only. See "Why the applicable rule differs from Customer B" below.
  4. `OPEN_QUESTION` — Why would someone request behaviour the rule already allows? It could be a confirmation, a gap in how the rule is implemented, or a wish to add conditions (OQ-009). The answer decides whether anything needs to be done.
  5. `SOURCE_STATEMENT` — `project-context/dependencies.md` says "No dependency records have been validated for this synthetic project", so every dependency in §D is `proposed`.

### Why the applicable rule differs from Customer B
- `CONFIRMED` — `DEC-DEMO-001@R1` (source `SRC-DEMO-003`, scope `CUS-A` + `CUS-B`) decides that "Customer A and Customer B retain separate phone-number requirements". Its rationale: "Customer-specific behavior must remain explicit and must not be collapsed into a global rule."
- `CONFIRMED` — `KR-CUST-A-001@R1` (`CUS-A` / `PROC-DISPATCH`, source `SRC-DEMO-001`) says Customer A requests can proceed without the number. It is marked "This rule applies only to Customer A."
- `SOURCE_STATEMENT` — `KR-CUST-B-001@R1` (`SRC-DEMO-002`) says Customer B requires the number before dispatch. It is marked "This rule applies only to Customer B." It is confirmed for `CUS-B` only and is quoted here for contrast, not applied.
- `SOURCE_STATEMENT` — `project-context/business-rules.md` (governance note) says: "The two rules are scoped variations, not a conflict. Never generalize either rule to all customers."
- **Result:**
  - `SOURCE_STATEMENT` — For Customer B, the same wording was recorded as contradicting that customer's rule (quoted from WI-REQ-001 record CONF-001 / VR-001, `pending`). It is not applied here.
  - `INFERRED` — For Customer A, the request is consistent with `KR-CUST-A-001@R1`.
  - `INFERRED` — Similar wording does not mean the same scope applies. The governing rule depends on the customer scope.
- `OPEN_QUESTION` (OQ-014) — The **business reason** the customers differ (for example contractual, safety or operational) is not identified in available context. The sources record that the rules differ, but not why. I have not supplied a reason, and Customer B's rationale question (OQ-004) is not reused.
- `INFERRED` — The pending Customer B decision (VR-001) does not change whether `KR-CUST-A-001@R1` applies. VR-001 is a `knowledge_change` request scoped to `CUS-B`. However, if VR-001 is approved (especially by replacing the Customer B rule), `DEC-DEMO-001@R1` may need an `impact_review`, as the VR-001 record itself notes. This explanation would then need re-checking (D5, R4).

## B. Scope
- **In scope:** `INFERRED` (from the requirement wording and the scope given in the task brief) — the Customer A dispatch process (`PROC-DISPATCH`): whether dispatch can proceed when the driver phone number is unavailable.
- **Out of scope:**
  - `CONFIRMED` — Customer B is governed separately (`DEC-DEMO-001@R1`).
  - `SOURCE_STATEMENT` — Customer B's version of this request is handled in WI-REQ-001 (`working-state/current-analysis.md`).
  - `CONFIRMED` — Any global or all-customer rule (`DEC-DEMO-001@R1`).
  - `INFERRED` — Processes other than dispatch, technical solution design, and story writing. None of these were requested, and story design is not part of this workflow.
- **Customer/process applicability:** `UNVERIFIED` — `CUS-A` / `PROC-DISPATCH`, as stated in the task brief, which names no source. The Customer-A-only reading rests on assumption A1 (§F) and OQ-013.
- **Definition used:** `SOURCE_STATEMENT` — "Dispatch" = "Process of assigning or sending a service request to a provider" (`project-context/glossary.md`; demo definition marked "confirmed for this synthetic scenario"; no SRC ID).
- **Conditions and exceptions:**
  - `CONFIRMED` — `KR-CUST-A-001@R1` records "No additional conditions specified in the demonstration fixture".
  - `INFERRED` — So under the current rule, the reason the number is missing does not matter.
- **Scope uncertainties:**
  - `OPEN_QUESTION` (OQ-009): confirmation, implementation gap, or new conditions?
  - `OPEN_QUESTION` (OQ-010): what "unavailable" means. This matters only if conditions are to be added.
  - `OPEN_QUESTION` (OQ-013): is this one request covering several customers, split across WI-REQ-001 and WI-REQ-002?

## C. Business rules

| ID@rev | Statement | Scope | Validation / lifecycle | Impact flags | Source | Applicability |
|---|---|---|---|---|---|---|
| `KR-CUST-A-001@R1` | "Customer A requests can proceed without the driver's phone number." Conditions: none specified. | `CUS-A` / `PROC-DISPATCH` | `confirmed` / `active` | none | `SRC-DEMO-001` | **Applies** — `CONFIRMED`. Same customer, process and subject. The requirement is consistent with it and appears to be covered by it. |
| `DEC-DEMO-001@R1` (decision) | "Customer A and Customer B retain separate phone-number requirements." | `CUS-A` + `CUS-B` / `PROC-DISPATCH` | `confirmed` / `active` | none | `SRC-DEMO-003` | **Applies** — `CONFIRMED`. Keeps this analysis Customer A only and prevents carrying conclusions over to or from Customer B. |
| `KR-CUST-B-001@R1` | "Customer B requires the driver's phone number before dispatching a provider." | `CUS-B` / `PROC-DISPATCH` | `confirmed` / `active` | none | `SRC-DEMO-002` | **Excluded** — Customer B only. Listed so the difference is visible; not applied. |

Superseded revisions: none. The only change-log entry is CHG-000 (baseline R1). Index and source files agree on all revisions.

## D. Dependencies
All dependencies are `proposed` (see §A finding 5).

| # | Related entity | Relationship and impact | Evidence | Status |
|---|---|---|---|---|
| D1 | `KR-CUST-A-001@R1` | `INFERRED` — The requirement is governed by this rule. No rule change is needed for the requirement as worded. | Same scope and subject | `proposed` |
| D2 | `DEC-DEMO-001@R1` | `INFERRED` — Constrains the requirement to Customer A. Any expansion beyond Customer A would need separate governance. | Decision scope includes `CUS-A` | `proposed` |
| D3 | Dispatch implementation for Customer A (system or process that runs the pre-dispatch check) | `INFERRED` — If the request reports that dispatch is blocked anyway (OQ-009 b), the implementation may not match the rule. System not identified in available context. | Request wording "Allow…" | `proposed` |
| D4 | Downstream consumers of the driver phone number for Customer A | `INFERRED` — Could be affected when dispatch proceeds without a number. Not identified in available context (OQ-012). | None beyond inference | `proposed` |
| D5 | VR-001 (Customer B `knowledge_change`, `pending`) | `INFERRED` — Decision dependency. If VR-001 is approved, `DEC-DEMO-001@R1` may need an `impact_review`. This report's scope constraint (D2) and its "why the rules differ" explanation would then need re-checking. Whether `KR-CUST-A-001@R1` applies, and the Customer A conclusion, are unaffected. | VR-001 "Business impact" field in `working-state/validation-requests.md` | `proposed` |

## E. Gaps and questions

| Gap | Why it matters | Question | Can analysis continue? |
|---|---|---|---|
| Intent behind the request (OQ-009) | Decides between no action, a defect or implementation fix, or a knowledge change proposal | Confirmation, implementation gap, or new conditions? | Yes. Conclusion is limited until answered. |
| Requester and authority (OQ-008) | Needed if any change or condition is proposed | Who raised it, and what is their authority over Customer A dispatch? | Yes |
| Business objective and value (OQ-011) | Needed to judge whether action is warranted | What problem does it solve and what value is expected? | Yes, with limitation |
| Meaning of "unavailable" (OQ-010) | Matters only if conditions are added | Not captured, invalid, withheld, or unreachable? At which step? | Yes |
| Downstream consumers, fallback and audit (OQ-012) | D4 cannot be confirmed | Which systems or teams use the number, and what fallback or audit is expected? | Yes. Dependencies stay `proposed`. |
| Relationship to WI-REQ-001 (OQ-013) | A global intent would breach `DEC-DEMO-001@R1` and affect both items | Was this one request split by customer? | Yes |
| Business basis for the Customer A rule and the customer difference (OQ-014) | The user asked why the rules differ. The sources record the difference but not the reason. | Why does `KR-CUST-A-001@R1` not require the number, and what basis underlies the difference? | Yes. The rules are confirmed as scoped regardless of the reason. |
| Effective dates and validator of `KR-CUST-A-001@R1` are `unknown` | Freshness and authority of the baseline rule | — (synthetic baseline) | Yes. Recorded as a limitation. |

## F. Assumptions

| Statement | Rationale | Validation needed | Impact if incorrect |
|---|---|---|---|
| `ASSUMPTION` A1: The request targets Customer A only and is not meant to create a rule for all customers. | The task brief names Customer A. | OQ-008 / OQ-013 | A global intent would conflict with `DEC-DEMO-001@R1` and with `KR-CUST-B-001@R1`. |
| `ASSUMPTION` A2: The request does not intend to *narrow* the current rule. For example, it does not mean proceeding without the number **only** when it is unavailable, which would block dispatch when the number is merely not provided. | The rule sets no conditions, and the request reads as permissive. | OQ-009 | If narrowing is intended, it is a change to `KR-CUST-A-001@R1` and needs a `knowledge_change` validation request. |

## G. Conflicts and risks
- **Conflicts:** none for Customer A. `INFERRED` after scope comparison: same scope as `KR-CUST-A-001@R1`, with compatible conditions. CONF-001 is Customer B only and excluded.
- **Governance checkpoint:** I ran the `knowledge-governance` assessment. Result: compatible, and appears covered by `KR-CUST-A-001@R1`. No change to durable knowledge is proposed, so no validation request was raised. It would be required if OQ-009 (c) or A2 shows that conditions are intended.
- **Risks:**
  - R1 `INFERRED`: Scope leakage. Applying the Customer B rule here, or this conclusion to Customer B, would violate `DEC-DEMO-001@R1`.
  - R2 `INFERRED`: If dispatch is blocked in practice (OQ-009 b), the implementation does not match the confirmed rule.
  - R3 `INFERRED`: Dispatching without a number may affect downstream contact or notifications (OQ-012). The rule already accepts this for Customer A, but the operational effects are not documented.
  - R4 `INFERRED`: If VR-001 (Customer B) is approved, `DEC-DEMO-001@R1` may need an `impact_review` (VR-001 record). This report's scope constraint and its "why the rules differ" explanation could then be outdated, and WI-REQ-002 should be included in that impact analysis (D5).

## H. Traceability
- **Sources consulted:** `SRC-DEMO-001`, `SRC-DEMO-002`, `SRC-DEMO-003` (through the registers); the user task brief (2026-11-24).
- **Files read (through the Context Curator and the Orchestrator):**
  - `project-context/`: `business-rules.md`, `knowledge-index.md`, `decisions.md`, `dependencies.md`, `glossary.md`, `sources.md`, `knowledge-change-log.md`, `impact-assessments.md`, `project-overview.md`
  - `working-state/`: `current-analysis.md`, `conflicts.md`, `validation-requests.md`, `open-questions.md`
- **Knowledge revisions applied:** `KR-CUST-A-001@R1`, `DEC-DEMO-001@R1`. Excluded: `KR-CUST-B-001@R1`. No review flags.
- **Working-state references:** OQ-008 to OQ-014 (Customer A). VR-001 is cited as evidence for D5 and R4 only. CONF-001, VR-001 and OQ-001 to OQ-007 are Customer B records and were reviewed only to confirm they are excluded.
- **Working-state changes made for this work item:** OQ-008 to OQ-014 added to `open-questions.md`; a cross-reference to WI-REQ-002 added to the VR-001 "Follow-up / impacted work" field in `validation-requests.md` (rework for F1); `current-analysis.md` updated.
- **Project-context changes:** none.

## I. Recommendation and next actions
- **Workflow outcome (set by the Orchestrator from Review 2):** `READY_WITH_LIMITATIONS`. The reviewer outcome was `QUALITY_PASSED`. No conflict or pending validation request affects the Customer A requirement, and no blocking open question remains. OQ-008 to OQ-014 and assumptions A1 and A2 are non-blocking, labelled limitations (workflow contract §6 mapping). This is not a business approval.
- **Review history:**
  - **Review cycle 1** — `cycle_trigger: initial`; rework count 1 of 2.
    - Review 1 — report v1 — `REWORK_REQUIRED`. Findings: F1 and F2 (MEDIUM), F3 to F5 (LOW). All are addressed in v2 (see the change list).
    - Review 2 — report v2 — `QUALITY_PASSED`. F1 to F5 were verified as resolved. One new LOW finding (N1: the VR-001 annotation was not recorded in the report) was corrected afterwards in the change list and §H. That correction covers a LOW finding only, so it is not material and needs no re-review (workflow §4 Stage 5, rule 6). Unresolved findings: none.
- **Required decisions:** none for knowledge validation at present. If OQ-009 shows conditions are intended, an authorized Customer A owner must decide a `knowledge_change` request.
- **Follow-up actions:**
  1. Answer OQ-009 first, because it decides the path: no action, defect investigation, or governance.
  2. Answer OQ-008 and OQ-010 to OQ-014.
  3. Keep WI-REQ-001 and WI-REQ-002 separate. A Customer B decision on VR-001 does not change whether `KR-CUST-A-001@R1` applies or the Customer A conclusion. If VR-001 is approved, include WI-REQ-002 in the impact analysis on `DEC-DEMO-001@R1` (D5, R4).
