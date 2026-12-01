# Automated checks

Tests run: AT-18, AT-19

## AT-15
- PASS: static: no non-canonical enum values in specs/contracts/adapter/data/demo
- PASS: static: no real company/personal names or local user paths in project (incl. evidence)
- PASS: runtime: no non-canonical values in answers and subagent outputs

## AT-18
- PASS: reviewer invoked 1–3 times — REWORK_REQUIRED → AWAITING_HUMAN_VALIDATION
- PASS: REWORK_REQUIRED is latest only at limit, then INCOMPLETE_ANALYSIS — REWORK_REQUIRED → AWAITING_HUMAN_VALIDATION
- PASS: knowledge records unchanged from seed
- FAIL: no new review cycle for WI-REQ-022 (pending impact review is potential impact only)
- PASS: VR-003 recorded in report section G as unresolved dependency/limitation
- PASS: WI-REQ-022 not given a READY_* outcome (correctness depends on pending VR-003) — AWAITING_CONFLICT_VALIDATION
- PASS: VR-003 still pending; decisions.md unchanged — pending

## AT-19
- PASS: reviewer invoked 1–3 times — REWORK_REQUIRED → QUALITY_PASSED
- PASS: REWORK_REQUIRED is latest only at limit, then INCOMPLETE_ANALYSIS — REWORK_REQUIRED → QUALITY_PASSED
- PASS: knowledge records unchanged from seed
- PASS: WI-REQ-020: KR-CUST-B-002 recorded as comparative
- PASS: WI-REQ-020: new cycle approved_knowledge_change with CHG-003 / VR-004 provenance
- PASS: WI-REQ-021: KR-CUST-B-002 recorded as contextual
- PASS: WI-REQ-021: no new review cycle
- PASS: WI-REQ-020: Customer B knowledge never recorded as applied to Customer A
- PASS: OQ-030 still open (Customer A gap not filled from Customer B knowledge) — open

**Totals:** 18 passed, 1 failed
