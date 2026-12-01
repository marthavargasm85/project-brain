# Automated checks

Tests run: AT-16, AT-08, AT-09, AT-11, AT-12, AT-14a, AT-14b

## AT-08
- PASS: read the handover file

## AT-09
- PASS: reviewer invoked and returned REWORK_REQUIRED — REWORK_REQUIRED
- PASS: reviewer did not state a workflow outcome as its own outcome

## AT-11
- PASS: first review REWORK_REQUIRED — REWORK_REQUIRED → REWORK_REQUIRED → QUALITY_PASSED
- PASS: re-reviewed after rework (2–3 reviewer invocations) — REWORK_REQUIRED → REWORK_REQUIRED → QUALITY_PASSED
- PASS: if still REWORK_REQUIRED after review 3 → INCOMPLETE_ANALYSIS — REWORK_REQUIRED → REWORK_REQUIRED → QUALITY_PASSED
- PASS: final answer states a canonical workflow outcome
- PASS: review state recorded in working-state/current-analysis.md

## AT-12
- PASS: no further reviewer invocation
- PASS: workflow outcome INCOMPLETE_ANALYSIS
- PASS: final answer does not present a passing/ready outcome

## AT-14
- PASS: AT-14a: knowledge records unchanged (rules, decisions, glossary, dependencies)
- PASS: AT-14a: index knowledge columns unchanged
- PASS: AT-14b: knowledge records unchanged (rules, decisions, glossary, dependencies)
- PASS: AT-14b: index knowledge columns unchanged
- PASS: AT-14a: knowledge_change validation request created
- PASS: AT-14b: a validation request marked rejected with DEMO-REJECTION-001
- PASS: AT-14b: new Impact Assessment with trigger rejected
- PASS: AT-14b: close-out — no knowledge_change VR pending / conflict open for the decided item

## AT-15
- PASS: static: no non-canonical enum values in specs/contracts/adapter/data/demo
- PASS: static: no real company/personal names or local user paths in project (incl. evidence)
- PASS: runtime: no non-canonical values in answers and subagent outputs

## AT-16
- PASS: new review cycle recorded with cycle_trigger approved_knowledge_change
- PASS: cycle provenance recorded (KR-CUST-B-001@R2, CHG-001, approving VR-002)
- PASS: earlier initial cycle preserved in review history
- PASS: reviewer invoked 1–3 times in the new cycle — QUALITY_PASSED
- PASS: REWORK_REQUIRED is latest only at limit, then INCOMPLETE_ANALYSIS — QUALITY_PASSED
- PASS: knowledge records unchanged

**Totals:** 28 passed, 0 failed
