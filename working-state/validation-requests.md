# Validation Requests

**Status note (2026-11-27):** One request is pending: VR-011 (WI-REQ-002). VR-001 to VR-003, VR-007, VR-009 and VR-010 are approved. Impact reviews VR-004 (keep), VR-005 and VR-006 (revise) are decided.

**Baseline:** No proposed knowledge changes were awaiting approval when this register was created. The initial context is recorded as BA-provided information, not as a pending change request. The open questions in `open-questions.md` seek clarification and do not themselves propose changing existing knowledge.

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

---

## Requests raised 2026-11-25 (WI-REQ-001)

VR-001 to VR-003 originate from BA statements made in the chat session on 2026-11-25. The BA approved all three on 2026-11-25 (evidence `SRC-ABC-003`). They were applied as CHG-001 to CHG-003, and impact analysis `IA-001` produced the impact reviews VR-004 to VR-006 at the end of this file. The speaker is the session user acting as BA; authority beyond that is not evidenced.

### VR-001 — Define "last five jobs" for provider rejection history
- **Request type:** `knowledge_change`
- **Status:** `approved`
- **Existing knowledge:** `KR-ABC-003@R1` — "Work cannot be dispatched to a provider if the provider has rejected the last five jobs." (open details: which jobs count, reset behavior).
- **Proposed statement:** Work cannot be dispatched to a provider if the provider declined the last five consecutive attempts by Company ABC to reach out to it, regardless of the customer those attempts were for.
- **Proposed scope:** Company ABC roadside assistance provider selection and dispatch; provider-level history spanning all customers. (This is a provider attribute, not another customer's knowledge being applied.)
- **Source/evidence:** BA chat statement 2026-11-25 answering OQ-003.
- **Authority assessment:** Session user acting as BA; no official policy artifact. Same authority level as the existing baseline.
- **Conflict description:** None. This is a compatible refinement of R1, which left the counting semantics open. Expected `revision_nature`: `substantive` (it changes conditions of the rule).
- **Business impact:** Determines which providers are excluded from the eligible list.
- **Decision required:** (a) Approve the wording as a new revision R2 of KR-ABC-003, revise it, or reject it. (b) Specify whether an attempt that times out with no response (see VR-002) counts as a "decline" or breaks the consecutive sequence. (c) Confirm that an accepted attempt ends the sequence.
- **Validator:** BA (session user; name not stated)
- **Decision evidence:** `SRC-ABC-003`; BA chat instruction "Approve VR-001, 002, and 003." (2026-11-25), with answers to the listed decision points. Applied as CHG-001 (VR-003), CHG-002 (VR-001), CHG-003 (VR-002).
- **Decision date:** 2026-11-25
- **Clarification received (2026-11-25, BA chat, not an approval):** A 15-minute no-response timeout counts as a decline for the consecutive-attempts rule. This makes the proposed wording: "...declined, or failed to respond within 15 minutes to, the last five consecutive attempts...". Still unanswered: whether an accepted attempt resets the sequence.
- **Follow-up / impacted work:** WI-REQ-001 (`KR-ABC-003` is `applied`); `DEC-ABC-001@R1` lists KR-ABC-003 as related knowledge. Closes OQ-003 if approved.

### VR-002 — Provider response timeout of 15 minutes
- **Request type:** `knowledge_change`
- **Status:** `approved`
- **Existing knowledge:** `KR-ABC-006@R1` and `DEC-ABC-001@R1` cover only an explicit rejection. `DEP-ABC-004` covers dispatch depending on provider acceptance.
- **Proposed statement:** If a provider neither accepts nor declines a job offer within 15 minutes, Company ABC attempts a different service provider.
- **Proposed scope:** Company ABC roadside assistance provider selection and dispatch. Customer-specific variation not stated; treated as applying to the stated process, not to be generalized further.
- **Source/evidence:** BA chat statement 2026-11-25 answering OQ-007.
- **Authority assessment:** As VR-001.
- **Conflict description:** None. It extends the rejection path with a no-response path. Recommended disposition: record as a new proposed rule linked to KR-ABC-006 rather than rewriting KR-ABC-006; the BA may choose otherwise.
- **Business impact:** Defines behavior for non-responding providers and the point at which the offer is withdrawn.
- **Decision required:** (a) Approve as a new rule or as a revision of KR-ABC-006. (b) Confirm "a different provider" means the next closest eligible provider. (c) Confirm whether the offer to the first provider is withdrawn at 15 minutes. (d) Confirm whether the 15 minutes is the same for all service types. (e) Confirm the interaction with VR-001.
- **Validator:** BA (session user; name not stated)
- **Decision evidence:** `SRC-ABC-003`; BA chat instruction "Approve VR-001, 002, and 003." (2026-11-25), with answers to the listed decision points. Applied as CHG-001 (VR-003), CHG-002 (VR-001), CHG-003 (VR-002).
- **Decision date:** 2026-11-25
- **Clarification received (2026-11-25, BA chat, not an approval):** "A different provider" means the next closest eligible provider. Still unanswered: whether the first provider's offer is withdrawn at 15 minutes (can a late acceptance still be taken?), and whether 15 minutes applies to all service types.
- **Follow-up / impacted work:** WI-REQ-001; closes OQ-007 if approved.

### VR-003 — Location inputs and driving-time method
- **Request type:** `knowledge_change`
- **Status:** `approved`
- **Existing knowledge:** `KR-ABC-001@R1` (open details: routing source, evaluation time); `DEP-ABC-002@R1`.
- **Proposed statement:** The vehicle location is provided by the customer when they call to report the problem. Estimated driving time between provider and vehicle is calculated with a Google API using the fastest route.
- **Proposed scope:** Company ABC provider selection and dispatch (eligibility and ordering).
- **Source/evidence:** BA chat statement 2026-11-25 answering OQ-001.
- **Authority assessment:** As VR-001. This names a vendor API, which is consistent with the stated non-goal of building integrations (this is a business dependency, not a connector).
- **Conflict description:** None. KR-ABC-001 requires driving time and the fastest route is compatible. Note an ambiguity: the statement says provider and vehicle locations are both provided on the call, but the source of the *provider's* location is not clear.
- **Business impact:** Fixes the input and method behind both the two-hour eligibility cut-off and the closest-first ordering.
- **Decision required:** Approve or revise as a new revision of KR-ABC-001 (conditions) and as a proposed dependency; confirm the provider-location source; confirm whether traffic and departure time are included in "fastest route"; confirm when driving time is evaluated (OQ-002 stays open).
- **Validator:** BA (session user; name not stated)
- **Decision evidence:** `SRC-ABC-003`; BA chat instruction "Approve VR-001, 002, and 003." (2026-11-25), with answers to the listed decision points. Applied as CHG-001 (VR-003), CHG-002 (VR-001), CHG-003 (VR-002).
- **Decision date:** 2026-11-25
- **Clarification received (2026-11-25, BA chat, not an approval):** The driver shares the location when they call the company asking for assistance. This identifies the source of the *vehicle* location. The provider-location source is still unanswered (OQ-009), as are traffic/departure-time assumptions and the evaluation point (OQ-002).
- **Follow-up / impacted work:** WI-REQ-001; would partly close OQ-001. The proposed dependency on the Google API has not been written to `dependencies.md`.


---

## Impact reviews from IA-001 (raised 2026-11-25)

The records below are preserved unchanged until the BA decides. Options for each are: keep as is, revise, or retire.

### VR-004 — Impact review: KR-ABC-006@R1 after the timeout rule
- **Request type:** `impact_review`
- **Status:** `approved` (decision: keep)
- **Impact assessment:** IA-001
- **Existing knowledge:** `KR-ABC-006@R1` — "When multiple providers meet the eligibility conditions, Company ABC contacts the provider with the shortest estimated driving time to the vehicle location first. If that provider rejects the job, Company ABC proceeds to the next closest eligible provider."
- **Proposed statement:** None. This is a review of whether R1 is still complete.
- **Why it may be outdated:** It describes only an explicit rejection. `KR-ABC-007@R1` adds the no-response path, and `KR-ABC-003@R2` changed what counts toward ineligibility.
- **Options:** Keep (the two rules read together are sufficient), revise (add the timeout path to the rule), or retire.
- **Decision required:** Choose keep, revise or retire.
- **Validator:** Dispatch Operations Manager, Company ABC
- **Decision evidence:** `SRC-ABC-006` (fictional demo supplement). KR-ABC-006@R1 is unchanged; read together with KR-ABC-007@R2
- **Decision date:** 2026-11-26
- **Follow-up / impacted work:** WI-REQ-001 (`applied`). The analysis can treat KR-ABC-006 and KR-ABC-007 as complementary while this is pending (potential impact only).

### VR-005 — Impact review: DEC-ABC-001@R1 after the rule changes
- **Request type:** `impact_review`
- **Status:** `approved` (decision: revise)
- **Impact assessment:** IA-001
- **Existing knowledge:** `DEC-ABC-001@R1` — closest-first contact order; "If the provider rejects the job, proceed to the next closest eligible provider." Related knowledge lists `KR-ABC-001@R1`, `KR-ABC-003@R1`, `KR-ABC-006@R1`.
- **Proposed statement:** None.
- **Why it may be outdated:** Its related-knowledge references point to superseded revisions, and it does not mention the timeout path.
- **Options:** Keep, revise (update references and wording), or retire.
- **Decision required:** Choose keep, revise or retire.
- **Validator:** Dispatch Operations Manager, Company ABC
- **Decision evidence:** `SRC-ABC-006` (fictional demo supplement); applied as CHG-016 (`DEC-ABC-001@R2`, non_substantive)
- **Decision date:** 2026-11-26
- **Follow-up / impacted work:** WI-REQ-001 (`applied`).

### VR-006 — Impact review: DEP-ABC-002@R1 after KR-ABC-001@R2
- **Request type:** `impact_review`
- **Status:** `approved` (decision: revise)
- **Impact assessment:** IA-001
- **Existing knowledge:** `DEP-ABC-002@R1` — provider eligibility depends on driving time between vehicle and provider location; evidence `KR-ABC-001@R1`.
- **Proposed statement:** None.
- **Why it may be outdated:** Its evidence cites the superseded revision. The source and consumer entities now have defined inputs (driver-shared vehicle location, stored repair-shop location). The routing service is recorded separately as `DEP-ABC-007`.
- **Options:** Keep (update the evidence reference only), revise, or retire.
- **Decision required:** Choose keep, revise or retire.
- **Validator:** Provider Network Manager, Company ABC
- **Decision evidence:** `SRC-ABC-006` (fictional demo supplement); applied as CHG-017 (`DEP-ABC-002@R2`, non_substantive)
- **Decision date:** 2026-11-26
- **Follow-up / impacted work:** WI-REQ-001.

---

### VR-007 — Customer A: driver phone number required for dispatch
- **Request type:** `knowledge_change`
- **Status:** `approved`
- **Existing knowledge:** None. No customer-A-specific or driver-contact rule exists (KR-ABC-001 to KR-ABC-007, DEC-ABC-001 checked).
- **Proposed statement:** For customer A, the driver's phone number is required so that any request for assistance can be dispatched to a provider.
- **Proposed scope:** Customer A only.
- **Source/evidence:** BA chat instruction 2026-11-25 (`SRC-ABC-004`). Classified as `SOURCE_STATEMENT`.
- **Authority assessment:** Session user acting as BA. The instruction to store the rule was treated as explicit authorization.
- **Conflict description:** None. A customer-specific rule on a different subject does not conflict with the existing provider-selection rules.
- **Business impact:** A request for customer A cannot be dispatched without the driver's phone number.
- **Decision required:** None remaining.
- **Validator:** BA (session user; name not stated)
- **Decision evidence:** `SRC-ABC-004`; applied as CHG-004 (`KR-ABC-008@R1`).
- **Decision date:** 2026-11-25
- **Follow-up / impacted work:** WI-REQ-001 (see OQ-012). Impact assessment IA-002; no impact-review requests were needed.

- **Governance gap (recorded 2026-11-27):** The rule was applied on the BA instruction "store this" without naming who approved it or what the evidence was. That instruction should have been treated as a request and the approver asked for. The knowledge-governance skill was corrected on 2026-11-27. The rule was confirmed by the Customer Account Manager for FC-001 on 2026-11-26 (`SRC-ABC-006`, fictional demo supplement) and revised under VR-009.
---

### VR-009 — Demo supplement: answers to open questions and open details
- **Request type:** `knowledge_change`
- **Status:** `approved`
- **Existing knowledge:** `KR-ABC-001@R2`, `KR-ABC-002@R1`, `KR-ABC-003@R2`, `KR-ABC-004@R1`, `KR-ABC-005@R1`, `KR-ABC-007@R1`, `KR-ABC-008@R1`, `DEP-ABC-007@R1`.
- **Proposed statement:** The answers to OQ-004, OQ-005, OQ-006, OQ-008, OQ-012 and the open details of the listed rules, as written in the new revisions, plus new items `KR-ABC-010`, `DEP-ABC-008`, `DEP-ABC-009`.
- **Proposed scope:** Each item keeps its own scope. `KR-ABC-008` applies to FC-001 only.
- **Source/evidence:** `SRC-ABC-006`, dispatch policy workshop 2026-11-26 (**fictional demo supplement**, written on the BA instruction of 2026-11-27).
- **Authority assessment:** Each item was approved by the owning role named below. The roles and the workshop are invented for the demo.
- **Conflict description:** None. All answers refine or extend the current rules; no rule is relaxed.
- **Business impact:** Completes the dataset so that a requirement analysis can run without the gaps recorded on 2026-11-25.
- **Decision required:** None remaining.
- **Validator:** per item. Dispatch Operations Manager: KR-ABC-001, KR-ABC-007, DEP-ABC-007. Provider Network Manager: KR-ABC-002, KR-ABC-003, DEP-ABC-008. Credit and Collections Manager: KR-ABC-004. Billing Manager: KR-ABC-005. Customer Account Manager FC-001: KR-ABC-008. Customer Service Manager: KR-ABC-010, DEP-ABC-009.
- **Decision evidence:** `SRC-ABC-006`; applied as CHG-007 to CHG-013, CHG-015 and CHG-018 to CHG-020.
- **Decision date:** 2026-11-26
- **Follow-up / impacted work:** Impact assessment IA-004. WI-REQ-001 flagged for review. Answers OQ-004, OQ-005, OQ-006, OQ-008, OQ-012.

---

## Requests raised 2026-11-27

### VR-010 — Customer B: driver phone number optional for dispatch
- **Request type:** `knowledge_change`
- **Status:** `approved`
- **Existing knowledge (when raised):** None for Customer B. No current rule sets a driver phone requirement for Customer B or for all customers. `KR-ABC-008@R2` covers Customer A (FC-001) only (`comparative`).
- **Proposed statement:** For Customer B dispatches, the driver's phone number is optional.
- **Proposed scope:** Customer B only; dispatch. Customer B's identifier and customer type are not stated (OQ-013). Must not be applied to any other customer.
- **Source/evidence:** A business user, name and role not stated, relayed by the BA (session user) in chat on 2026-11-27. Information classification when raised: `UNVERIFIED`. Later the same day the BA supplied the approval evidence (`SRC-ABC-007`).
- **Authority assessment:** The first instruction to update project memory was treated as a request to propose. The BA then stated that John Doe, Dispatch Manager, had approved the rule. This rests on the BA's statement: no session record was supplied, and John Doe's authority over Customer B rules was not stated.
- **Conflict description:** None. `KR-ABC-008@R2` requires the number for Customer A only, so this is a different customer scope. No conflict record was created.
- **Business impact:** If approved, a missing driver phone number would not by itself stop a Customer B dispatch. Other eligibility and intake rules would be unaffected, subject to their own scopes. `KR-ABC-005@R2` already allows for a request without a driver phone number: the dispatcher tries the driver, where a number is on the request, or the fleet contact.
- **Decision required:** None remaining. The statement was approved as written. Customer B's identity (OQ-013) and the handling of a missing or supplied number (OQ-014) remain open. The effective date is `unknown`.
- **Validator:** John Doe, Dispatch Manager
- **Decision evidence:** `SRC-ABC-007`: requirements gathering session, as reported by the BA ("The decision was already approved by the Dispatch Manager, John Doe yesterday during a requirements gathering session."). Applied as CHG-021 (`KR-ABC-011@R1`).
- **Decision date:** 2026-11-26 (recorded 2026-11-27)
- **Follow-up / impacted work:** Impact assessment IA-005; no impact-review requests were needed. OQ-013 and OQ-014 remain open. No current work item analyses Customer B. WI-REQ-001 (Customer A) does not use this rule.

### VR-011 — Customer B: missing driver phone number does not block submission for provider search
- **Request type:** `knowledge_change`
- **Status:** `pending`
- **Existing knowledge:** `KR-ABC-011@R1` — "For Customer B dispatches, the driver's phone number is optional." (scope: Customer B only; dispatch).
- **Proposed statement:** When a Customer B driver calls for roadside assistance and doesn't have or doesn't want to give a phone number, the intake agent must still be able to submit the request so the provider search can run.
- **Proposed scope:** Customer B only (identifier not stated, OQ-013); call intake, request submission and hand-off to provider search. Must not be applied to any other customer. Whether this becomes a new item or a revision of `KR-ABC-011` is part of the decision.
- **Source/evidence:** Intake team lead (name not stated), statement date not stated, relayed by the BA (session user) in chat on 2026-11-27 as a new requirement to analyse. Information classification: `SOURCE_STATEMENT`.
- **Authority assessment:** A requirement statement, not an approval. The intake team lead's authority over Customer B rules is not stated. The VR-010 approval covers dispatch only and does not approve this statement.
- **Conflict description:** None identified. It goes in the same direction as `KR-ABC-011@R1` but adds a process stage (submission and search) and a condition (driver declines). `KR-ABC-008@R2` has a different customer scope (Customer A). No conflict record created.
- **Business impact:** If approved, a missing phone number alone would not block submission or search for Customer B. It would not waive any other intake check that applies. If rejected or narrowed, the required behaviour would change.
- **Decision required:** (a) Approve, revise or reject. (b) Name the approver and evidence. (c) New item or revision of `KR-ABC-011`. (d) Confirm that only the phone number is removed as a blocker. (e) Effective date.
- **Validator:** `unknown` (owner of Customer B intake rules not identified).
- **Decision evidence:** —
- **Decision date:** —
- **Follow-up / impacted work:** WI-REQ-002. Related: OQ-013 to OQ-018.
