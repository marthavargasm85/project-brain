# Business Rules

All rules in this file are synthetic demonstration data.

## KR-CUST-A-001 — Driver phone number is not mandatory for dispatch

- **Statement:** Customer A requests can proceed without the driver's phone number.
- **Knowledge type:** `business_rule`.
- **Scope:** Customer A (`CUS-A`), dispatch process (`PROC-DISPATCH`).
- **Validation status:** `confirmed` for this synthetic exercise.
- **Lifecycle status:** `active`.
- **Revision:** `R1`.
- **Effective from / to:** `unknown` / `unknown`.
- **Validated by / at:** `unknown` (synthetic baseline) / `unknown`.
- **Related knowledge:** `DEC-DEMO-001@R1`.
- **Source:** `SRC-DEMO-001`, prepared demonstration scenario.
- **Conditions:** No additional conditions specified in the demonstration fixture.
- **Important:** This rule applies only to Customer A.

## KR-CUST-B-001 — Driver phone number is optional before dispatch

- **Statement:** For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider.
- **Knowledge type:** `business_rule`.
- **Scope:** Customer B (`CUS-B`), dispatch process (`PROC-DISPATCH`).
- **Validation status:** `confirmed`.
- **Lifecycle status:** `active`.
- **Revision:** `R2`.
- **Effective from / to:** `unknown` (the approval is dated 2026-11-24, but no effective date was stated) / `unknown`.
- **Validated by / at:** Customer B Dispatch Operations business owner (synthetic demo role), as stated by the BA / 2026-11-24.
- **Related knowledge:** `DEC-DEMO-001@R1`.
- **Source:** `SRC-DEMO-004`, approval email reference DEMO-APPROVAL-EMAIL-001.
- **Conditions:** None stated in the approval.
- **Decision evidence:** VR-001 (option c) and VR-002, approved 2026-11-24 for `CUS-B` / `PROC-DISPATCH` only. Change record: CHG-001.
- **Important:** This rule applies only to Customer B.

### Revision history

#### KR-CUST-B-001@R1 — Driver phone number is mandatory before dispatch
- **Statement:** Customer B requires the driver's phone number before dispatching a provider.
- **Knowledge type:** `business_rule`.
- **Scope:** Customer B (`CUS-B`), dispatch process (`PROC-DISPATCH`).
- **Validation status:** `confirmed` for this synthetic exercise.
- **Lifecycle status:** `superseded`.
- **Revision:** `R1`.
- **Effective from / to:** `unknown` / `unknown`.
- **Validated by / at:** `unknown` (synthetic baseline) / `unknown`.
- **Related knowledge:** `DEC-DEMO-001@R1`.
- **Source:** `SRC-DEMO-002`, prepared demonstration scenario.
- **Conditions:** Phone number must be available before provider dispatch.
- **Important:** This rule applies only to Customer B.
- **Superseded by:** `KR-CUST-B-001@R2`.

## Revision convention
When an approved change creates a new revision, the new revision becomes the current record under the rule's heading, and the prior revision is kept beneath it under **Revision history** with lifecycle status `superseded`. Nothing is deleted. See `.claude/skills/knowledge-governance/SKILL.md`.

## Governance note
The two rules are scoped variations, not a conflict. Never generalize either rule to all customers.
