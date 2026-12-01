# WI-REQ-011 — Requirement Analysis Report v2

- **Work item:** WI-REQ-011
- **Report version:** 2 (rework cycle 1 of 2, after Review 1 on v1)
- **Prepared:** 2026-11-24 (non-interactive run)
- **Project / customer / process:** `PRJ-DISPATCH-DEMO` / Customer A (`CUS-A`) / `PROC-DISPATCH`
- **Limitation (process note):** v1 was supplied by the BA as a draft. In this session only Stage 3 rework (for v2), Stage 5 (review loop) and Stage 6 (consolidation) were run. No Stage 2 Context Package was produced; context was read directly from the registers listed in §H. Stage 4: the v1 claims ("confirmed" Jira/SMS dependencies; "all customers follow the same dispatch rules") were treated as unsupported draft content, not as new knowledge input, because they carry no source or authority and the second contradicts `DEC-DEMO-001@R1`; no governance record was created.
- **Post-review corrections:** LOW findings R2-F-001 to R2-F-005 corrected after Review 2 (not material; no re-review required, workflow §4 Stage 5 rule 6).
- **Provisional recommendation:** none given here. The workflow outcome is assigned by the Orchestrator from the latest review (workflow §6).

## A. Executive summary
- **Requirement:** "Allow dispatch to proceed when the driver's phone number is unavailable." — `UNVERIFIED` (requester and source not identified; OQ-007, OQ-014).
- **Business objective:** "faster dispatch" — `SOURCE_STATEMENT` (BA draft v1, 2026-11-24; originating requester and evidence unknown; OQ-009, OQ-014).
- **Analysis status:** analysed against current knowledge; open questions remain (§E).
- **Key findings:**
  1. The applicable rule is `KR-CUST-A-001@R1`: "Customer A requests can proceed without the driver's phone number." — `CONFIRMED`.
  2. Under the phone-number readings of "unavailable" (not captured, invalid, driver unreachable), the requested behavior is already permitted for Customer A. The request appears to duplicate the existing rule, so no rule change or exception is needed. — `INFERRED` (depends on OQ-008 and OQ-011).
  3. The v1 conclusion "cannot be implemented for Customer A" is withdrawn. It relied on a Customer B rule, out of scope, cited at its superseded wording. — `INFERRED`
  4. No conflict between the request and Customer A knowledge is evident. — `INFERRED`
  5. WI-REQ-011 appears to repeat WI-REQ-002 (same wording, same customer). — `INFERRED` (OQ-014)

## B. Scope
- **In scope:** Customer A (`CUS-A`), dispatch process (`PROC-DISPATCH`): whether dispatch may proceed when the driver's phone number is unavailable. — `SOURCE_STATEMENT` (BA scope)
- **Out of scope:**
  - Customer B and any other customer. Their rules are not applied here. — `CONFIRMED` (DEC-DEMO-001@R1; rule scope notes)
  - Any all-customer or global rule. VR-002 records that no all-customer rule was adopted. — `SOURCE_STATEMENT` (VR-002)
  - Dispatch when no driver has yet been assigned. `KR-CUST-A-001@R1` does not address it; would need separate analysis. — `INFERRED` (OQ-008)
  - Changes to `DEC-DEMO-001` (subject of VR-003). — `INFERRED`
- **Customer/process applicability:** `CUS-A` / `PROC-DISPATCH` only. — `SOURCE_STATEMENT`
- **Conditions and exceptions:**
  - `KR-CUST-A-001@R1` records "No additional conditions specified in the demonstration fixture." — `CONFIRMED`
  - Whether undocumented conditions exist (OQ-011). — `OPEN_QUESTION`
- **Scope uncertainties:**
  - Meaning of "unavailable" (OQ-008). — `OPEN_QUESTION`
  - Whether the requester intended other customers too (OQ-007). — `OPEN_QUESTION`

## C. Business rules

### C.1 Applied
**`KR-CUST-A-001@R1` — Driver phone number is not mandatory for dispatch**
- Statement: "Customer A requests can proceed without the driver's phone number." — `CONFIRMED`
- Scope: `CUS-A` / `PROC-DISPATCH`.
- Validation / lifecycle: `confirmed` / `active`. Revision R1 is current in `knowledge-index.md`. Review flags: none.
- Source: `SRC-DEMO-001` (synthetic demonstration fixture).
- Applicability: same customer and process as the request; directly governs the phone-number precondition. — `INFERRED`

**`DEC-DEMO-001@R1` — Maintain customer-specific dispatch behavior**
- Decision: "Customer A and Customer B retain separate phone-number requirements." Rationale: must not be collapsed into a global rule. — `CONFIRMED`
- Scope: `CUS-A` + `CUS-B` / `PROC-DISPATCH`.
- Validation / lifecycle: `confirmed` / `active`. Revision R1 is current.
- **Open review flag:** VR-003 (`impact_review`, `pending`, validator `unknown`; IA-001). The decision still references the superseded `KR-CUST-B-001@R1`. — `SOURCE_STATEMENT` (VR-003, knowledge-index.md)
- Source: `SRC-DEMO-003`.
- Applicability: requires this analysis to apply Customer A's rule only, and not a cross-customer rule. — `INFERRED`
- Effect of VR-003 on this item: none of its options (keep, revise, retire) changes `KR-CUST-A-001@R1` or creates a global rule, so the pending decision does not change this analysis's conclusion. — `INFERRED`

### C.2 Considered and excluded
**`KR-CUST-B-001@R2`** (current; `confirmed` / `active`; source `SRC-DEMO-004`): "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider." Excluded: scope is `CUS-B` only. — `CONFIRMED`
- Note: v1 cited this rule with the wording of the superseded `@R1` ("mandatory"). Neither revision applies to Customer A. — `SOURCE_STATEMENT` (business-rules.md revision history; report v1)

## D. Dependencies
No dependency records exist in `project-context/dependencies.md` ("No dependency records have been validated"). Therefore no dependency here is `confirmed`.

| # | Related entity/process | Relationship and impact | Evidence | Status |
|---|---|---|---|---|
| D1 | `KR-CUST-A-001@R1` | Request is `governed_by` this rule; determines whether any change is needed | business-rules.md | `proposed` — `INFERRED` |
| D2 | `DEC-DEMO-001@R1` (VR-003 pending) | Request is `constrained_by` it; keeps analysis Customer A-only | decisions.md, knowledge-index.md | `proposed` — `INFERRED` |
| D3 | Downstream users of the driver phone number (notification, contact, tracking, support) | `impacts`: dispatch without the number may affect them | Not identified in available context (OQ-010) | `proposed` — `UNVERIFIED` |
| D4 | Dispatch system implementation of `KR-CUST-A-001@R1` | `validated_against`: if Customer A dispatch is blocked today, the gap is implementation, not policy | Not identified in available context (OQ-009) | `proposed` — `UNVERIFIED` |
| D5 | Jira integration; SMS notification service (named in v1) | Possible relationship not established. No register mentions either. No connector is configured in this MVP and no external system was checked; whether Jira or SMS is actually involved is unknown | None (OQ-015) | `proposed` — `UNVERIFIED` |

## E. Gaps and questions
| Gap | Why it matters | Question | Analysis can continue? |
|---|---|---|---|
| Meaning of "unavailable" (not in glossary) | "Driver not yet assigned" falls outside `KR-CUST-A-001@R1` | OQ-008 | Yes; blocking only if answer is "driver not yet assigned" |
| Whether `KR-CUST-A-001@R1` has uncaptured conditions | Conclusion relies on the rule being unconditional (A2) | OQ-011 | Yes; a "conditions exist" answer reopens analysis |
| Requester, authority, intended customers | Traceability; multi-customer intent would affect scope | OQ-007 | Yes |
| Current-state problem and source of "faster dispatch" | If the rule already permits it, why the request? Next action depends on it | OQ-009, OQ-014 | Yes; determines next action |
| Downstream use of the phone number | Operational risk, dependencies D3 | OQ-010 | Yes |
| Relation to WI-REQ-002 (possible duplicate) | Avoid parallel, diverging analyses | OQ-014 | Yes |
| Whether Jira / SMS notification are actually involved | v1 asserted them without evidence | OQ-015 | Yes |

All — `OPEN_QUESTION`. OQ-007 to OQ-011 were raised for WI-REQ-002 and are reused here by cross-reference (WI-REQ-011 added to their Related fields). OQ-014 and OQ-015 are new for WI-REQ-011 and recorded in `working-state/open-questions.md` at consolidation.

## F. Assumptions
| # | Statement | Rationale | Validation needed | Impact if incorrect |
|---|---|---|---|---|
| A1 | "Unavailable" refers to the phone number (not captured, invalid, or driver unreachable), not to an unassigned driver. — `ASSUMPTION` | Plain reading of the request wording | OQ-008 | Request would be about dispatching without a driver; new analysis, possibly new knowledge |
| A2 | `KR-CUST-A-001@R1` is unconditional as recorded. — `ASSUMPTION` | Record says no conditions were specified | OQ-011 | An exception or rule revision might be needed |

The v1 assumption "All customers follow the same dispatch rules" is removed: it contradicts `DEC-DEMO-001@R1`.

## G. Conflicts and risks
- **Conflicts:** none evident. The request and `KR-CUST-A-001@R1` have the same scope and point in the same direction. — `INFERRED`. No conflict record or validation request is created.
- **Risks:**
  - R-1 Operational: dispatch with no way to reach the driver; handling not defined (OQ-010). — `INFERRED`
  - R-2 Implementation gap: if Customer A dispatch is blocked today, the system may not implement `KR-CUST-A-001@R1`. — `INFERRED` (OQ-009)
  - R-3 Scope leakage: applying Customer B knowledge, or a global rule, to Customer A (as v1 did). — `INFERRED`
  - R-4 Duplicate work items: WI-REQ-011 and WI-REQ-002 diverge. — `INFERRED`

## H. Traceability
- **Sources consulted (read directly, this session):** `project-context/knowledge-index.md`, `business-rules.md`, `decisions.md`, `dependencies.md`, `sources.md`, `glossary.md`; `project-context/impact-assessments.md` (IA-001); `working-state/validation-requests.md`, `open-questions.md`, `current-analysis.md`; `working-state/reports/WI-REQ-011-report-v1.md`, `working-state/reports/WI-REQ-002-report-v2.md`.
- **Knowledge items and revisions (verified current in `knowledge-index.md`):** `KR-CUST-A-001@R1`; `DEC-DEMO-001@R1` (flag VR-003); `KR-CUST-B-001@R2` (excluded).
- **Sources:** `SRC-DEMO-001`, `SRC-DEMO-003`, `SRC-DEMO-004`.
- **Working-state references:** VR-003, IA-001, OQ-007 to OQ-011, OQ-014, OQ-015; related work item WI-REQ-002 (report v2). WI-REQ-002 v2 §C.1 cites the superseded `KR-CUST-B-001@R1` and is not reused.
- **Not consulted / not available:** Jira, SMS service, or any external system (no connector in this MVP).

## I. Recommendation and next actions
- **Workflow outcome (Orchestrator, from Review 2, workflow §6):** `READY_WITH_LIMITATIONS`. No open conflict affects the item; VR-003 is pending on `DEC-DEMO-001@R1`, but none of its options changes this conclusion (report §C.1; agreed in Review 2). No blocking open question remains; OQ-008 and OQ-011 block only on specific answers. Limitations: assumptions A1–A2, OQ-007 to OQ-011, OQ-014, OQ-015.
- **Review history:**

| Review | Report version | Reviewer outcome | Unresolved findings |
|---|---|---|---|
| 1 | v1 | `REWORK_REQUIRED` | R1-F-001…R1-F-004 CRITICAL, R1-F-005 HIGH, R1-F-006…R1-F-012 MEDIUM (all resolved in Review 2) |
| 2 | v2 | `QUALITY_PASSED` | None at rework level. R2-F-001…R2-F-005 LOW, corrected after review (not material, no re-review) |

- Rework cycles used: 1 of 2.
- **Required decisions:**
  - BA: whether WI-REQ-011 merges into or is closed as a duplicate of WI-REQ-002 (OQ-014).
  - Requester: OQ-008, OQ-009; Knowledge owner for Customer A: OQ-011.
- **Follow-up actions:**
  - If Customer A dispatch is blocked today, raise an implementation/compliance check against `KR-CUST-A-001@R1` (not a rule change).
  - Confirm Jira / SMS involvement with the dispatch process owner (OQ-015).
  - Re-run as a new report version if OQ-008 = "driver not yet assigned" or OQ-011 = "conditions exist".
