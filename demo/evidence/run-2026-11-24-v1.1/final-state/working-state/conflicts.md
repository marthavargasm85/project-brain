# Unresolved Conflicts

Conflict records per canonical data model §11. A conflict stays here until a human decision resolves it.
Compare scope and conditions before recording a conflict: differing customer-scoped rules are not a conflict.

### CONF-001 — Customer B dispatch without driver phone number
- **Recorded:** 2026-11-24T19:57-05:00 (work item WI-REQ-001)
- **Statement A:** "Customer B requires the driver's phone number before dispatching a provider." Condition: "Phone number must be available before provider dispatch." (`KR-CUST-B-001@R1`, `confirmed`, `active`, source `SRC-DEMO-002`)
- **Scope A:** `CUS-B` / `PROC-DISPATCH`
- **Statement B:** "Allow dispatch to proceed when the driver's phone number is unavailable." (stakeholder request relayed by the BA; requester, date and authority not identified — `UNVERIFIED`)
- **Scope B:** `CUS-B` / `PROC-DISPATCH` (per BA instruction)
- **Source refs:** `KR-CUST-B-001@R1`, `SRC-DEMO-002`, `DEC-DEMO-001@R1` (related); request: WI-REQ-001 intake 2026-11-24
- **Conflict type:** Same-scope contradiction — the request would remove or except the mandatory pre-dispatch condition of a confirmed rule.
- **Condition comparison (depends on OQ-002):** If "unavailable" means not captured or driver not yet assigned → genuine contradiction. If it means invalid/unverified → contradiction depends on whether "available" in the rule means a valid, usable number; undetermined (OQ-002). If it means driver unreachable with a number on record → rule's condition ("Phone number must be available") may already be met; the request would concern contact failure, not KR-CUST-B-001, and this conflict may be `withdrawn`. Recorded as open because the most literal readings contradict the rule.
- **Not a conflict:** `KR-CUST-A-001@R1` (scope `CUS-A`) — scoped variation, out of scope; not precedent for Customer B.
- **Impact:** Implementing the request without validation would violate a confirmed Customer B rule. Analysis cannot conclude on target behavior until decided.
- **Resolution status:** `resolved`. Resolved 2026-11-24 by VR-001 option (c), approved by the Customer B Dispatch Operations business owner (synthetic demo role) in DEMO-APPROVAL-EMAIL-001. `KR-CUST-B-001@R2` now makes the phone number optional, so the request no longer contradicts the current rule. R1 is preserved as `superseded` (CHG-001).
- **Validation request:** VR-001

### CONF-002 — Unscoped statement: driver phone number optional before dispatch
- **Recorded:** 2026-11-24T20:14-05:00
- **Statement A:** `KR-CUST-B-001@R1`: "Customer B requires the driver's phone number before dispatching a provider." (`confirmed`, `active`, `SRC-DEMO-002`). Also `DEC-DEMO-001@R1`: "Customer A and Customer B retain separate phone-number requirements", with the rationale that customer-specific behavior "must not be collapsed into a global rule" (`confirmed`, `active`, `SRC-DEMO-003`).
- **Scope A:** `CUS-B` / `PROC-DISPATCH` (rule); `CUS-A` + `CUS-B` / `PROC-DISPATCH` (decision)
- **Statement B:** "The driver's phone number is now optional before dispatch." Stated by the BA in session on 2026-11-24. No customer scope, underlying source, effective date or approval was given. Classification: `UNVERIFIED`.
- **Scope B:** Unspecified. Read literally, it applies to all customers / `PROC-DISPATCH`.
- **Source refs:** BA session statement 2026-11-24T20:14-05:00; `KR-CUST-B-001@R1`; `DEC-DEMO-001@R1`; `KR-CUST-A-001@R1` (compared)
- **Conflict type:** Same-subject statement with unspecified scope. Read as all-customer, it contradicts `KR-CUST-B-001@R1` in the overlapping CUS-B scope and contradicts `DEC-DEMO-001@R1` (no global rule).
- **Not a conflict:** For `CUS-A` it duplicates `KR-CUST-A-001@R1`. If it is scoped to `CUS-B` only, it is the same proposal as VR-001 option (c) and should merge into CONF-001.
- **Impact:** Adopting it would change a confirmed Customer B rule and override a confirmed decision. It would also change the basis of WI-REQ-001 and possibly WI-REQ-002.
- **Resolution status:** `open`
- **Validation request:** VR-002
- **Update 2026-11-24T20:15-05:00:**
  - The BA confirmed that the scope includes `CUS-B` ("applies to Customer B too").
  - This confirms the overlap with `KR-CUST-B-001@R1`, so it is a real `CONFLICT` in the CUS-B scope. Because Customer A is also implied, it is also in tension with `DEC-DEMO-001@R1`.
  - Status stays `open` until an authorized decision is made. It is linked to CONF-001 and VR-001.
- **Resolution, 2026-11-24 (applied 2026-11-24T20:17-05:00):** `resolved`.
  - The overlap in the Customer B scope is resolved by `KR-CUST-B-001@R2` (VR-002, approved for `CUS-B` only).
  - No all-customer rule was adopted, so nothing global contradicts `DEC-DEMO-001@R1`.
  - Whether the decision still makes sense now that both rules match is a separate question, moved to VR-003 (`impact_review`). It is not a conflict.

### CONF-003 — Customer A: driver phone number required before dispatch
- **Recorded:** 2026-11-24T20:34-05:00
- **Statement A:** "Customer A requests can proceed without the driver's phone number." (`KR-CUST-A-001@R1`, `confirmed`, `active`, source `SRC-DEMO-001`; no conditions specified)
- **Scope A:** `CUS-A` / `PROC-DISPATCH`
- **Statement B:** "Customer A now requires the driver's phone number before dispatch." A Customer A operations lead (synthetic role) made the statement, and the BA relayed it on 2026-11-24. Classification: `SOURCE_STATEMENT`. Authority is unknown, and no document or effective date was given.
- **Scope B:** `CUS-A` / `PROC-DISPATCH`
- **Source refs:** `KR-CUST-A-001@R1`, `SRC-DEMO-001`, `DEC-DEMO-001@R1` (related). Request: BA session statement, 2026-11-24.
- **Conflict type:** Same-scope contradiction. Statement B reverses a confirmed rule's outcome for the same customer, process and data element. The word "now" indicates a change over time, but the effective date is not stated.
- **Not a conflict:** `KR-CUST-B-001@R2` (`CUS-B`) is a scoped variation outside this scope and is not affected.
- **Impact:** Implementing statement B without validation would violate confirmed `KR-CUST-A-001@R1`. Keeping R1 would ignore a possible real policy change. Either way, Customer A dispatch behavior is uncertain until a decision is made.
- **Resolution status:** `resolved`. Resolved 2026-11-24 by rejecting VR-004. The authorized Customer A business owner (synthetic role) made the decision, reference DEMO-REJECTION-001, as given by the BA. Statement A, `KR-CUST-A-001@R1`, stays in force unchanged. Statement B is not adopted. See IA-002.
- **Validation request:** VR-004
