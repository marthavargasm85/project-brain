# Validation Requests

### VR-001 — Customer B: allow dispatch without driver phone number?
- **Request type:** `knowledge_change`
- **Status:** Superseded by VR-002 (decided `approved` on 2026-11-24). No separate decision was made on VR-001. Its matter is settled because `KR-CUST-B-001@R2` makes the phone number optional for Customer B, which covers the "unavailable" case without conditions. This is the supersession note permitted by knowledge-governance step 8.2; it is not an approval of VR-001's wording.
- **Raised:** 2026-11-24 (time zone unknown) — work item `WI-REQ-001`
- **Impact assessment:** n/a (`knowledge_change`). The decision's impact analysis is IA-001.
- **Existing knowledge:** `KR-CUST-B-001@R1` — "Customer B requires the driver's phone number before dispatching a provider." Conditions: "Phone number must be available before provider dispatch." (`confirmed` / `active` at time of request; now `superseded` by R2), source `SRC-DEMO-002`. Related: `DEC-DEMO-001@R1` — "Customer A and Customer B retain separate phone-number requirements."
- **Proposed statement:** "Allow dispatch to proceed when the driver's phone number is unavailable." (wording as received; whether it replaces the rule or adds a conditional exception is undetermined — see OQ-002)
- **Proposed scope:** `CUS-B` / `PROC-DISPATCH`
- **Source/evidence:** User task brief for WI-REQ-001, 2026-11-24. No named stakeholder, document, or meeting. Classification `UNVERIFIED`.
- **Authority assessment:** Unknown. The requester's authority over Customer B dispatch policy is not established (OQ-001).
- **Conflict description:** CONF-001 — direct contradiction in identical scope (now `resolved` by the VR-002 decision).
- **Business impact:** If approved, Customer B dispatch behaviour changes; DEC-DEMO-001@R1 may need an impact review (the two customers' phone-number requirements could converge). Rationale for the existing rule (contact, safety, compliance) is not recorded, so the risk of removing it is unknown.
- **Decision required:** Authorized Customer B / dispatch policy owner decides: (a) keep `KR-CUST-B-001@R1` unchanged and reject the request; (b) revise the rule with a defined, conditional exception (conditions, fallback contact, approvals); or (c) replace the rule. Option (b)/(c) requires a new revision R2 with decision evidence. The validator must also confirm whether the chosen option is consistent with `DEC-DEMO-001@R1` ("retain separate phone-number requirements"), particularly option (c), or whether that decision needs revisiting. **Settled by VR-002:** the rule was replaced by an unconditional "optional" (in effect option c). The `DEC-DEMO-001@R1` question is routed to VR-003.
- **Validator:** n/a (settled through VR-002; validator there: Customer B Dispatch Operations business owner, synthetic demo role)
- **Decision evidence:** See VR-002: email `DEMO-APPROVAL-EMAIL-001` (`SRC-DEMO-004`), CHG-001.
- **Decision date:** 2026-11-24 (VR-002 decision)
- **Follow-up / impacted work:** WI-REQ-001 analysis. After the decision, run the Knowledge Steward impact analysis (DEC-DEMO-001@R1, dependencies, working state). That analysis must include WI-REQ-002 (Customer A), whose scope constraint and explanation rely on `DEC-DEMO-001@R1` (WI-REQ-002 report D5/R4). The decision does not change whether `KR-CUST-A-001@R1` applies. **Done:** IA-001 covers WI-REQ-001 and WI-REQ-002.

### VR-002 — Unscoped statement: driver phone number "now optional before dispatch"
- **Request type:** `knowledge_change`
- **Status:** `approved`. The approval covers `KR-CUST-B-001` in `CUS-B` / `PROC-DISPATCH` only, i.e. decision item 2(a). Decision item 2(b) (`DEC-DEMO-001@R1`) was not approved or decided; it is routed to VR-003.
- **Raised:** 2026-11-24 (time zone unknown). Statement given by the user in session; not tied to a work item.
- **Impact assessment:** IA-001 (post-decision)
- **Existing knowledge:**
  - `KR-CUST-A-001@R1`: "Customer A requests can proceed without the driver's phone number." (`CUS-A`)
  - `KR-CUST-B-001@R1`: "Customer B requires the driver's phone number before dispatching a provider." (`CUS-B`). Now `superseded` by R2.
  - `DEC-DEMO-001@R1`: "Customer A and Customer B retain separate phone-number requirements." (`CUS-A` + `CUS-B`)
  - All three were `confirmed` / `active` when the request was raised.
- **Proposed statement:** "The driver's phone number is now optional before dispatch." (verbatim). User clarification, 2026-11-24: "This change applies to Customer B too; the phone number is now optional."
- **Approved statement:** "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider."
- **Proposed scope:** `CUS-B` / `PROC-DISPATCH`, stated explicitly. "Too" implies `CUS-A` as well, giving both customers. Whether a single global rule is intended, or a separate Customer B revision, is not stated.
- **Approved scope:** `CUS-B` / `PROC-DISPATCH` only. No global rule was approved.
- **Source/evidence:** User statements in session, 2026-11-24. Approval evidence: email `DEMO-APPROVAL-EMAIL-001`, recorded as `SRC-DEMO-004`, as stated by the BA. The email content was not accessed.
- **Authority assessment:** The BA states that the request was presented to and approved by the Customer B Dispatch Operations business owner (synthetic demo role). Treated as explicit authorization for the approved statement and scope only.
- **Conflict description:** CONF-002. After scope comparison:
  - **Customer B:** contradicts `KR-CUST-B-001@R1` in an identical scope.
  - **Both customers:** also contradicts `DEC-DEMO-001@R1` ("retain separate phone-number requirements").
  - **Customer A part:** compatible with `KR-CUST-A-001@R1`, so no change is needed there.
- **Business impact:** If accepted globally, Customer B dispatch behaviour changes, `DEC-DEMO-001@R1` would need revision, and WI-REQ-001 / WI-REQ-002 would need re-analysis.
- **Decision required:**
  1. Identify the authorized decision behind "now optional": who decided it, when, the evidence, and the effective date.
  2. An authorized validator approves, rejects or defers:
     - (a) a new revision `KR-CUST-B-001@R2` ("Customer B: driver phone number optional before dispatch"), scoped to `CUS-B`;
     - (b) whether `DEC-DEMO-001@R1` is revised or retired, since customer phone-number requirements would no longer differ.
  3. State how this relates to VR-001: does it settle VR-001 or supersede it?
  4. The approval must be explicit. A factual assertion that the number "is now optional" is not enough.
- **Decision outcome:**
  1. Answered: Customer B Dispatch Operations business owner, 2026-11-24, email `DEMO-APPROVAL-EMAIL-001`. Effective date: not stated.
  2. (a) `approved` → `KR-CUST-B-001@R2`, CHG-001. (b) Not decided → VR-003 (`impact_review`).
  3. The approval did not mention VR-001. The Knowledge Steward recorded VR-001 as superseded by this decision (see VR-001).
  4. Satisfied.
- **Validator:** Customer B Dispatch Operations business owner (synthetic demo role)
- **Decision evidence:** Email `DEMO-APPROVAL-EMAIL-001` (`SRC-DEMO-004`), as stated by the BA. Change log CHG-001.
- **Decision date:** 2026-11-24
- **Follow-up / impacted work:** VR-001 / CONF-001 (Customer B), WI-REQ-001, WI-REQ-002, `DEC-DEMO-001@R1`. IA-001 written; VR-003 raised; work items flagged for re-analysis.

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

### VR-004 — Customer A: require driver phone number before dispatch?
- **Request type:** `knowledge_change`
- **Status:** `rejected`. Decided by the authorized Customer A business owner (synthetic role), reference `DEMO-REJECTION-001`, decision date 2026-11-24 as stated by the user. `KR-CUST-A-001@R1` stays unchanged and in force.
- **Raised:** 2026-11-25 (time zone unknown). Statement relayed by the user in session; not tied to a work item.
- **Impact assessment:** n/a (`knowledge_change`). The decision's impact analysis is IA-002 (`trigger_type: rejected`).
- **Existing knowledge (preserved, unchanged):**
  - `KR-CUST-A-001@R1`: "Customer A requests can proceed without the driver's phone number." Scope `CUS-A` / `PROC-DISPATCH`; `confirmed` / `active`; source `SRC-DEMO-001`; validated by `unknown`; effective dates `unknown`.
  - Related: `DEC-DEMO-001@R1`: "Customer A and Customer B retain separate phone-number requirements." (`confirmed` / `active`, already under impact review VR-003).
  - Context only, not affected: `KR-CUST-B-001@R2` (Customer B: optional). Must not be generalized to or from Customer A.
- **Proposed statement:** "Customer A now requires the driver's phone number before dispatch." (as relayed)
- **Proposed scope:** `CUS-A` / `PROC-DISPATCH`
- **Source/evidence:** Statement attributed to a Customer A operations lead (synthetic role), relayed by the user on 2026-11-25. No name, document, meeting, email, or effective date given. Classification `UNVERIFIED` (origin attributed to a role, but authority and evidence not established).
- **Authority assessment:** Unknown. An operations lead may report operating practice without having authority to change Customer A dispatch policy. Seniority or recency does not establish approval (OQ-025).
- **Conflict description:** CONF-003 — direct contradiction of `KR-CUST-A-001@R1` in an identical scope (`CUS-A` / `PROC-DISPATCH`): "can proceed without" vs. "requires". Not a scoped variation.
- **Business impact:** If approved:
  - Customer A dispatch must be blocked until a driver phone number is available (behaviour reverses).
  - `KR-CUST-A-001` would become R2 (`substantive`).
  - `DEC-DEMO-001@R1` / VR-003: customer requirements would differ again in substance (A required, B optional); the VR-003 decision should take this into account.
  - WI-REQ-002 and WI-REQ-011 (both Customer A, both concluded that the rule already allows dispatch without the number) would need re-analysis; their premise would be reversed.
  - Unknown: fallback when the number is unavailable, downstream consumers (OQ-012, OQ-022), effective date.
- **Decision required:** An authorized Customer A dispatch policy owner:
  1. Confirms authority and provides evidence (who decided, when, record of the decision) and the effective date.
  2. Clarifies conditions: required in all cases, or with exceptions (e.g. urgent dispatch, fallback contact)? What happens when the number is unavailable?
  3. Approves, rejects, or defers a new revision `KR-CUST-A-001@R2` ("For Customer A, dispatch process, the driver's phone number is required before dispatching a provider"), scoped to `CUS-A` only.
  4. Approval must be explicit. The operations lead's report that Customer A "now requires" it is not by itself an approval.
- **Decision outcome:**
  1. Authority: authorized Customer A business owner (synthetic role), as stated by the user. Evidence: reference `DEMO-REJECTION-001`. The referenced record itself was not provided to or accessed by the framework.
  2. Conditions / effective date: moot, because the proposal was rejected.
  3. `KR-CUST-A-001@R2`: `rejected`. No revision was created.
  4. Satisfied: the rejection is explicit.
- **Date note:** The user gave the decision date as 2026-11-24. This VR was raised on 2026-11-25. Recorded as stated, not corrected. The BA should confirm the date. The decision may predate the operations lead's report, or the date may be a typo.
- **Validator:** Authorized Customer A business owner (synthetic role)
- **Decision evidence:** Reference `DEMO-REJECTION-001`, as stated by the user
- **Decision date:** 2026-11-24 (as stated by the user; see date note)
- **Follow-up / impacted work:** CONF-003 `resolved`, OQ-025 `answered`. IA-002 found no affected records. No knowledge changed, so there is no change-log entry and no new review cycle.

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
