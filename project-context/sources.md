# Source Register

These sources represent information supplied by the BA for the anonymized Company ABC dataset. The source IDs provide traceability within this demo; they are not references to actual company documents.

## SRC-ABC-001
- **Type:** BA-provided business context (anonymized).
- **Name:** Company ABC roadside assistance process and sample business rules.
- **Provided:** 2026-11-25.
- **Statements evidenced:** Fleet Customers own assets/units such as trailers, trucks, and vans. Drivers contact Company ABC for roadside assistance (examples: flat tire, towing, brake issues). Company ABC contacts repair-shop providers near the vehicle that support the requested service. If a provider accepts, work is dispatched; if it rejects, another eligible provider is considered. Providers can report progress, including technician en route, arrived, work in progress, and work completed. The supplied rules cover the two-driving-hour limit, provider service capabilities, the last-five-jobs rejection condition, customer credit hold, and the fee when the vehicle is absent on technician arrival.
- **Authority:** Information supplied by the BA from actual but anonymized business context. Not independently verified against official policy, contracts, or system documentation.
- **Limitations:** Unspecified details must remain open questions. Do not infer fee amounts, override procedures, routing tools, or detailed rejection-count semantics.

## SRC-ABC-002
- **Type:** BA clarification.
- **Name:** Provider prioritization clarification.
- **Provided:** 2026-11-25.
- **Statements evidenced:** When multiple providers meet the eligibility conditions, Company ABC contacts the provider with the shortest estimated driving time first. If that provider rejects the job, Company ABC proceeds to the next closest eligible provider. Other prioritization mechanisms exist but are intentionally outside the current demo scope.
- **Authority:** Explicit clarification supplied by the BA. Not independently verified against an official decision record.
- **Limitations:** No additional ranking factors should be introduced into this demo.

## SRC-ABC-003
- **Type:** BA approval decision and clarification (chat session).
- **Name:** BA approval of VR-001, VR-002 and VR-003, with answers to follow-up questions.
- **Provided:** 2026-11-25.
- **Statements evidenced:** The BA instructed "Approve VR-001, 002, and 003." The BA also stated that an accepted job resets the consecutive-decline sequence, that a late acceptance cannot be taken after 15 minutes, that the provider location is stored in the system and is the physical location of the repair shop, that the Google fastest route includes traffic, and that driving time is evaluated at the moment the search for providers is run. Earlier the same day the BA stated that the driver shares the vehicle location on the call, that a Google API with the fastest route is used, that the last five jobs means the last five consecutive attempts regardless of customer, that a 15-minute timeout counts as a decline, and that a "different provider" means the next closest eligible provider.
- **Authority:** The session user acting as BA. Name, role and any approval authority beyond this were not stated. Not independently verified against official policy, contracts or system documentation.
- **Limitations:** Chat statements only. The Google API product, departure-time assumption, whether the 15-minute timeout varies by service type, and the provider capability source were not specified.

## SRC-ABC-004
- **Type:** BA instruction (chat session).
- **Name:** BA instruction to store a customer A rule.
- **Provided:** 2026-11-25.
- **Statements evidenced:** The BA instructed: "Store this in your business rules, for customer A the driver phone number is required so that any request for assistance can be dispatched to a provider."
- **Authority:** The session user acting as BA. Name, role and approval authority beyond this were not stated. Not independently verified against official policy, contracts or system documentation. I treated the instruction to store the rule as the authorization to add it.
- **Limitations:** Customer A's identifier and customer type were not stated. Capture point, failure handling and exceptions were not stated. Scope is customer A only.

## SRC-ABC-006
- **Type:** Stakeholder decision notes (**fictional demo supplement**).
- **Name:** Dispatch policy workshop, 2026-11-26: answers to open questions OQ-004, OQ-005, OQ-006, OQ-008 and OQ-012, the remaining open details of the approved rules, and decisions on impact reviews VR-004 to VR-006.
- **Provided:** 2026-11-27, written on the BA's instruction to complete the demo dataset with invented, consistent answers.
- **Statements evidenced:** The revisions approved under VR-009 (`KR-ABC-001@R3`, `KR-ABC-002@R2`, `KR-ABC-003@R3`, `KR-ABC-004@R2`, `KR-ABC-005@R2`, `KR-ABC-007@R2`, `KR-ABC-008@R2`, `KR-ABC-010@R1`, `DEP-ABC-007@R2`, `DEP-ABC-008@R1`, `DEP-ABC-009@R1`) and the impact-review decisions (VR-004 keep, VR-005 and VR-006 revise).
- **Approvers (demo roles):** Dispatch Operations Manager; Provider Network Manager; Credit and Collections Manager; Billing Manager; Customer Service Manager; Customer Account Manager for Fleet Customer A (FC-001).
- **Authority:** Fictional. The workshop, roles and answers were invented for the demo so that the dataset is complete and coherent. They are not Company ABC policy.
- **Limitations:** Use for demonstration only. Do not present these answers as real Company ABC practice.

## SRC-ABC-007
- **Type:** Stakeholder approval in a requirements gathering session, reported by the BA (chat session).
- **Name:** Approval of the Customer B driver phone number rule (VR-010).
- **Provided:** 2026-11-27. The session was held on 2026-11-26 (the BA said "yesterday").
- **Statements evidenced:** The BA first reported that a new business rule had been gathered from a business user specifying that the driver's phone number is optional for Customer B dispatches. The BA then stated: "The decision was already approved by the Dispatch Manager, John Doe yesterday during a requirements gathering session."
- **Authority:** As asserted by the BA: approval by John Doe, Dispatch Manager. No session notes or other record was supplied, and the approver's authority over Customer B rules was not stated. Not independently verified.
- **Limitations:** Customer B's identifier and customer type, the effective date, and how a missing or supplied number is handled were not stated. It was not stated whether John Doe is the business user from whom the rule was gathered. Scope is Customer B only. This session is separate from the workshop in `SRC-ABC-006`.
