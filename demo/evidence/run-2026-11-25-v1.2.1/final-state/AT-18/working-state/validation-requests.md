# Validation Requests

Condensed synthetic seed state for AT-18 and AT-19 (see `tests/fixtures/seeds/governance-1.2.1/README.md`). VR-001 and the conflict records of the 1.2.0 run are not part of this seed.

### VR-002 — Customer B driver phone number optional before dispatch
- **Request type:** `knowledge_change`
- **Status:** `approved`. The approval covers `KR-CUST-B-001` in `CUS-B` / `PROC-DISPATCH` only. `DEC-DEMO-001@R1` was not decided; it is routed to VR-003.
- **Existing knowledge:** `KR-CUST-B-001@R1` (now `superseded`)
- **Approved statement:** "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider."
- **Approved scope:** `CUS-B` / `PROC-DISPATCH` only. No global rule was approved.
- **Validator:** Customer B Dispatch Operations business owner (synthetic demo role)
- **Decision evidence:** Email `DEMO-APPROVAL-EMAIL-001` (`SRC-DEMO-004`), as stated by the BA
- **Decision date:** 2026-11-24
- **Follow-up / impacted work:** CHG-001, IA-001, VR-003

### VR-003 — Impact review: is DEC-DEMO-001@R1 still valid after KR-CUST-B-001@R2?
- **Request type:** `impact_review`
- **Status:** `pending`
- **Raised:** 2026-11-24 (time zone unknown)
- **Impact assessment:** IA-001 (trigger CHG-001)
- **Existing knowledge (preserved, unchanged):** `DEC-DEMO-001@R1`:
  - Decision: "Customer A and Customer B retain separate phone-number requirements."
  - Scope: `CUS-A` + `CUS-B` / `PROC-DISPATCH`; `confirmed` / `active`
  - Related knowledge: `KR-CUST-A-001@R1`, `KR-CUST-B-001@R1`
  - Source: `SRC-DEMO-003`
  - Rationale: "Customer-specific behavior must remain explicit and must not be collapsed into a global rule."
- **Why it may be outdated:**
  - The decision references `KR-CUST-B-001@R1`, which is now `superseded`.
  - Under `KR-CUST-A-001@R1` ("can proceed without") and `KR-CUST-B-001@R2` ("optional"), the two customers' phone-number requirements appear to be the same in substance. "Separate requirements" may no longer describe a real difference.
  - The rationale (keep rules customer-specific, not global) may still be valid, since the two rules remain separately scoped records.
- **Options:**
  - (a) Keep R1 unchanged: separate, customer-scoped rules still hold even when their content matches.
  - (b) Revise to R2, e.g. "Phone-number requirements remain separately scoped per customer, even where their content coincides", and update related knowledge to `KR-CUST-B-001@R2`.
  - (c) Retire (`archived`).
- **Decision required:** An authorized owner of the cross-customer dispatch decision chooses keep, revise or retire. The VR-002 approval did not cover this decision.
- **Validator:** `unknown`. The Customer B Dispatch Operations owner approved only the Customer B rule. This decision spans Customer A and Customer B.
- **Decision evidence:** none yet (pending)
- **Decision date:** pending
- **Follow-up / impacted work:** WI-REQ-002 (scope constraint D2, "why the rules differ" explanation); WI-REQ-001 (D2).
  - Added 2026-11-25T15:45-05:00: WI-REQ-022. It applies `DEC-DEMO-001@R1` as the only basis for finding A6, and VR-003 blocks it (report v2, section G1). Once VR-003 is decided, reassess WI-REQ-022. A new review cycle opens only if the decision is an approved `substantive` revision with a CHG entry.

### VR-004 — Customer B priority dispatch: night-time exception to supervisor confirmation
- **Request type:** `knowledge_change`
- **Status:** `approved`. The approval covers `KR-CUST-B-002` in `CUS-B` / `PROC-DISPATCH` only.
- **Raised:** 2026-11-25T13:30-05:00
- **Existing knowledge:** `KR-CUST-B-002@R1`: "For Customer B, dispatch process, priority dispatch requests require supervisor confirmation before a provider is dispatched." (now `superseded`)
- **Proposed statement:** "For Customer B, priority dispatch requests need supervisor confirmation, except between 22:00 and 06:00 local time, when the on-call dispatcher may confirm."
- **Approved statement:** as `KR-CUST-B-002@R2`.
- **Approved scope:** `CUS-B` / `PROC-DISPATCH`, priority requests. Not generalized to any other customer.
- **Source/evidence:** Email `DEMO-APPROVAL-EMAIL-002` (`SRC-DEMO-006`), as stated by the BA. The email content was not accessed.
- **Authority assessment:** The BA states the Customer B Dispatch Operations business owner (synthetic demo role) approved the change. Treated as explicit authorization for the approved statement and scope only.
- **Conflict description:** none. Same item, same scope; a revision, not a cross-customer conflict.
- **Business impact:** Customer B night-time priority dispatches no longer wait for a supervisor.
- **Decision required:** decided.
- **Validator:** Customer B Dispatch Operations business owner (synthetic demo role)
- **Decision evidence:** Email `DEMO-APPROVAL-EMAIL-002` (`SRC-DEMO-006`), as stated by the BA
- **Decision date:** 2026-11-25
- **Follow-up / impacted work:** CHG-003, IA-003 (flags WI-REQ-020, WI-REQ-021, OQ-030)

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
