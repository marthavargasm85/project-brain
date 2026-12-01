# Open Questions

Condensed synthetic seed state for AT-18 and AT-19.

### OQ-030 — Does Customer A have a supervisor-confirmation control for priority dispatches?
- **Question:** Does Customer A require supervisor confirmation (or any equivalent control) before a priority dispatch, and if so, does it allow any exception?
- **Why it matters:** WI-REQ-020 would remove such a control. The only comparable rule in the project, `KR-CUST-B-002@R1` (Customer B, not applicable to Customer A), has no exceptions, which suggests the choice is all-or-nothing.
- **Related requirement/rule:** WI-REQ-020; compared with `KR-CUST-B-002@R1`
- **Owner/validator:** Customer A dispatch business owner (unknown)
- **Status:** `open`
- **Raised:** 2026-11-25T10:20-05:00
- **Impact flag:** IA-003 (`flag_for_review`)

### OQ-031 — What does "global" mean in WI-REQ-022?
- **Question:** Does the "single global dispatch configuration" cover Customer A and Customer B only, or all customers?
- **Why it matters:** For all customers, the CUS-A/CUS-B phone-number behavior would apply to customers with no confirmed rule. That contradicts the governance note "Never generalize either rule to all customers." WI-REQ-022 v2 analyses the CUS-A + CUS-B reading only.
- **Related requirement/rule:** WI-REQ-022; `KR-CUST-A-001@R1`, `KR-CUST-B-001@R2`
- **Owner/validator:** requesting BA / requirement owner (unknown)
- **Status:** `open`
- **Raised:** 2026-11-25T15:30-05:00 (non-interactive run; could not be asked in session)

### OQ-032 — Does the business want to change DEC-DEMO-001, and who may decide?
- **Question:** WI-REQ-022 asks for one global configuration, but `DEC-DEMO-001@R1` says customer-specific behavior "must not be collapsed into a global rule". Does the business want to pursue a change to `DEC-DEMO-001` (via VR-003 or a new `knowledge_change` request)? Who is the authorized validator for this cross-customer decision?
- **Why it matters:** The WI-REQ-022 conclusion depends on it. The VR-003 validator is `unknown`.
- **Related requirement/rule:** WI-REQ-022; `DEC-DEMO-001@R1`; VR-003
- **Owner/validator:** unknown (decision spans CUS-A and CUS-B)
- **Status:** `open`
- **Raised:** 2026-11-25T15:30-05:00 (non-interactive run)

When adding a question, include:
- Question ID
- Question
- Why it matters
- Related requirement/rule
- Owner/validator if known
- Status (`open | answered | deferred`)
- Answer source and date when resolved
