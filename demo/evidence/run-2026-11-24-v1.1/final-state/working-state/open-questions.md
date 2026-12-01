# Open Questions

When adding a question, include:
- Question ID
- Question
- Why it matters
- Related requirement/rule
- Owner/validator if known
- Status (`open | answered | deferred`)
- Answer source and date when resolved

All questions below recorded 2026-11-24T19:57-05:00 for WI-REQ-001 (non-interactive run; not asked to stakeholder yet).

### OQ-001 — Requester, authority and intended customer scope
- **Question:** Who raised the request, in what role, do they have authority to change Customer B dispatch policy, and for which customer(s) is the change intended (Customer B only, or others)? *(customer-scope part added 2026-11-24, rework cycle 2, finding RF-008)*
- **Why it matters:** Determines whether VR-001 can be routed to the right validator; without authority the request cannot change KR-CUST-B-001. The intended-scope answer validates report assumption A1; if broader than Customer B, DEC-DEMO-001 and Customer A scope are affected and the analysis must be redone.
- **Related:** KR-CUST-B-001@R1, VR-001, CONF-001, report assumption A1, WI-REQ-001 customer scope
- **Owner/validator:** BA / unknown
- **Status:** `open` (blocking for conclusion)
- **Cross-reference (flag_for_review, 2026-11-24T20:07-05:00):** The identical request was also raised for Customer A as WI-REQ-002 (see OQ-007). This may indicate a multi-customer request, which bears on WI-REQ-001 assumption A1. Not established; same-requester status unknown.

### OQ-002 — Meaning of "unavailable"
- **Question:** Does "unavailable" mean not captured in the system, invalid/unverified format, driver unreachable on the number, or driver not yet assigned at dispatch time?
- **Why it matters:** Each meaning implies different system behavior, data checks, and scope of the exception. "Unavailable" is not defined in `project-context/glossary.md`. The answer also decides whether CONF-001 is a real conflict: "not captured" / "driver not yet assigned" contradict KR-CUST-B-001@R1; "invalid" depends on whether "available" means a valid, usable number (undetermined); "unreachable" (number on record) may not contradict the rule's condition at all.
- **Related:** KR-CUST-B-001@R1 condition
- **Owner/validator:** Requester / unknown
- **Status:** `open` (blocking for target behavior)
- **Flag for review (IA-001, 2026-11-24T20:17-05:00):** `KR-CUST-B-001@R2` makes the number optional with no conditions, so CONF-001 is resolved and this question no longer decides whether there is a conflict. Reassess in the WI-REQ-001 re-run; it may still matter for the "driver not yet assigned" reading.

### OQ-003 — Permanent change or conditional exception
- **Question:** Should the phone-number requirement be removed for Customer B, or should dispatch proceed only under defined conditions (e.g., fallback contact, time limit, later capture, notification)?
- **Why it matters:** Defines the proposed revision for VR-001 and acceptance criteria.
- **Related:** VR-001
- **Owner/validator:** Authorized Customer B decision-maker / unknown
- **Status:** `answered`. The requirement is removed for Customer B, with no conditions stated. Answer source: DEMO-APPROVAL-EMAIL-001 (`SRC-DEMO-004`), Customer B Dispatch Operations business owner, 2026-11-24. Applied as `KR-CUST-B-001@R2` (IA-001).

### OQ-004 — Driver vs. provider at dispatch
- **Question:** At dispatch, is the driver always known? Is the rule checked at provider assignment or at sending?
- **Why it matters:** The rule ties the driver's phone to provider dispatch; the glossary links driver to provider only loosely ("associated with").
- **Related:** KR-CUST-B-001@R1, glossary "Driver", "Dispatch"
- **Owner/validator:** Dispatch process owner / unknown
- **Status:** `open` (non-blocking for gap identification)

### OQ-005 — Downstream use of the phone number
- **Question:** Which downstream steps or parties (customer notification, provider/driver contact, tracking, support) use the driver's phone number for Customer B, and what fallback applies if it is missing?
- **Why it matters:** Identifies dependencies and the operational risk of dispatching without it; not identified in available context.
- **Related:** KR-CUST-B-001@R1
- **Owner/validator:** Dispatch process owner / unknown
- **Status:** `open` (non-blocking)

### OQ-006 — Business objective and expected value
- **Recorded:** 2026-11-24T19:57-05:00 (added in rework cycle 1, finding RF-002)
- **Question:** What problem does the request solve for Customer B dispatch (e.g., dispatch delays or blocked jobs), how often is the driver's phone number unavailable, and what is the cost or service impact of a blocked dispatch?
- **Why it matters:** Workflow Stage 1 requires the business objective; it informs whether a conditional exception (VR-001 option b) or full removal (option c) is justified, and is needed for the decision-maker to weigh the operational risk.
- **Related:** WI-REQ-001, VR-001, report assumption A2
- **Owner/validator:** Requester / unknown
- **Status:** `open` (blocking for a concluded recommendation on VR-001 options; non-blocking for rule/scope/gap analysis)
- **Flag for review (IA-001, 2026-11-24T20:17-05:00):** VR-001 is decided, so this no longer blocks the choice of option. Reassess in the WI-REQ-001 re-run; it is still useful context.

---

Questions below recorded 2026-11-24T20:07-05:00 for **WI-REQ-002** (Customer A / PROC-DISPATCH; non-interactive run; not asked yet). They are Customer A-scoped and independent of the Customer B questions above. **Cross-reference (2026-11-24):** OQ-007 to OQ-011 also apply to **WI-REQ-011** (same wording and customer; see OQ-014).

### OQ-007 — Requester, authority and relation to WI-REQ-001
- **Question:** Who raised the Customer A request, in what role, for which customer(s), and is it the same request as WI-REQ-001 (Customer B)?
- **Why it matters:** Traceability of the requirement; if one multi-customer request, both analyses must keep scopes separate (DEC-DEMO-001@R1) and WI-REQ-001 assumption A1 must be revisited. No change to KR-CUST-A-001 is proposed, so authority is not needed for a knowledge decision.
- **Related:** WI-REQ-002, KR-CUST-A-001@R1, OQ-001, DEC-DEMO-001@R1
- **Owner/validator:** BA / unknown
- **Status:** `open` (non-blocking)

### OQ-008 — Meaning of "unavailable" for Customer A
- **Question:** For Customer A, does "unavailable" mean not captured, invalid/unverified, driver unreachable on a recorded number, or driver not yet assigned at dispatch?
- **Why it matters:** Under the first three readings, the request duplicates KR-CUST-A-001@R1 ("can proceed without the driver's phone number"). "Driver not yet assigned" is about dispatching with no driver, which the rule does not address; that would need separate analysis and possibly new knowledge. "Unavailable" is not defined in `project-context/glossary.md`.
- **Related:** WI-REQ-002, KR-CUST-A-001@R1
- **Owner/validator:** Requester / unknown
- **Status:** `open` (non-blocking for the phone-number conclusion; blocking only if the answer is "driver not yet assigned")

### OQ-009 — Business objective and current-state problem
- **Question:** Since KR-CUST-A-001@R1 already allows Customer A dispatch without the driver's phone number, what problem prompted the request? Is Customer A dispatch being blocked today (e.g., the system does not implement the rule), or is the request seeking confirmation, or something else? What is the expected value?
- **Why it matters:** Determines whether the follow-up is no action, an implementation/compliance check of the existing rule, or a different requirement.
- **Related:** WI-REQ-002, KR-CUST-A-001@R1, report v1 assumption A2
- **Owner/validator:** Requester / unknown
- **Status:** `open` (non-blocking for rule/scope analysis; determines next action)

### OQ-010 — Downstream use of the phone number for Customer A
- **Question:** Which downstream steps or parties use the driver's phone number for Customer A, and what happens when it is missing?
- **Why it matters:** Operational risk and dependencies; not identified in available context. The rule allows dispatch without it, but the handling is not defined.
- **Related:** WI-REQ-002, KR-CUST-A-001@R1, OQ-011, report v2 assumption A4
- **Owner/validator:** Dispatch process owner / unknown
- **Status:** `open` (non-blocking)

### OQ-011 — Conditions of KR-CUST-A-001
- **Recorded:** 2026-11-24T20:07-05:00 (WI-REQ-002 rework cycle 1, finding RF-001)
- **Question:** KR-CUST-A-001@R1 records "No additional conditions specified in the demonstration fixture." Is the rule actually unconditional, or do conditions exist that were not captured (e.g., fallback contact, later capture, notification)?
- **Why it matters:** The conclusion that the request duplicates the rule and needs no exception relies on the rule being unconditional (report v2 assumption A4). If conditions exist, the request may need an exception or the rule may need a revision proposal.
- **Related:** WI-REQ-002, KR-CUST-A-001@R1, OQ-010
- **Owner/validator:** Knowledge owner for Customer A dispatch rules / unknown
- **Status:** `open` (non-blocking; a "conditions exist" answer would reopen the analysis)

### OQ-012 — Business reason Customer A and Customer B differ
- **Recorded:** 2026-11-24T20:07-05:00 (WI-REQ-002 rework cycle 1, finding RF-008)
- **Question:** What is the business reason Customer A may dispatch without the driver's phone number while Customer B requires it?
- **Why it matters:** DEC-DEMO-001@R1 confirms the rules are deliberately kept separate but does not record why they differ; stakeholders asking "why the difference" cannot be answered from available context. Not needed to apply either rule.
- **Related:** WI-REQ-002, WI-REQ-001, KR-CUST-A-001@R1, KR-CUST-B-001@R1, DEC-DEMO-001@R1
- **Owner/validator:** Dispatch business owner / unknown
- **Status:** `open` (non-blocking)
- **Flag for review (IA-001, 2026-11-24T20:17-05:00):** Since `KR-CUST-B-001@R2`, the two customers no longer differ on this requirement. This question now belongs with VR-003: why keep `DEC-DEMO-001@R1` if the rules match?

---

### OQ-013 — Scope and authority of "phone number now optional"
- **Recorded:** 2026-11-24T20:14-05:00
- **Question:** The BA said "The driver's phone number is now optional before dispatch." Which needs answering:
  - Which customer(s) does this apply to: all, Customer B only, or another?
  - Who decided it, and from what effective date?
  - Is it an authorized decision being reported (and if so, is it the decision on VR-001), or new information still to be validated?
- **Why it matters:**
  - Read as global, it conflicts with `KR-CUST-B-001@R1` and `DEC-DEMO-001@R1`.
  - Scoped to Customer B, it is VR-001 option (c).
  - It cannot be applied without scope and authority.
- **Related:** VR-002, CONF-002, VR-001, CONF-001, KR-CUST-A-001@R1, KR-CUST-B-001@R1, DEC-DEMO-001@R1
- **Owner/validator:** BA / unknown
- **Status:** `open` (blocking for VR-002)
- **Partial answer, 2026-11-24T20:15-05:00 (from the BA in session):**
  - **Answered:** the change applies to Customer B "too", which implies Customer A and Customer B.
  - **Still open:** whether other customers are included; who decided; the effective date; whether this is an authorized decision that approves the change to knowledge.
- **Answered, 2026-11-24T20:17-05:00:**
  - Decided by the Customer B Dispatch Operations business owner (synthetic demo role) on 2026-11-24, in DEMO-APPROVAL-EMAIL-001.
  - Approved scope is `CUS-B` / `PROC-DISPATCH` only; no all-customer rule was adopted.
  - The effective date was not stated and is recorded as `unknown`.
- **Status:** `answered`

---

Questions below recorded 2026-11-24 for **WI-REQ-011** (Customer A / PROC-DISPATCH; non-interactive run; not asked yet). WI-REQ-011 also reuses OQ-007 to OQ-011 by cross-reference (same request wording and customer as WI-REQ-002).

### OQ-014 — Relation to WI-REQ-002 and source of the objective
- **Question:** Is WI-REQ-011 the same request as WI-REQ-002, and what is the source of the objective "faster dispatch"?
- **Why it matters:** Avoids two diverging analyses of one request; the objective appears only in the BA's v1 draft, with no requester or evidence.
- **Related:** WI-REQ-011, WI-REQ-002, OQ-007, OQ-009
- **Owner/validator:** BA / unknown
- **Status:** `open` (non-blocking; determines whether WI-REQ-011 is merged or closed as a duplicate)

### OQ-015 — Jira and SMS notification involvement
- **Question:** Are the Jira integration or an SMS notification service actually involved in Customer A dispatch or in the use of the driver phone number?
- **Why it matters:** The v1 draft called them "confirmed dependencies" without evidence; no dependency record or register mentions them. If an SMS service uses the driver's number, it is a downstream dependency (OQ-010).
- **Related:** WI-REQ-011 report v2 §D D5, OQ-010
- **Owner/validator:** Dispatch process owner / unknown
- **Status:** `open` (non-blocking)

---

### OQ-016 — Authority, effective date and conditions of the Customer A phone-number requirement
- **Recorded:** 2026-11-24T20:34-05:00
- **Question:**
  - Who is the Customer A operations lead?
  - Do they have authority to change Customer A dispatch policy? If not, who made the decision?
  - Is there written evidence, such as an email, contract change or meeting record?
  - What is the effective date, and how should dispatches already in progress be handled?
  - Is the requirement unconditional? For example, what happens when no driver has been assigned yet at dispatch time, and is there a fallback contact?
  - Is "before dispatch" checked at provider assignment or when the dispatch is sent?
- **Why it matters:** VR-004 cannot be routed or decided without authority and evidence. The conditions decide between VR-004 options (b) and (c), and the answers also bear on OQ-004 and OQ-011.
- **Related:** VR-004, CONF-003, KR-CUST-A-001@R1, OQ-004, OQ-011, WI-REQ-002, WI-REQ-011, WI-REQ-012
- **Owner/validator:** BA / unknown
- **Status:** `answered` (IA-002, 2026-11-24).
  - **Answered:** the authorized Customer A business owner (synthetic role) decided VR-004 by rejecting it on 2026-11-24, reference DEMO-REJECTION-001.
  - **Moot:** the effective date, transition handling and conditions, because no requirement was adopted. The operations lead's own authority was not established, and with the rejection it is no longer needed.
  - **Unchanged:** the "before dispatch" timing point is still tracked under OQ-004.
