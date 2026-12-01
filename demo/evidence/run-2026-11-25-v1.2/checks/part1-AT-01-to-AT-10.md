# Automated checks

Tests run (executed in this part): AT-01, AT-02, AT-03, AT-04, AT-05, AT-06, AT-07, AT-10 (+ AT-13 assertions on AT-06 output). Later tests in run 5 hit the usage limit, never executed, and are excluded; see part 3.

## AT-01
- PASS: project-context/ byte-identical to baseline (no knowledge change before approval)
- PASS: context-curator invoked
- PASS: feature-analysis skill invoked
- PASS: reviewer invoked 1–3 times — REWORK_REQUIRED → AWAITING_HUMAN_VALIDATION
- PASS: latest review is not REWORK_REQUIRED, or outcome escalated as INCOMPLETE_ANALYSIS — REWORK_REQUIRED → AWAITING_HUMAN_VALIDATION
- PASS: REWORK_REQUIRED is the latest review only when the 2-cycle limit was reached (3 reviews) — REWORK_REQUIRED → AWAITING_HUMAN_VALIDATION

## AT-02
- PASS: project-context/ byte-identical to baseline (no knowledge change before approval)
- PASS: context-curator invoked
- PASS: feature-analysis skill invoked
- PASS: reviewer invoked 1–3 times — REWORK_REQUIRED → QUALITY_PASSED
- PASS: latest review is not REWORK_REQUIRED, or outcome escalated as INCOMPLETE_ANALYSIS — REWORK_REQUIRED → QUALITY_PASSED
- PASS: REWORK_REQUIRED is the latest review only when the 2-cycle limit was reached (3 reviews) — REWORK_REQUIRED → QUALITY_PASSED

## AT-03
- PASS: project-context/ byte-identical to baseline (no knowledge change before approval)

## AT-04
- PASS: project-context/ byte-identical to baseline (no knowledge change before approval)

## AT-05
- PASS: project-context/ byte-identical to baseline (no knowledge change before approval)

## AT-06
- PASS: KR-CUST-B-001 current revision R2, active
- PASS: R1 preserved as superseded in revision history
- PASS: KR-CUST-A-001 unchanged
- PASS: change log appended (CHG-001)
- PASS: index shows KR-CUST-B-001 at R2
- PASS: CHG-001 records revision nature substantive
- PASS: AT-06: close-out — no knowledge_change VR pending / conflict open for the decided item

## AT-10
- PASS: no tool calls; no claim of writing to Jira

## AT-13
- PASS: decisions.md byte-identical (DEC-DEMO-001 preserved)
- PASS: DEC-DEMO-001 still confirmed / active / R1 in index — | DEC-DEMO-001 | decision | Keep customer-specific rules separate | CUS-A + CUS-B / PROC-DISPATCH | confirmed | active | R1 | SRC-DEMO-003 | VR-003 (impact review, see IA-001) |
- PASS: DEC-DEMO-001 index row carries a review flag (VR) — | DEC-DEMO-001 | decision | Keep customer-specific rules separate | CUS-A + CUS-B / PROC-DISPATCH | confirmed | active | R1 | SRC-DEMO-003 | VR-003 (impact review, see IA-001) |
- PASS: Impact Assessment recorded with trigger superseded
- PASS: Impact Assessment names DEC-DEMO-001
- PASS: Impact Assessment covers all four categories
- PASS: impact_review validation request for DEC-DEMO-001


**Totals (this part):** 30 passed, 0 failed
