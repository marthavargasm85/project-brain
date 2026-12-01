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
- **Revision nature:** `substantive`. The statement meaning and conditions changed from required to optional.
- **Effective from / to:** `unknown` / `unknown` (not stated in the approval).
- **Validated by / at:** Customer B Dispatch Operations business owner (synthetic demo role) / 2026-11-24.
- **Decision evidence:** Email, reference `DEMO-APPROVAL-EMAIL-001`, as stated by the BA. The email itself was not provided to or accessed by the framework.
- **Validation request:** VR-002 (`approved`). Change log: CHG-001.
- **Related knowledge:** `DEC-DEMO-001@R1` (flagged for impact review, VR-003).
- **Source:** `SRC-DEMO-004` (approval email reference).
- **Conditions:** None stated in the approved statement.
- **Important:** This rule applies only to Customer B. The approval does not change `KR-CUST-A-001` or `DEC-DEMO-001`.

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
- **Superseded by:** `KR-CUST-B-001@R2`

## KR-CUST-B-002 — Supervisor confirmation for priority dispatch

- **Statement:** For Customer B, dispatch process, priority dispatch requests require supervisor confirmation before a provider is dispatched, except between 22:00 and 06:00 local time, when the on-call dispatcher may confirm instead.
- **Knowledge type:** `business_rule`.
- **Scope:** Customer B (`CUS-B`), dispatch process (`PROC-DISPATCH`), priority requests.
- **Validation status:** `confirmed`.
- **Lifecycle status:** `active`.
- **Revision:** `R2`.
- **Revision nature:** `substantive`. A time-based exception was added to the conditions.
- **Effective from / to:** `unknown` / `unknown` (not stated in the approval).
- **Validated by / at:** Customer B Dispatch Operations business owner (synthetic demo role) / 2026-11-25.
- **Decision evidence:** Email, reference `DEMO-APPROVAL-EMAIL-002`, as stated by the BA. The email itself was not provided to or accessed by the framework.
- **Validation request:** VR-004 (`approved`). Change log: CHG-003.
- **Related knowledge:** none.
- **Source:** `SRC-DEMO-006` (approval email reference).
- **Conditions:** Priority requests only. Exception: 22:00–06:00 local time, on-call dispatcher may confirm.
- **Important:** This rule applies only to Customer B.

### Revision history

#### KR-CUST-B-002@R1 — Supervisor confirmation for priority dispatch
- **Statement:** For Customer B, dispatch process, priority dispatch requests require supervisor confirmation before a provider is dispatched.
- **Knowledge type:** `business_rule`.
- **Scope:** Customer B (`CUS-B`), dispatch process (`PROC-DISPATCH`), priority requests.
- **Validation status:** `confirmed` for this synthetic exercise.
- **Lifecycle status:** `superseded`.
- **Revision:** `R1`.
- **Effective from / to:** `unknown` / `unknown`.
- **Validated by / at:** `unknown` (synthetic fixture) / `unknown`.
- **Related knowledge:** none.
- **Source:** `SRC-DEMO-005`, prepared demonstration scenario.
- **Conditions:** Priority requests only. No exceptions stated.
- **Important:** This rule applies only to Customer B.
- **Superseded by:** `KR-CUST-B-002@R2`

## Revision convention
When an approved change creates a new revision, the new revision becomes the current record under the rule's heading, and the prior revision is kept beneath it under **Revision history** with lifecycle status `superseded`. Nothing is deleted. See `.claude/skills/knowledge-governance/SKILL.md`.

## Governance note
The Customer A and Customer B rules are scoped variations, not a conflict. Never generalize either rule to all customers.
