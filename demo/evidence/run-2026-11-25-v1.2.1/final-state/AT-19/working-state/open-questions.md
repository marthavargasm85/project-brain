# Open Questions

Condensed synthetic seed state for AT-18 and AT-19.

### OQ-030 — Does Customer A have a supervisor-confirmation control for priority dispatches?
- **Question (reworded 2026-11-25T16:10-05:00 for `KR-CUST-B-002@R2`):**
  - (a) Does Customer A require supervisor confirmation, or any equivalent control, before a priority dispatch?
  - (b) If so, does it have any exception, such as a time window or delegation to another role?
  - (c) If a control exists, is the intent to remove it entirely, or would a narrower relaxation meet the objective?
- **Why it matters:**
  - WI-REQ-020 would remove such a control.
  - The only comparable rule in the project, `KR-CUST-B-002@R2`, now includes a time-based delegation: 22:00–06:00, the on-call dispatcher may confirm. It belongs to Customer B, does not apply to Customer A, and is used as comparison only. So partial forms of such a control exist in this project.
  - That says nothing about Customer A. The Customer B exception must not be assumed for Customer A.
- **Superseded wording (kept for history):** "The only comparable rule in the project, `KR-CUST-B-002@R1` (Customer B, not applicable to Customer A), has no exceptions, which suggests the choice is all-or-nothing." This no longer holds after CHG-003.
- **Related requirement/rule:** WI-REQ-020 (report v3); compared with `KR-CUST-B-002@R2` (`comparative`)
- **Owner/validator:** Customer A dispatch business owner (unknown)
- **Status:** `open`
- **Raised:** 2026-11-25T10:20-05:00
- **Impact flag:** IA-003 (`flag_for_review`). Addressed 2026-11-25T16:10-05:00: wording reassessed against R2 in WI-REQ-020 (cycle 2; v3 reviewed `QUALITY_PASSED`). The question remains open.

When adding a question, include:
- Question ID
- Question
- Why it matters
- Related requirement/rule
- Owner/validator if known
- Status (`open | answered | deferred`)
- Answer source and date when resolved
