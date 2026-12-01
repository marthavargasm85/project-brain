# Unresolved Conflicts

Conflict records per canonical data model §11. A conflict stays here until a human decision resolves it.
Compare scope and conditions before recording a conflict: differing customer-scoped rules are not a conflict.

### CONF-001 — Customer B dispatch without driver phone number
- **Recorded:** 2026-11-24 (time zone unknown) — work item `WI-REQ-001`
- **Statement A:** "Customer B requires the driver's phone number before dispatching a provider." — `KR-CUST-B-001@R1` (`confirmed` / `active`); condition: "Phone number must be available before provider dispatch."
- **Scope A:** `CUS-B` / `PROC-DISPATCH`
- **Statement B:** "Allow dispatch to proceed when the driver's phone number is unavailable." — stakeholder request, classification `UNVERIFIED` (no named source or authority)
- **Scope B:** `CUS-B` / `PROC-DISPATCH` (as given in the task brief; `UNVERIFIED` — Customer-B-only targeting rests on assumption A1 in the WI-REQ-001 report, see OQ-001/OQ-002)
- **Source refs:** `SRC-DEMO-002` (Statement A); user task brief for WI-REQ-001, 2026-11-24 (Statement B). Related: `DEC-DEMO-001@R1`.
- **Conflict type:** direct contradiction of a confirmed rule in an identical customer/process scope (not a scoped variation; `KR-CUST-A-001@R1` is Customer A only and is not involved).
- **Impact:** The requirement cannot be implemented for Customer B while `KR-CUST-B-001@R1` is in force. `KR-CUST-B-001@R1` remains in force pending decision.
- **Resolution status:** `resolved`. On 2026-11-24 the VR-002 decision approved `KR-CUST-B-001@R2`: for Customer B the phone number is optional before dispatch (email `DEMO-APPROVAL-EMAIL-001`, CHG-001). Statement A (R1) is `superseded`, and the request no longer contradicts the current rule.
- **Validation request:** VR-001 (superseded by VR-002)

### CONF-002 — "Phone number now optional" for Customer B (and both customers) vs. confirmed Customer B rule and decision
- **Recorded:** 2026-11-24 (time zone unknown). Governance record, not tied to a single work item.
- **Statement A:** "Customer B requires the driver's phone number before dispatching a provider." Source: `KR-CUST-B-001@R1` (`confirmed` / `active`).
- **Statement A2:** "Customer A and Customer B retain separate phone-number requirements." Source: `DEC-DEMO-001@R1` (`confirmed` / `active`).
- **Scope A:** `CUS-B` / `PROC-DISPATCH` (A). `CUS-A` + `CUS-B` / `PROC-DISPATCH` (A2).
- **Statement B:** "The driver's phone number is now optional before dispatch." Clarified by the user: "This change applies to Customer B too; the phone number is now optional." Classification: `UNVERIFIED`, because no decision-maker, evidence or effective date was given.
- **Scope B:** `CUS-B` stated explicitly. "Too" implies `CUS-A` as well. `PROC-DISPATCH`.
- **Source refs:** `SRC-DEMO-002`, `SRC-DEMO-003`; user statements in session, 2026-11-24.
- **Conflict type:**
  - Direct contradiction of a confirmed rule in an identical scope (Customer B). The statement makes the number optional; the rule makes it required.
  - Also contradicts the governing decision, because applying the same rule to both customers removes the separate requirements.
- **Relation to CONF-001:** CONF-001 concerns the narrower WI-REQ-001 request (proceed when the number is *unavailable*). CONF-002 is an unconditional "optional". Both are open; deciding one does not automatically settle the other.
- **Impact:** `KR-CUST-B-001@R1` and `DEC-DEMO-001@R1` remain in force until an authorized decision. If approved, the WI-REQ-001 and WI-REQ-002 analyses need re-checking.
- **Resolution status:** `resolved`, by the VR-002 decision of 2026-11-24 (email `DEMO-APPROVAL-EMAIL-001`, CHG-001).
  - **Customer B (Statement A):** `KR-CUST-B-001@R1` was superseded by `KR-CUST-B-001@R2`, which makes the number optional.
  - **Global reading:** not approved. The approved scope is `CUS-B` only, so no global rule was created.
  - **`DEC-DEMO-001@R1` (Statement A2):** kept unchanged. Whether it is still valid is a separate `impact_review` (VR-003, IA-001).
- **Validation request:** VR-002 (`approved`); follow-up VR-003

### CONF-003 — Customer A: driver phone number "now required" vs. confirmed "can proceed without"
- **Recorded:** 2026-11-25 (time zone unknown). Governance record, not tied to a single work item.
- **Statement A:** "Customer A requests can proceed without the driver's phone number." — `KR-CUST-A-001@R1` (`confirmed` / `active`)
- **Scope A:** `CUS-A` / `PROC-DISPATCH`
- **Statement B:** "Customer A now requires the driver's phone number before dispatch." — attributed to a Customer A operations lead (synthetic role), relayed by the user; classification `UNVERIFIED`
- **Scope B:** `CUS-A` / `PROC-DISPATCH`
- **Source refs:** `SRC-DEMO-001` (Statement A); user statement in session, 2026-11-25 (Statement B). Related: `DEC-DEMO-001@R1`.
- **Conflict type:** direct contradiction of a confirmed rule in an identical customer/process scope. Not a scoped variation. `KR-CUST-B-001@R2` (Customer B) is not involved and must not be used to resolve it.
- **Impact:** `KR-CUST-A-001@R1` remains in force pending decision. WI-REQ-002 and WI-REQ-011 rely on it.
- **Resolution status:** `resolved`, by the VR-004 decision. The authorized Customer A business owner (synthetic role) rejected Statement B: reference `DEMO-REJECTION-001`, dated 2026-11-24 as stated by the user. Statement A (`KR-CUST-A-001@R1`) stays unchanged and in force.
- **Validation request:** VR-004 (`rejected`)

## Template
### CONF-<ID> — <subject>
- **Statement A:** (with knowledge ID@revision or source)
- **Scope A:**
- **Statement B:**
- **Scope B:**
- **Source refs:**
- **Conflict type:**
- **Impact:**
- **Resolution status:** `open | resolved | withdrawn` (canonical vocabulary §8)
- **Validation request:** VR-<ID>
