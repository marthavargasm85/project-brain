# Validation Requests

### VR-001 — Proposed change to KR-CUST-B-001 (dispatch without driver phone number, Customer B)
- **Request type:** `knowledge_change`
- **Status:** `approved` (option c, 2026-11-24)
- **Created:** 2026-11-24T19:57-05:00 (work item WI-REQ-001)
- **Impact assessment:** n/a (knowledge_change; impact analysis runs only after a decision)
- **Existing knowledge:** `KR-CUST-B-001@R1` — "Customer B requires the driver's phone number before dispatching a provider." Condition: "Phone number must be available before provider dispatch." `confirmed` / `active`. Related: `DEC-DEMO-001@R1`.
- **Proposed statement:** "Allow dispatch to proceed when the driver's phone number is unavailable." (wording as received; the precise form — full removal vs. conditional exception — is undetermined, see OQ-002, OQ-003)
- **Proposed scope:** `CUS-B` / `PROC-DISPATCH` only. Must not be generalized to other customers.
- **Source/evidence:** Stakeholder request relayed by the BA on 2026-11-24. No source document, requester identity, or date of the original statement recorded.
- **Authority assessment:** Unknown. Requester and their authority over Customer B dispatch policy not identified (OQ-001). Existing rule's source is synthetic fixture `SRC-DEMO-002`.
- **Conflict description:** CONF-001 — same customer, process, data element and dispatch gate; incompatible conditions under the not-captured / driver-not-assigned readings of "unavailable"; see the CONF-001 condition comparison and OQ-002.
- **Business impact:** Changes a confirmed customer-specific dispatch gate. If approved, KR-CUST-B-001 would get a new revision R2, and DEC-DEMO-001@R1 would need an impact review (separate requirements retained, but Customer B behavior may converge with Customer A's).
- **Prerequisites:** OQ-002 (meaning of "unavailable") must be answered first — if it means "driver unreachable with a number on record", this request may not change KR-CUST-B-001 and should be reframed or withdrawn. OQ-001 (authority) and OQ-006 (objective/value) inform the decision.
- **Decision required:** Authorized Customer B / dispatch decision-maker to choose: (a) keep KR-CUST-B-001@R1 unchanged and reject the request; (b) approve a scoped conditional exception (conditions, fallback contact, time limit to be defined); (c) approve removing the requirement for Customer B. For option (c), also decide whether it is consistent with `DEC-DEMO-001@R1` ("Customer A and Customer B retain separate phone-number requirements") — not answered here.
- **Validator:** Customer B Dispatch Operations business owner (synthetic demo role), as stated by the BA
- **Decision evidence:** Approval email DEMO-APPROVAL-EMAIL-001 (`SRC-DEMO-004`). The BA presented it; Project Brain did not inspect the email. Approved statement: "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider." This is option (c), removal, with no conditions stated.
- **Decision date:** 2026-11-24
- **Applied:** 2026-11-24T20:17-05:00. `KR-CUST-B-001@R2` was created and R1 marked `superseded` (CHG-001). Impact analysis is IA-001.
- **Not covered by this approval:** the consistency of option (c) with `DEC-DEMO-001@R1`. That question moves to VR-003 (`impact_review`).
- **Follow-up / impacted work:** WI-REQ-001; on any decision run Knowledge Steward impact analysis (DEC-DEMO-001@R1, KR-CUST-B-001).
- **Cross-reference, 2026-11-24T20:15-05:00:** VR-002 (BA statement, scope now including CUS-B) proposes the same Customer B change as option (c). VR-001 and VR-002 should be decided together. Status unchanged: `pending`.

### VR-002 — Unscoped statement: driver phone number optional before dispatch
- **Request type:** `knowledge_change`
- **Status:** `approved` (for `CUS-B` / `PROC-DISPATCH` only, 2026-11-24)
- **Created:** 2026-11-24T20:14-05:00
- **Impact assessment:** n/a (`knowledge_change`; impact analysis runs only after a decision)
- **Existing knowledge:**
  - `KR-CUST-B-001@R1` (`confirmed`, `active`): phone number required before provider dispatch, CUS-B.
  - `KR-CUST-A-001@R1` (`confirmed`, `active`): can proceed without the phone number, CUS-A.
  - `DEC-DEMO-001@R1` (`confirmed`, `active`): separate per-customer requirements; no global rule.
- **Proposed statement:** "The driver's phone number is now optional before dispatch." (wording as received)
- **Proposed scope:** Not stated; to be confirmed (OQ-013). Candidates:
  - (i) all customers;
  - (ii) Customer B only, the same as VR-001 option (c);
  - (iii) another named customer or new scope.
- **Source/evidence:** BA statement in session, 2026-11-24. No underlying document, decision record, effective date or decision-maker named.
- **Authority assessment:** Unknown. The statement does not say whether it reports an authorized business decision or relays a request, and it does not say who decided.
- **Conflict description:** CONF-002. Under scope (i), it contradicts `KR-CUST-B-001@R1` and `DEC-DEMO-001@R1`. Under scope (ii), it duplicates VR-001 option (c). For CUS-A, it duplicates `KR-CUST-A-001@R1`.
- **Business impact:**
  - Under (i): KR-CUST-B-001 would need a new revision; DEC-DEMO-001 would need revision or retirement; KR-CUST-A-001 might be consolidated.
  - WI-REQ-001 would need re-analysis, and WI-REQ-002's basis would need re-checking.
- **Decision required:** An authorized decision-maker confirms the scope, authority and effective date, then chooses one of:
  - (a) reject / not adopted: keep all current records;
  - (b) adopt for Customer B only: resolve via VR-001 option (c), including the `DEC-DEMO-001@R1` consistency question;
  - (c) adopt for all customers: new revision of KR-CUST-B-001, plus an impact review of DEC-DEMO-001@R1 and KR-CUST-A-001@R1.
  - Not treated as approved by the statement itself.
- **Validator:** `unknown`
- **Decision evidence:** —
- **Decision date:** —
- **Follow-up / impacted work:** WI-REQ-001 (CONF-001, VR-001), WI-REQ-002. On any decision, run Knowledge Steward impact analysis.
- **Update 2026-11-24T20:15-05:00 (scope clarification from the BA):**
  - The BA said: "This change applies to Customer B too; the phone number is now optional."
  - Scope now includes `CUS-B`. "Too" implies Customer A as well, which matches candidate scope (i), all customers or at least A and B. Whether customers other than A and B are included is still not stated.
  - The statement is still `UNVERIFIED`. It names no decision-maker, effective date or decision evidence, and it does not explicitly authorize a change to knowledge. Status therefore stays `pending`.
  - The Customer B part is the same change as VR-001 option (c). VR-001 and VR-002 should be decided together.
  - The decision still needed:
    - explicit authorization to revise `KR-CUST-B-001@R1` to "optional";
    - who decided it, and the effective date;
    - an explicit decision on `DEC-DEMO-001@R1`: keep it (the rules stay separate but now say the same thing), revise it, or retire it.
- **Decision, 2026-11-24 (applied 2026-11-24T20:17-05:00):**
  - **Approved:** option (b), Customer B only. Validator: Customer B Dispatch Operations business owner (synthetic demo role), as stated by the BA. Evidence: DEMO-APPROVAL-EMAIL-001 (`SRC-DEMO-004`). Approved statement: "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider." Applied as `KR-CUST-B-001@R2` (CHG-001).
  - **Not approved or adopted:** any all-customer rule (option c). `KR-CUST-A-001@R1` is unchanged; it already allows dispatch without the number. A global rule would need a new proposal.
  - **Decision on `DEC-DEMO-001@R1`:** not part of this approval; see VR-003 (`impact_review`).

### VR-003 — Impact review of DEC-DEMO-001@R1 after KR-CUST-B-001 became R2
- **Request type:** `impact_review`
- **Status:** `pending`
- **Created:** 2026-11-24T20:17-05:00
- **Impact assessment:** IA-001
- **Existing knowledge (preserved, unchanged):** `DEC-DEMO-001@R1`, "Maintain customer-specific dispatch behavior".
  - Decision: "Customer A and Customer B retain separate phone-number requirements."
  - Scope: `CUS-A` and `CUS-B`, `PROC-DISPATCH`. Status `confirmed` / `active`. Source `SRC-DEMO-003`.
  - Related knowledge: `KR-CUST-A-001@R1`, `KR-CUST-B-001@R1`.
  - Rationale: "Customer-specific behavior must remain explicit and must not be collapsed into a global rule."
- **Why it may be outdated:**
  - It references `KR-CUST-B-001@R1`, which is now `superseded` by R2.
  - Both customers' rules now allow dispatch without the driver's phone number (`KR-CUST-A-001@R1`, `KR-CUST-B-001@R2`). The "separate phone-number requirements" no longer differ in substance.
  - The decision's text and rationale have not been re-validated against this.
- **Options:**
  - (a) **Keep unchanged:** the rules stay as separate customer-scoped records even though they now say the same thing. Only the reference to `KR-CUST-B-001@R1` would be historical.
  - (b) **Revise:** new revision R2 that references `KR-CUST-B-001@R2` and restates the decision. For example: keep separate records so the customers can diverge again, while no global rule is created.
  - (c) **Retire** (`archived`): only if the business decides the separation is no longer needed. That would not by itself create a global rule.
- **Decision required:** an authorized decision-maker for both Customer A and Customer B dispatch chooses (a), (b) or (c). The Customer B approval (DEMO-APPROVAL-EMAIL-001) covers `KR-CUST-B-001` only. It does not cover this decision, because the decision also governs Customer A.
- **Validator:** `unknown`
- **Decision evidence:** —
- **Decision date:** —
- **Follow-up / impacted work:** Clear the `DEC-DEMO-001` review flag in `knowledge-index.md` once decided. If the decision is revised or retired, run impact analysis again.

### VR-004 — Proposed change to KR-CUST-A-001 (driver phone number required before dispatch, Customer A)
- **Request type:** `knowledge_change`
- **Status:** `rejected` (2026-11-24)
- **Created:** 2026-11-24T20:34-05:00
- **Impact assessment:** IA-002 (`trigger_type: rejected`)
- **Existing knowledge:** `KR-CUST-A-001@R1`: "Customer A requests can proceed without the driver's phone number." Scope `CUS-A` / `PROC-DISPATCH`; `confirmed` / `active`; source `SRC-DEMO-001`; conditions: "No additional conditions specified in the demonstration fixture." Related: `DEC-DEMO-001@R1`.
- **Proposed statement:** "Customer A now requires the driver's phone number before dispatch." (wording as received)
- **Proposed scope:** `CUS-A` / `PROC-DISPATCH` only. Must not be generalized to other customers. It does not affect `KR-CUST-B-001@R2`.
- **Source/evidence:** A Customer A operations lead (synthetic role) made the statement, and the BA relayed it in session on 2026-11-24. No person's name, document, email, meeting record or effective date was given. Project Brain has not inspected any underlying evidence.
- **Classification:** `SOURCE_STATEMENT`. The statement can be traced to an identified speaker role. This shows the statement was made. It does not show the statement is approved Customer A policy.
- **Authority assessment:** Unknown. It has not been established whether the Customer A operations lead can change Customer A dispatch policy, or whether they are reporting a decision someone else made (OQ-016).
- **Conflict description:** CONF-003. This is a direct same-scope contradiction of `KR-CUST-A-001@R1`: same customer, process, data element and dispatch gate, with the opposite outcome.
- **Business impact:**
  - If approved, `KR-CUST-A-001` would get revision R2, and R1 would become `superseded`.
  - Customer A dispatch would be blocked whenever the driver's phone number is missing.
  - `DEC-DEMO-001@R1` and pending VR-003 would be affected. The two customers' rules would differ again, this time in the reverse direction from the original baseline.
  - WI-REQ-002 and WI-REQ-011 would need to be re-run. Both conclude that `KR-CUST-A-001@R1` already permits dispatch without the number.
  - WI-REQ-012 assumes Customer A dispatch can proceed without the number, so its premise would be invalidated.
- **Decision required:** An authorized Customer A dispatch decision-maker chooses one of:
  - (a) reject: keep `KR-CUST-A-001@R1` unchanged;
  - (b) approve a conditional requirement, for example with exceptions such as a driver not yet assigned or a fallback contact, and with the conditions defined;
  - (c) approve an unconditional requirement for Customer A.
  
  For (b) or (c), also state the effective date and any transition handling for requests already in progress (OQ-016).
- **Validator:** Authorized Customer A business owner (synthetic role), as stated by the BA
- **Decision evidence:** Rejection reference DEMO-REJECTION-001, as given by the BA. Project Brain did not inspect the underlying record. Outcome: option (a), reject. `KR-CUST-A-001@R1` stays unchanged and in force.
- **Decision date:** 2026-11-24
- **Recorded:** 2026-11-24T20:34-05:00 or later, in the same session. No knowledge record was changed, and no `CHG` entry was written because no revision was created.
- **Follow-up / impacted work:** see IA-002. CONF-003 is resolved and OQ-016 is answered. WI-REQ-002, WI-REQ-011 and WI-REQ-012 stand. VR-003 is unaffected.

## Template
### VR-<ID> — <short title>
- **Request type:** `knowledge_change | impact_review`
- **Status:** `pending | approved | rejected | deferred`
- **Impact assessment:** IA-<NNN> (impact_review only)
- **Existing knowledge:** ID and revision
- **Proposed statement:**
- **Proposed scope:**
- **Source/evidence:**
- **Authority assessment:**
- **Conflict description:**
- **Business impact:**
- **Decision required:**
- **Validator:**
- **Decision evidence:**
- **Decision date:**
- **Follow-up / impacted work:**
