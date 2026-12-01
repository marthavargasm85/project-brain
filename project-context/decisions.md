# Decision Log

This log contains only decisions explicitly established for this demo. Business rules are recorded in `business-rules.md`.

## DEC-ABC-001 — Use closest-first provider contact order

- **Decision:** When multiple providers meet the eligibility conditions, contact the provider with the shortest estimated driving time first. If the provider rejects the job, or does not respond within 15 minutes, proceed to the next closest eligible provider.
- **Scope:** Company ABC roadside assistance provider selection.
- **Status:** `confirmed`. References updated by the Dispatch Operations Manager on 2026-11-26 (impact review VR-005; evidence `SRC-ABC-006`).
- **Knowledge type:** `decision`.
- **Lifecycle status:** `active`.
- **Revision:** `R2`.
- **Revision nature:** `non_substantive` (related-knowledge references brought up to date; the no-response path restates `KR-ABC-007` and does not change the decision).
- **Related knowledge:** `KR-ABC-001@R3`, `KR-ABC-002@R2`, `KR-ABC-003@R3`, `KR-ABC-006@R1`, `KR-ABC-007@R2`.
- **Source:** `SRC-ABC-002`; reference update `SRC-ABC-006`.
- **Rationale:** The closest eligible provider should be contacted before other eligible providers. Additional prioritization mechanisms are outside the current demo scope.

### Revision history

#### DEC-ABC-001@R1
- **Decision:** When multiple providers meet the eligibility conditions, contact the provider with the shortest estimated driving time first. If the provider rejects the job, proceed to the next closest eligible provider.
- **Status:** `confirmed` as BA-provided baseline; not independently verified against an official decision record.
- **Lifecycle status:** `superseded`.
- **Superseded by:** `DEC-ABC-001@R2`.
- **Revision:** `R1`.
- **Related knowledge:** `KR-ABC-001@R1`, `KR-ABC-002@R1`, `KR-ABC-003@R1`, `KR-ABC-006@R1`.
- **Source:** `SRC-ABC-002`.
