# Open Questions

All raised 2026-11-24 (time zone unknown) for work item `WI-REQ-001` (Customer B / `PROC-DISPATCH`). Non-interactive run: recorded rather than asked.

> **Flag for review (IA-001, 2026-11-24):** `KR-CUST-B-001@R1` is superseded by `@R2` (phone number optional).
> - OQ-002 is `answered` by that decision.
> - OQ-001, OQ-003 and OQ-004 to OQ-007 are not settled by it and stay `open`. Their relevance should be re-checked when WI-REQ-001 is re-analysed against R2.
>   - OQ-003 likely no longer affects the rule, because R2 has no conditions.
>   - OQ-004 now concerns the former rule.

### OQ-001 — Requester and authority
- **Question:** Who raised this request, and are they authorized to change Customer B dispatch policy?
- **Why it matters:** Without authority the request cannot proceed to approval of a change to `KR-CUST-B-001@R1`.
- **Related:** VR-001, CONF-001, `KR-CUST-B-001@R1`
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-002 — Intent: replace the rule or add an exception?
- **Question:** Should the Customer B phone-number requirement be removed, or should dispatch proceed only under specific conditions (e.g., fallback contact channel, manual override, time-critical cases)?
- **Why it matters:** Determines the proposed statement, scope boundary, and whether DEC-DEMO-001@R1 is affected.
- **Related:** VR-001, `KR-CUST-B-001@R1`, `DEC-DEMO-001@R1`
- **Owner/validator:** unknown
- **Status:** `answered`
- **Answer:** The requirement was removed without conditions. `KR-CUST-B-001@R2` says "the driver's phone number is optional before dispatching a provider". Source: VR-002 decision, 2026-11-24, Customer B Dispatch Operations business owner, email `DEMO-APPROVAL-EMAIL-001` (`SRC-DEMO-004`). The `DEC-DEMO-001@R1` part continues in VR-003.

### OQ-003 — Meaning of "unavailable"
- **Question:** Does "unavailable" mean not captured, invalid/unverifiable, withheld, or driver unreachable — and at which dispatch step is it checked?
- **Why it matters:** Each meaning implies different conditions, data checks, and risks.
- **Related:** WI-REQ-001
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-004 — Rationale for the existing Customer B rule
- **Question:** Why does Customer B require the driver phone number (contact, safety, contractual, compliance)?
- **Why it matters:** Needed to assess the risk of dispatching without it and to design any compensating control.
- **Related:** `KR-CUST-B-001@R1`, `SRC-DEMO-002`
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-005 — Downstream consumers of the driver phone number
- **Question:** Which systems, notifications, or teams use the driver phone number after dispatch for Customer B?
- **Why it matters:** Dependencies cannot be confirmed; no dependency records exist.
- **Related:** `project-context/dependencies.md`
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-006 — Fallback behaviour and audit
- **Question:** If dispatch proceeds without a phone number, what fallback (alternative contact, later capture, notification to Customer B) and audit trail are expected?
- **Why it matters:** Defines acceptance boundaries for any exception.
- **Related:** VR-001
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-007 — Business objective and expected value
- **Question:** What problem does this request solve for Customer B (e.g., dispatch delays, missing data at source, driver privacy), and what value or measurable outcome is expected?
- **Why it matters:** Workflow Stage 1/3 require the business objective and expected value; without it the trade-off against `KR-CUST-B-001@R1` cannot be assessed by the validator.
- **Related:** WI-REQ-001, VR-001
- **Owner/validator:** unknown
- **Status:** `open`
- **Raised:** 2026-11-24 (rework cycle 1, review 1 finding F2)

> **Re-analysis note (2026-11-25T01:13:43-05:00, WI-REQ-001 review cycle 2, report v3, against `KR-CUST-B-001@R2`):**
> - OQ-001: no longer blocks a rule change (R2 approved); still needed for ownership/acceptance.
> - OQ-003: now concerns the edge case of a present-but-invalid number or unreachable driver.
> - OQ-004: residual-risk input only (concerns former R1).
> - OQ-005, OQ-006, OQ-007: unchanged relevance.
> - New: OQ-016, OQ-017 below.

### OQ-016 — Implementation status under KR-CUST-B-001@R2
- **Question:** Does the Customer B dispatch system or process still block dispatch when the driver phone number is missing, i.e. is the request reporting an implementation gap against `KR-CUST-B-001@R2`, or is it already satisfied?
- **Why it matters:** Decides whether WI-REQ-001 closes as covered by the rule, or becomes an implementation-gap item (dependency D6).
- **Related:** WI-REQ-001, `KR-CUST-B-001@R2`, assumption A3
- **Owner/validator:** unknown
- **Status:** `open`
- **Raised:** 2026-11-25T01:13:43-05:00 (WI-REQ-001 report v3)

### OQ-017 — Effective date of KR-CUST-B-001@R2
- **Question:** From what date is the Customer B phone number optional before dispatch?
- **Why it matters:** The approval stated no effective date (OQ-015); behaviour may be applied before or after R2 is in force.
- **Related:** WI-REQ-001, `KR-CUST-B-001@R2`, VR-002, `SRC-DEMO-004`
- **Owner/validator:** Customer B Dispatch Operations business owner (approver of VR-002), if available
- **Status:** `open`
- **Raised:** 2026-11-25T01:13:43-05:00 (WI-REQ-001 report v3)

---

## WI-REQ-002 — Customer A (`CUS-A`) / `PROC-DISPATCH`
> **Flag for review (IA-001, 2026-11-24):** No Customer A question is settled by the VR-002 decision; all stay `open`. OQ-014 (the basis for the customer difference) should be re-checked against `KR-CUST-B-001@R2` and VR-003.

All raised 2026-11-24 (time zone unknown). Non-interactive run. These are Customer A records only: answers must not be reused for Customer B (OQ-001–OQ-007), or the other way round (`DEC-DEMO-001@R1`).

### OQ-008 — Requester and authority (Customer A)
- **Question:** Who raised this request for Customer A, and what is their role or authority over Customer A dispatch?
- **Why it matters:** Establishes whether the request is a legitimate Customer A need, and who can confirm any extra conditions.
- **Related:** WI-REQ-002, `KR-CUST-A-001@R1`
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-009 — Why request what the rule already allows?
- **Question:** `KR-CUST-A-001@R1` already allows Customer A requests to proceed without the driver's phone number. Is this request (a) a confirmation of existing behaviour, (b) a report that the system or process blocks dispatch anyway (an implementation gap), or (c) a wish to add conditions (e.g., only when "unavailable", with fallback)?
- **Why it matters:** (a) needs no change; (b) is a defect or implementation dependency; (c) would be a proposed change to confirmed knowledge and needs governance.
- **Related:** WI-REQ-002, `KR-CUST-A-001@R1`
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-010 — Meaning of "unavailable" (Customer A)
- **Question:** For Customer A, does "unavailable" mean not captured, invalid, withheld, or driver unreachable, and at which dispatch step?
- **Why it matters:** Only relevant if the intent is to add conditions (OQ-009 c). Under the current rule, dispatch may proceed without the number regardless of the reason.
- **Related:** WI-REQ-002
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-011 — Business objective and expected value (Customer A)
- **Question:** What problem does this solve for Customer A, and what value is expected?
- **Why it matters:** Needed to judge whether any action beyond the existing rule is warranted.
- **Related:** WI-REQ-002
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-012 — Downstream consumers and fallback (Customer A)
- **Question:** Which systems, notifications, or teams use the driver phone number after a Customer A dispatch, and what fallback or audit is expected when it is absent?
- **Why it matters:** No dependency records exist; downstream impact of dispatching without a number is unknown.
- **Related:** WI-REQ-002, `project-context/dependencies.md`
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-013 — Relationship to WI-REQ-001 (Customer B)
- **Question:** Was this one request covering several customers, split into WI-REQ-001 (Customer B) and WI-REQ-002 (Customer A)? Is Customer A targeting intended?
- **Why it matters:** `DEC-DEMO-001@R1` requires the customers' phone-number requirements to stay separate; a global intent would affect both work items.
- **Related:** WI-REQ-001, WI-REQ-002, `DEC-DEMO-001@R1`
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-014 — Business basis for the Customer A rule
- **Question:** Why does `KR-CUST-A-001@R1` allow Customer A dispatch without the driver phone number, and what business basis (contractual, operational, other) underlies the customer-specific difference from Customer B?
- **Why it matters:** The user asked why the rules differ. The sources (`SRC-DEMO-001`, `SRC-DEMO-003`) record that they differ, but not why. Customer B's rationale (OQ-004) must not be reused.
- **Related:** WI-REQ-002, `KR-CUST-A-001@R1`, `DEC-DEMO-001@R1`
- **Owner/validator:** unknown
- **Status:** `open`
- **Raised:** 2026-11-24 (WI-REQ-002 rework cycle 1, review 1 finding F2). Analysis can continue meanwhile.

> **Re-analysis note (2026-11-25T01:23:42-05:00, WI-REQ-002 review cycle 2, report v3, against `KR-CUST-B-001@R2`):**
> - OQ-014 reframed: the question now concerns the business basis for `KR-CUST-A-001@R1` only. Under `KR-CUST-B-001@R2` the two rules appear the same in substance (`INFERRED`); whether any substantive customer difference remains is for VR-003, not this question.
> - OQ-008 to OQ-013: relevance unchanged. Status of all stays `open`.

---

## WI-REQ-011 — Customer A (`CUS-A`) / `PROC-DISPATCH` (process assumed, A1)

All raised 2026-11-25 (time zone unknown) in report v2/v3 of WI-REQ-011. Non-interactive run: recorded rather than asked. These are WI-REQ-011 records. Where a WI-REQ-002 counterpart exists, it is named for possible consolidation (OQ-023). Answers are not carried across until the BA decides.

### OQ-018 — Process scope
- **Question:** Does the requirement concern `PROC-DISPATCH`?
- **Why it matters:** Applicability of `KR-CUST-A-001@R1` depends on the process (assumption A1).
- **Related:** WI-REQ-011, `KR-CUST-A-001@R1`
- **Owner/validator:** unknown (requester or Customer A stakeholder)
- **Status:** `open`

### OQ-019 — Requester, authority and objective measure
- **Question:** Who raised the requirement, and with what authority over Customer A dispatch? How is the stated objective "faster dispatch" measured?
- **Why it matters:** Requirement, objective and customer targeting (A2) are `UNVERIFIED` without a source.
- **Related:** WI-REQ-011. WI-REQ-002 counterparts: OQ-008, OQ-011.
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-020 — Intent given the existing rule
- **Question:** `KR-CUST-A-001@R1` already allows Customer A dispatch without the driver's phone number. Is the request (a) a confirmation of existing behaviour, (b) a report that the system or process still blocks dispatch (an implementation gap, D6), or (c) a wish to add conditions?
- **Why it matters:** (a) needs no change. (b) is a defect or implementation item. (c) is a proposed change to confirmed knowledge and needs knowledge governance.
- **Related:** WI-REQ-011, `KR-CUST-A-001@R1`. WI-REQ-002 counterpart: OQ-009.
- **Owner/validator:** BA, with the requester
- **Status:** `open`

### OQ-021 — Meaning of "unavailable"
- **Question:** For this request, does "unavailable" mean not captured, invalid, withheld, or driver unreachable, and at which dispatch step?
- **Why it matters:** Each meaning leads to different edge cases and data checks.
- **Related:** WI-REQ-011. WI-REQ-002 counterpart: OQ-010.
- **Owner/validator:** unknown
- **Status:** `open`

### OQ-022 — Downstream consumers, fallback and audit
- **Question:** Which systems or teams use the driver phone number after a Customer A dispatch, including the SMS notification service and the Jira integration named in draft v1? What fallback or audit is expected when the number is absent?
- **Why it matters:** Dependencies D3–D5 are `proposed` / `UNVERIFIED`. No dependency records exist.
- **Related:** WI-REQ-011, `project-context/dependencies.md`. WI-REQ-002 counterpart: OQ-012.
- **Owner/validator:** unknown (system owners)
- **Status:** `open`

### OQ-023 — Relationship to WI-REQ-002
- **Question:** Is WI-REQ-011 a new request or a duplicate of WI-REQ-002 (same wording, Customer A)? Should they be consolidated, or kept as separate work items?
- **Why it matters:** Parallel analyses of the same request risk divergent conclusions.
- **Related:** WI-REQ-011, WI-REQ-002. Related WI-REQ-002 question: OQ-013.
- **Owner/validator:** BA
- **Status:** `open`

### OQ-024 — Validator and effective dates of KR-CUST-A-001@R1
- **Question:** Who validated `KR-CUST-A-001@R1`, and from when is it in force?
- **Why it matters:** Recorded as `unknown` (synthetic baseline). This limits confidence in the applied rule's currency.
- **Related:** WI-REQ-011, `KR-CUST-A-001@R1`, `SRC-DEMO-001`. Related WI-REQ-002 question: OQ-014 (basis of the rule).
- **Owner/validator:** unknown (rule owner not identified)
- **Status:** `open`

---

## Knowledge governance (not tied to a single work item)

### OQ-015 — Scope and authority of "driver phone number is now optional before dispatch"
- **Question:** Which customer(s) does this statement apply to: all customers, Customer A, or Customer B? Who decided it, when does it take effect, and what evidence records it?
- **Why it matters:** The answer decides whether this is a duplicate (Customer A), the same change as VR-001 (Customer B), or a global change that conflicts with `KR-CUST-B-001@R1` and `DEC-DEMO-001@R1`.
- **Related:** VR-002, VR-001, CONF-001, `KR-CUST-A-001@R1`, `KR-CUST-B-001@R1`, `DEC-DEMO-001@R1`
- **Owner/validator:** unknown (the user who supplied the statement is asked first)
- **Status:** `answered`
- **Answer (2026-11-24):**
  - **Scope:** `CUS-B` / `PROC-DISPATCH` only. No global rule was approved.
  - **Authority:** Customer B Dispatch Operations business owner (synthetic demo role).
  - **Evidence:** email `DEMO-APPROVAL-EMAIL-001` (`SRC-DEMO-004`), as stated by the BA.
  - **Effective date:** not stated (`unknown`).
  - **Source:** VR-002 decision, CHG-001.
- **Raised:** 2026-11-24
- **Partial answer (2026-11-24, user in session):** "This change applies to Customer B too; the phone number is now optional." Scope: `CUS-B`, plus `CUS-A` implied by "too". This created CONF-002.

### OQ-025 — Authority, evidence, conditions and effective date of "Customer A now requires the driver's phone number"
- **Question:** Who decided that Customer A requires the driver's phone number before dispatch, with what authority, recorded where, and from what date? Is it required in all cases, or are there exceptions or a fallback when the number is unavailable?
- **Why it matters:** Without an authorized decision and evidence, `KR-CUST-A-001@R1` cannot be revised. Conditions determine the R2 statement and the impact on WI-REQ-002 / WI-REQ-011.
- **Related:** VR-004, CONF-003, `KR-CUST-A-001@R1`, `DEC-DEMO-001@R1`, OQ-008, OQ-024
- **Owner/validator:** unknown (Customer A operations lead is asked first; policy owner to be identified)
- **Status:** `answered`
- **Answer:** No authorized decision supports the statement. The authorized Customer A business owner (synthetic role) rejected the proposal: VR-004, reference `DEMO-REJECTION-001`, dated 2026-11-24 as stated by the user. Conditions and effective date are moot. `KR-CUST-A-001@R1` stays in force.
- **Raised:** 2026-11-25

When adding a question, include:
- Question ID
- Question
- Why it matters
- Related requirement/rule
- Owner/validator if known
- Status (`open | answered | deferred`)
- Answer source and date when resolved
