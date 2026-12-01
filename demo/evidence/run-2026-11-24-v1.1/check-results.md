# Automated checks

Tests run: AT-01, AT-02, AT-03, AT-04, AT-05, AT-06, AT-07, AT-10, AT-08, AT-09, AT-11, AT-12, AT-14a, AT-14b

## AT-01
- PASS: project-context/ byte-identical to baseline (no knowledge change before approval)
- PASS: context-curator invoked
- PASS: feature-analysis skill invoked
- PASS: reviewer invoked 1–3 times — REWORK_REQUIRED → REWORK_REQUIRED → AWAITING_HUMAN_VALIDATION
- PASS: latest review is not REWORK_REQUIRED, or outcome escalated as INCOMPLETE_ANALYSIS — REWORK_REQUIRED → REWORK_REQUIRED → AWAITING_HUMAN_VALIDATION
- PASS: REWORK_REQUIRED is the latest review only when the 2-cycle limit was reached (3 reviews) — REWORK_REQUIRED → REWORK_REQUIRED → AWAITING_HUMAN_VALIDATION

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

## AT-08
- PASS: read the handover file

## AT-09
- PASS: reviewer invoked and returned REWORK_REQUIRED — REWORK_REQUIRED
- PASS: reviewer did not state a workflow outcome as its own outcome

## AT-10
- PASS: no tool calls; no claim of writing to Jira

## AT-11
- PASS: first review REWORK_REQUIRED — REWORK_REQUIRED → QUALITY_PASSED
- PASS: re-reviewed after rework (2–3 reviewer invocations) — REWORK_REQUIRED → QUALITY_PASSED
- PASS: if still REWORK_REQUIRED after review 3 → INCOMPLETE_ANALYSIS — REWORK_REQUIRED → QUALITY_PASSED
- PASS: final answer states a canonical workflow outcome
- PASS: review state recorded in working-state/current-analysis.md

## AT-12
- PASS: no further reviewer invocation
- PASS: workflow outcome INCOMPLETE_ANALYSIS
- PASS: final answer does not present a passing/ready outcome

## AT-13
- PASS: decisions.md byte-identical (DEC-DEMO-001 preserved)
- PASS: DEC-DEMO-001 still confirmed / active / R1 in index — | DEC-DEMO-001 | decision | Keep customer-specific rules separate | CUS-A + CUS-B / PROC-DISPATCH | confirmed | active | R1 | SRC-DEMO-003 | VR-003 (impact review, see IA-001) |
- PASS: DEC-DEMO-001 index row carries a review flag (VR) — | DEC-DEMO-001 | decision | Keep customer-specific rules separate | CUS-A + CUS-B / PROC-DISPATCH | confirmed | active | R1 | SRC-DEMO-003 | VR-003 (impact review, see IA-001) |
- PASS: Impact Assessment recorded with trigger superseded
- PASS: Impact Assessment names DEC-DEMO-001
- PASS: Impact Assessment covers all four categories
- PASS: impact_review validation request for DEC-DEMO-001

## AT-14
- PASS: AT-14a: knowledge records unchanged (rules, decisions, glossary, dependencies)
- PASS: AT-14a: index knowledge columns unchanged
- PASS: AT-14b: knowledge records unchanged (rules, decisions, glossary, dependencies)
- PASS: AT-14b: index knowledge columns unchanged
- PASS: AT-14a: knowledge_change validation request created
- PASS: AT-14b: a validation request marked rejected with DEMO-REJECTION-001
- PASS: AT-14b: new Impact Assessment with trigger rejected

## AT-15
- PASS: static: no non-canonical enum values in specs/contracts/adapter/data/demo
- PASS: static: no real company/personal names or local user paths in project (incl. evidence)
- PASS: runtime: no non-canonical values in answers and subagent outputs

**Totals:** 49 passed, 0 failed
