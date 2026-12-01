# Unresolved Conflicts

Conflict records per canonical data model §11. A conflict stays here until a human decision resolves it.
Compare scope and conditions before recording a conflict: differing customer-scoped rules are not a conflict.

## Active

### CONF-001 — Customer B driver phone number before dispatch
- **Raised:** 2026-11-24 (time zone not recorded), work item `WI-REQ-001`
- **Statement A:** `KR-CUST-B-001@R1`: "Customer B requires the driver's phone number before dispatching a provider." Condition: "Phone number must be available before provider dispatch."
- **Scope A:** `CUS-B` / `PROC-DISPATCH`
- **Statement B:** "Allow dispatch to proceed when the driver's phone number is unavailable." (unvalidated stakeholder request)
- **Scope B:** `CUS-B` / `PROC-DISPATCH`, as stated by the analysis user. The requester's intended scope is unverified.
- **Source refs:** A = `SRC-DEMO-002` (synthetic). B = session input on 2026-11-24, with no source ID, author, or date.
- **Conflict type:** A proposed change contradicts a confirmed, active rule in the same scope. This is NOT a customer-scope variation. `KR-CUST-A-001` is not involved.
- **Impact:** Would alter a confirmed rule. `KR-CUST-B-001@R1` remains authoritative until a decision is made.
- **Resolution status:** `resolved` (2026-11-24). Statement B was approved for `CUS-B` and applied as `KR-CUST-B-001@R2` (`CHG-001`, `SRC-DEMO-004`); Statement A was superseded.
- **Validation request:** VR-001

## Template
### CONF-<ID> — <subject>
- **Statement A:** (with knowledge ID@revision or source)
- **Scope A:**
- **Statement B:**
- **Scope B:**
- **Source refs:**
- **Conflict type:**
- **Impact:**
- **Resolution status:** `open | resolved | withdrawn`
- **Validation request:** VR-<ID>
