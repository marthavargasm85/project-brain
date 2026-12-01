# Validation Requests

## Active

### VR-001 — Customer B: allow dispatch when driver phone number is unavailable
- **Status:** `approved` (2026-11-24). Decision outcome: option (a), full replacement.
  - **Approved statement:** "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider."
  - **Applied as:** `KR-CUST-B-001@R2`; R1 superseded; `CHG-001`; source `SRC-DEMO-004`.
  - **Scope:** `CUS-B` only. Customer A is not changed.
  - **Sub-question on DEC-DEMO-001:** carried forward as VR-002.
- **Raised:** 2026-11-24 (time zone not recorded), work item `WI-REQ-001`
- **Existing knowledge:** `KR-CUST-B-001@R1`: "Customer B requires the driver's phone number before dispatching a provider." Condition: "Phone number must be available before provider dispatch." (confirmed for the synthetic exercise; active; `SRC-DEMO-002`)
- **Proposed statement:** "Allow dispatch to proceed when the driver's phone number is unavailable." (stakeholder request, verbatim)
- **Proposed scope:** `CUS-B` / `PROC-DISPATCH`, as stated by the user who started the analysis. The original requester's intended scope is unverified (OQ-001).
- **Source/evidence:** Request text supplied in the analysis session on 2026-11-24. No source ID, author, document, or original date is available.
- **Authority assessment:** Unknown. The requester's authority over Customer B dispatch policy is not established (OQ-001).
- **Conflict description:** Same customer, same process, opposite condition. This is a genuine conflict, not a scoped variation. See CONF-001.
- **Business impact:** Would change a confirmed Customer B rule. The impact on driver contactability cannot be assessed because the rule's rationale is not recorded (OQ-006). May also affect `DEC-DEMO-001@R1`, which references `KR-CUST-B-001@R1` (OQ-010).
- **Decision required:** Choose one of the following:
  - (a) approve full replacement of `KR-CUST-B-001@R1`;
  - (b) approve a Customer B–scoped conditional exception, with its conditions stated;
  - (c) reject;
  - (d) defer pending OQ-001 to OQ-010.
- **Sub-question:** Would full replacement (a) be consistent with `DEC-DEMO-001@R1` ("Customer A and Customer B retain separate phone-number requirements")? If not, does DEC-DEMO-001 need its own revision request?
- **Validator:** Customer B Dispatch Operations business owner (synthetic demo role)
- **Decision evidence:** Email `DEMO-APPROVAL-EMAIL-001` (`SRC-DEMO-004`), as reported by the BA user. The email was not inspected by the framework.
- **Decision date:** 2026-11-24
- **Follow-up / impacted work:** `WI-REQ-001`; `KR-CUST-B-001`; `DEC-DEMO-001@R1` (references R1). `KR-CUST-A-001` is NOT affected.
- **Update 2026-11-24 (time zone not recorded):** In session, the BA user stated: "The driver's phone number is now optional before dispatch." and "This change applies to Customer B too; the phone number is now optional."
  - **Classification:** `SOURCE_STATEMENT`.
  - **Scope:** now stated to include `CUS-B`. The word "too" suggests Customer A + Customer B.
  - **Conditions:** none stated. This points toward option (a), full replacement, rather than a conditional exception.
  - **Not provided:** decision-maker, source document, effective date, explicit approval to revise `KR-CUST-B-001`.
  - **Status:** remains `pending`. This update is evidence, not an approval. *(Later superseded by the approval recorded above.)*

### VR-002 — DEC-DEMO-001 accuracy after KR-CUST-B-001@R2
- **Status:** `pending`
- **Raised:** 2026-11-24 (time zone not recorded), as an impact of VR-001 / CHG-001
- **Existing knowledge:** `DEC-DEMO-001@R1`: "Customer A and Customer B retain separate phone-number requirements." Rationale: "Customer-specific behavior must remain explicit and must not be collapsed into a global rule." Related knowledge: `KR-CUST-A-001@R1`, `KR-CUST-B-001@R1` (now superseded).
- **Proposed statement:** none yet. The options are:
  - (a) keep it as is, interpreting "separate" as "separately recorded customer-specific rules", even though both rules are now the same in substance;
  - (b) revise the decision statement and update its reference to `KR-CUST-B-001@R2`;
  - (c) retire it.
- **Proposed scope:** `CUS-A` + `CUS-B` / `PROC-DISPATCH`
- **Source/evidence:** `CHG-001`, `SRC-DEMO-004`
- **Authority assessment:** The decision covers both customers. The Customer B owner's approval does not by itself authorize changes on the Customer A side. Who owns the decision is unknown.
- **Conflict description:** Not a rule conflict. The decision's wording ("separate phone-number requirements") may be inaccurate now that both rules say the phone number is optional, and its reference points to a superseded revision.
- **Business impact:** Risk that someone merges the two rules into a global rule, which the decision's rationale forbids. Stale reference.
- **Decision required:** Choose (a), (b) or (c).
- **Validator:** `unknown`
- **Decision evidence:** —
- **Decision date:** —
- **Follow-up / impacted work:** `DEC-DEMO-001`; OQ-010, OQ-017; governance note in `project-context/business-rules.md`.

## Template
### VR-<ID> — <short title>
- **Status:** `pending | approved | rejected | deferred`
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
