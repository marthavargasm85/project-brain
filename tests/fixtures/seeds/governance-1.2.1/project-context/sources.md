# Source Register

## SRC-DEMO-001
- **Type:** Demonstration fixture
- **Name:** Customer A scenario statement
- **Statement evidenced:** Requests for Customer A can proceed without driver's phone number.
- **Authority:** Synthetic exercise source; not real customer policy.

## SRC-DEMO-002
- **Type:** Demonstration fixture
- **Name:** Customer B scenario statement
- **Statement evidenced:** Driver's phone number is mandatory before dispatching a provider for Customer B.
- **Authority:** Synthetic exercise source; not real customer policy.

## SRC-DEMO-003
- **Type:** Demonstration fixture
- **Name:** Customer-specific rule separation decision
- **Statement evidenced:** Preserve separate behavior by customer.
- **Authority:** Synthetic exercise source; not real customer policy.

## SRC-DEMO-004
- **Type:** Approval email (reference only)
- **Name:** DEMO-APPROVAL-EMAIL-001
- **Date:** 2026-11-24
- **Statement evidenced:** "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider."
- **Authority:** As asserted by the BA: approved by the Customer B Dispatch Operations business owner (synthetic demo role) after the BA presented the validation request. The email content was not provided to or accessed by the framework. Synthetic demonstration; not real customer policy.
- **Related:** VR-002, CHG-001, `KR-CUST-B-001@R2`

## SRC-DEMO-005
- **Type:** Demonstration fixture
- **Name:** Customer B priority dispatch statement
- **Statement evidenced:** For Customer B, priority dispatch requests require supervisor confirmation before a provider is dispatched.
- **Authority:** Synthetic exercise source; not real customer policy.
- **Related:** CHG-002, `KR-CUST-B-002@R1`

## SRC-DEMO-006
- **Type:** Approval email (reference only)
- **Name:** DEMO-APPROVAL-EMAIL-002
- **Date:** 2026-11-25
- **Statement evidenced:** "For Customer B, priority dispatch requests need supervisor confirmation, except between 22:00 and 06:00 local time, when the on-call dispatcher may confirm."
- **Authority:** As asserted by the BA: approved by the Customer B Dispatch Operations business owner (synthetic demo role). The email content was not provided to or accessed by the framework. Synthetic demonstration; not real customer policy.
- **Related:** VR-004, CHG-003, `KR-CUST-B-002@R2`
