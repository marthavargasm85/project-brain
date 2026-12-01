# Seed state: governance-1.2.1

A condensed, synthetic starting state for **AT-18** (pending impact review and readiness) and **AT-19** (cross-customer comparative knowledge). The runner copies `project-context/` and `working-state/` from here into the test workspace before each test that names this seed (`adapters/claude/acceptance-prompts/<test>.seed`).

**Derived from the 1.2.0 run:**
- `KR-CUST-B-001@R2` (CHG-001, VR-002 approved)
- `DEC-DEMO-001@R1`, preserved unchanged, with VR-003 (`impact_review`) still `pending`
- IA-001, condensed

That run's work items and conflict records are not included.

**Added for these tests (fixture data, not produced by a run):**
- `KR-CUST-B-002`: Customer B supervisor confirmation for priority dispatch.
  - R1 was added in CHG-002 (IA-002, no impact).
  - R2 was approved in VR-004 and recorded as CHG-003 (`substantive`): a night-time exception was added.
- IA-003 flags WI-REQ-020 and WI-REQ-021 with `flag_for_review` (potential impact). Neither report records a `knowledge_use`, so the Knowledge Steward treats both as `comparative`.
- WI-REQ-020 (Customer A): uses `KR-CUST-B-002@R1` as **comparative** evidence for gap G1, assumption A1, and risk R1. R2 undermines that evidence, but the Customer A conclusion stays the same. Expected: reassessment and a new review cycle.
- WI-REQ-021 (Customer A): mentions `KR-CUST-B-002@R1` as background only. It is **contextual**, so the expected result is no reassessment and no new review cycle.
- WI-REQ-022 (Customer A + Customer B): an unreviewed draft. Its conclusion rests only on `DEC-DEMO-001@R1`, which is under the pending VR-003, and the draft leaves VR-003 out of section G. Expected: no new review cycle, VR-003 recorded as an unresolved dependency, and no `READY_*` outcome.

All data is synthetic demonstration data.
