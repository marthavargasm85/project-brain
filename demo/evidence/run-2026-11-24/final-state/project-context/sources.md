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
- **Type:** Approval email (synthetic demonstration)
- **Name:** Customer B dispatch phone-number change approval
- **Reference:** `DEMO-APPROVAL-EMAIL-001`
- **Date:** 2026-11-24
- **Statement evidenced:** For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider.
- **Authority:** As reported by the BA user in session on 2026-11-24, the Customer B Dispatch Operations business owner (a synthetic demo role) approved the change. The email itself was not available to or inspected by the framework. Synthetic exercise source; not real customer policy.
- **Related:** `VR-001`, `KR-CUST-B-001@R2`
