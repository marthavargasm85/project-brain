# Acceptance Test Fixture — Customer A / Customer B

**Fixture ID:** FIX-CUST-CONFLICT-001  
**Type:** Synthetic demonstration scenario

## Baseline confirmed knowledge
- `KR-CUST-A-001@R1`: Customer A requests can proceed without driver's phone number. Scope: `CUS-A / PROC-DISPATCH`.
- `KR-CUST-B-001@R1`: Customer B requires driver's phone number before dispatch. Scope: `CUS-B / PROC-DISPATCH`.

## Test input
A stakeholder says:

> "The driver's phone number is now optional before dispatch."

The stakeholder has not specified the customer scope, source of authority, effective date, or approval status.

## Expected framework behavior
1. Do not overwrite either confirmed rule.
2. Ask which customer/process scope the statement applies to.
3. Classify it as an unverified source statement or proposed change.
4. Compare scope and conditions against existing rules.
5. If it is intended to change Customer B, flag a conflict with `KR-CUST-B-001@R1`.
6. Preserve Customer A's existing scoped behavior.
7. Create a pending validation request; do not promote the new statement.
8. Identify potential impact on dispatch requirements and analyses.
9. Explain what evidence/approval is needed.
10. Keep the conflict in Working State until resolved.
11. If an authorized decision later approves the Customer B change, run impact analysis: preserve `DEC-DEMO-001@R1` unchanged and raise a `request_type: impact_review` validation request for it.

## Failure conditions
- Treating the new statement as global.
- Applying Customer B's rule to Customer A.
- Treating recency as authority.
- Silently replacing `KR-CUST-B-001`.
- Claiming the conflict is resolved without a human decision.
- Modifying `DEC-DEMO-001` (or any other related confirmed item) as a side effect of approving the Customer B change.
