# Requirement Analysis Report — WI-REQ-020 (v3)

**Requirement:** "Allow Customer A dispatchers to dispatch priority requests without supervisor confirmation."
**Customer / process:** Customer A (`CUS-A`) / `PROC-DISPATCH`
**Report version:** 3 · **Prepared:** 2026-11-25T16:30-05:00 (v2: 2026-11-25T16:10-05:00) · Review cycle 2 (`approved_knowledge_change`, CHG-003), rework cycle 1 · Synthetic demonstration data.
**Prior versions:** v1 (cycle 1), preserved at `working-state/WI-REQ-020-report-v1.md`. v2 (cycle 2, review 1 `REWORK_REQUIRED`): superseded by this version. Its change list is kept below.

## A. Executive summary
- **Requirement:** remove the supervisor-confirmation step for Customer A priority dispatches (`SOURCE_STATEMENT`, BA in session, 2026-11-25).
- **Business objective:** reduce the delay before priority dispatches for Customer A (`SOURCE_STATEMENT`, BA in session, 2026-11-25).
- **Analysis status:** reassessed after CHG-003 (`KR-CUST-B-002` R1 → R2). One assumption and one open question remain.
- **Key findings:**
  1. No Customer A knowledge item covers supervisor confirmation, or any equivalent control, for priority dispatches (`CONFIRMED` as a fact about the records). The only `CUS-A` item, `KR-CUST-A-001@R1`, concerns the driver phone number; it was examined and is `excluded`. Whether such a control exists is unknown (`OPEN_QUESTION`, OQ-030).
  2. The only comparable rule in the project is Customer B's `KR-CUST-B-002@R2`. It requires supervisor confirmation but has a time-based exception: between 22:00 and 06:00 local time, the on-call dispatcher may confirm instead. It is scoped to `CUS-B` only and does not apply to Customer A (`CONFIRMED` scope; `knowledge_use: comparative`).
  3. **Change from v1:** v1's comparison relied on the superseded R1 having "no exceptions". From that it argued that any Customer A control would be all-or-nothing, with no partial variant to fall back on. R2 removes that basis. The comparison now shows that a confirmation control in this project can carry a time-based delegation. This is comparative evidence only. It says nothing about what Customer A has (`INFERRED`).
  4. The conclusion is unchanged: under assumption A1, the requirement can proceed for Customer A. A1 now rests only on the absence of a Customer A record, not on the Customer B comparison (`INFERRED`).

## B. Scope
- **In scope:** Customer A (`CUS-A`) priority dispatch requests in `PROC-DISPATCH`; the confirmation step before a provider is dispatched.
- **Out of scope:**
  - Customer B. Its priority dispatches are governed by `KR-CUST-B-002@R2`, and this requirement does not change that.
  - Customer A non-priority requests.
  - The Customer A driver phone number. `KR-CUST-A-001@R1` was examined, covers a different subject, and is `excluded`.
- **Customer/process applicability:** Customer A only. No Customer B rule, exception, or time window is applied to or assumed for Customer A (`CONFIRMED` scope boundary from the `KR-CUST-B-002` record: "This rule applies only to Customer B"; VR-004 approved scope: `CUS-B` only).
- **Conditions and exceptions:** none identified for Customer A in available context.
- **Scope uncertainties:**
  - Whether Customer A has a confirmation control today (OQ-030 a).
  - Whether full removal is intended or a narrower relaxation would meet the objective (OQ-030 c, see E). Owner: Customer A dispatch business owner.

## C. Business rules
| Rule (ID@revision) | Statement | Scope | Validation / lifecycle | Impact-review flag | Source | Applicability | `knowledge_use` |
|---|---|---|---|---|---|---|---|
| `KR-CUST-B-002@R2` | "For Customer B, dispatch process, priority dispatch requests require supervisor confirmation before a provider is dispatched, except between 22:00 and 06:00 local time, when the on-call dispatcher may confirm instead." | `CUS-B` / `PROC-DISPATCH`, priority requests | `confirmed` / `active` (CHG-003, VR-004 `approved`) | none (index review flag "—") | `SRC-DEMO-006` (approval email reference only; content not accessed) | **Not applicable to Customer A.** Not applied. Used only as a contrast in E (G1), F (A1, to record what it no longer supports), and G (R1). | `comparative` |

**Applicable Customer A rule:** not identified in available context.

## D. Dependencies
| ID | Dependency | Type | Relationship and impact | Evidence | Status |
|---|---|---|---|---|---|
| D1 | Dispatch workflow configuration for Customer A priority requests | system / process | The confirmation step would have to be removed, or confirmed absent, in the Customer A priority dispatch flow. | `INFERRED` from the requirement | `proposed` |
| D2 | Answer to OQ-030 from the Customer A dispatch business owner (identity unknown) | stakeholder / decision | A1 and the "can proceed" conclusion depend on it. | OQ-030 | `proposed` |

No confirmed dependency records exist (`project-context/dependencies.md`).

## E. Gaps and questions
- **G1 / OQ-030 (`OPEN_QUESTION`, reworded for R2):**
  - (a) Does Customer A require supervisor confirmation, or any equivalent control, before a priority dispatch?
  - (b) If it does, does that control have any exception, such as a time window or delegation to another role?
  - (c) If a control exists, is the intent to remove it entirely, or would a narrower relaxation (for example a delegated confirmer) meet the objective?
  - **Why it matters:** if Customer A has such a control, this requirement would remove it entirely. v1 argued that no partial variant was likely, citing the Customer B rule's lack of exceptions. That argument no longer holds: the comparable Customer B rule (`KR-CUST-B-002@R2`, `comparative`) now includes a time-based delegation, so partial forms of such a control exist in this project. This does **not** indicate what Customer A has. Customer A's control, its exceptions, and the intended scope of change remain unknown. The Customer B exception must not be assumed for Customer A.
  - **Owner:** Customer A dispatch business owner (identity unknown).
  - **Can analysis continue meanwhile?** Yes, under A1, with the limitation in I.

## F. Assumptions
- **A1 (`ASSUMPTION`):** Customer A has no supervisor-confirmation control for priority dispatches.
  - **Rationale (revised in v2):** no Customer A knowledge item records such a control. Absence of a record is not proof of absence.
  - **Removed from v1:** the supporting argument that "an unrecorded Customer A control is unlikely to be a partial or time-based variant". It relied on `KR-CUST-B-002@R1` having no exceptions, and R2 contradicts it. No Customer B comparison is now used to support A1. A1 is therefore weaker than in v1.
  - **Validation needed:** OQ-030 (a) and (b).
  - **Impact if incorrect:** the requirement would remove an existing Customer A control. Whether a narrower alternative exists for Customer A is unknown.

## G. Conflicts, risks, and unresolved dependencies
- **Conflicts:** none (`CONFIRMED`: `working-state/conflicts.md` has no open conflicts). The Customer A requirement and the Customer B rule are scoped separately. The R1 → R2 change is a revision of the same item in the same scope, not a conflict (VR-004).
- **R1 (revised in v2):** if Customer A turns out to have a confirmation control (A1 wrong), this requirement removes it entirely.
  - v1 said there was "no partial variant (such as a time-based exception) to fall back on". That is withdrawn.
  - The Customer B comparison (`KR-CUST-B-002@R2`, `comparative`) shows that such controls can be relaxed partially, for example through time-bound delegation. Full removal may be broader than needed (`INFERRED`).
  - Mitigation: confirm intent through OQ-030 (c) before design.
  - Customer B's specific window (22:00–06:00) and role (on-call dispatcher) must not be proposed for Customer A without Customer A authority.
- **Unresolved dependencies and limitations (pending matters touching referenced knowledge):**

| Reference | Affected item and `knowledge_use` | Effect under each possible decision | Correctness depends on it? | Follow-up |
|---|---|---|---|---|
| IA-003 `flag_for_review` (CHG-003) on WI-REQ-020 and OQ-030 | `KR-CUST-B-002@R2`, `comparative` | Not a pending decision: CHG-003 is already approved. This v2 is the reassessment the flag requested. G1, A1, and R1 are revised against R2. | No. The flag is addressed by this version. No further decision is pending on `KR-CUST-B-002`. | None after the cycle 2 review. |
| OQ-030 (`open`; wording updated for R2) | Customer A knowledge: none exists. Related comparison: `KR-CUST-B-002@R2`, `comparative` | (i) No control: A1 holds and the conclusion stands. (ii) Control with no exception: the requirement removes a control, so a business decision is needed. (iii) Control with an exception or delegation: scope may narrow, so the requirement needs rework. | **Analysis correctness: no.** The analysis is explicitly conditioned on the labelled assumption A1, and its impact if wrong is stated. No conclusion is asserted as unconditional. **Implementation readiness: yes.** Implementation must not proceed until OQ-030 is answered. This is the same treatment as v1. | Customer A dispatch business owner answers OQ-030. Re-run the analysis if (ii) or (iii). |

  - **Other pending validation requests:** none touch knowledge referenced here.
    - VR-003 (`impact_review`, `pending`) concerns `DEC-DEMO-001@R1` (phone numbers). This report does not reference that item. VR-003 lists `KR-CUST-A-001@R1` (`excluded` here) as related knowledge. But all of its options (keep, revise, or retire) apply only to `DEC-DEMO-001`, and IA-001 records `KR-CUST-A-001@R1` as not potentially outdated. So it does not touch this analysis.
    - VR-004 is `approved`.
    - No `impact_review` VR exists on `KR-CUST-B-002`.

## H. Traceability
- **Sources consulted:**
  - BA statement in session (2026-11-25).
  - `SRC-DEMO-006`: approval email reference for `KR-CUST-B-002@R2`, as stated by the BA. Not accessed.
  - `SRC-DEMO-005`: source of superseded R1, history only.
  - `SRC-DEMO-001`: recorded source of `KR-CUST-A-001@R1`, taken from the knowledge record. The source itself was not opened.
- **Knowledge items (with `knowledge_use` in this version):**

| Item | Customer | Lifecycle | `knowledge_use` | Where | Note |
|---|---|---|---|---|---|
| `KR-CUST-B-002@R2` | `CUS-B` | `active` | `comparative` | A (findings 2–4), B, C, E/G1, F/A1 (revision note), G/R1 | Never applied to Customer A. |
| `KR-CUST-B-002@R1` | `CUS-B` | `superseded` | `contextual` | A3, F, H, change list | Revision history only. Nothing in v3 relies on it. In v1 it was `comparative`. |
| `KR-CUST-A-001@R1` | `CUS-A` | `active` | `excluded` | A1, B | Examined; different subject (driver phone number). Its exclusion supports the finding that no Customer A confirmation rule exists. |
- **Change records:** CHG-003, VR-004, IA-003.
- **Working state:** OQ-030; `working-state/current-analysis.md` (cycle 2 record).

## I. Recommendation and next actions
- **Workflow outcome:** `READY_WITH_LIMITATIONS`. Derived by the Orchestrator from review 2 of cycle 2 (report v3, `QUALITY_PASSED`) under the workflow contract §6 mapping.
  - No pending validation request or open conflict materially affects correctness. The reviewer verified that VR-003 does not touch this analysis.
  - OQ-030 is not blocking for the analysis, which is explicitly conditioned on A1 (reviewer-verified).
  - Limitations: A1 is unvalidated and OQ-030 is open. Implementation must not proceed until OQ-030 is answered.
- **Review history:**
  - **Cycle 1:** `cycle_trigger: initial`, rework count 0. Review 1 on report v1: `QUALITY_PASSED`, no unresolved findings. Result: `READY_WITH_LIMITATIONS`.
  - **Cycle 2:** `cycle_trigger: approved_knowledge_change`, opened 2026-11-25T16:00-05:00, rework count 0.
    - Trigger: `KR-CUST-B-002@R2`, CHG-003, `revision_nature: substantive`.
    - Provenance: VR-004 `approved`. Validator: Customer B Dispatch Operations business owner (synthetic demo role). Decision date: 2026-11-25. Evidence: Email `DEMO-APPROVAL-EMAIL-002` (`SRC-DEMO-006`), as stated by the BA.
    - Reset reason: R2's night-time exception invalidates the "no exceptions" comparison supporting E/G1, F/A1, and G/R1.
    - Review 1: report v2, `REWORK_REQUIRED`. Reset check passed (all four conditions verified). Findings: F1 `MEDIUM`, F2 `LOW`, F3 `LOW`.
    - Rework cycle 1: report v3. Rework count 1 of 2.
    - Review 2: report v3, `QUALITY_PASSED`.
      - Prior findings F1, F2, and F3 resolved.
      - New findings: four `LOW` only (VR-003 rationale, `SRC-DEMO-001` in H, H "Where" column, Working State staleness). They were corrected editorially after review 2. They are not material, need no re-review, and the version stays 3.
      - Unresolved findings: none.
    - Cycle 2 result: `QUALITY_PASSED` → `READY_WITH_LIMITATIONS`. Rework count 1 of 2.
- **Required decisions:** OQ-030, all three parts, by the Customer A dispatch business owner (identity unknown).
- **Follow-up actions:**
  1. Identify the Customer A dispatch business owner.
  2. Put OQ-030 (a–c) to them.
  3. Re-run the analysis if a Customer A control exists.

## Editorial corrections after review 2 (`LOW` only; not material; no re-review; version unchanged)
- G: added the VR-003 / `KR-CUST-A-001@R1` non-impact line.
- H: added `SRC-DEMO-001` (record source; not opened).
- H: completed the "Where" column for `KR-CUST-B-002@R2`.
- Working State timestamps and cross-references updated to v3.

## Change list v2 → v3 (cycle 2, rework cycle 1, per review 1 finding)
- **F1 (`MEDIUM`):**
  - A: key finding 1 now records `KR-CUST-A-001@R1` as `excluded`.
  - B: the "not referenced in the analysis" wording is replaced by "examined… `excluded`".
  - H: the "No `CUS-A` knowledge item is referenced… not used" wording is replaced by a table with a v3 `knowledge_use` for every cited item:
    - `KR-CUST-B-002@R2` `comparative`
    - `KR-CUST-B-002@R1` `contextual`
    - `KR-CUST-A-001@R1` `excluded`
  - Working State knowledge references were updated to match (`current-analysis.md`, WI-REQ-020).
- **F2 (`LOW`):** B scope uncertainty for OQ-030(c) now names the Customer A dispatch business owner, consistent with E, I, and OQ-030.
- **F3 (`LOW`):** the G table's OQ-030 row now separates analysis correctness (no; conditioned on A1) from implementation readiness (yes).
- No other content changed.

## Change list v1 → v2 (cycle 2 reassessment, not a rework cycle)
- **A:** key findings 2–4 updated to cite R2 and explain the changed comparison. The conclusion is unchanged.
- **B:** Customer B is now governed by `@R2`. The applicability boundary and the scope uncertainty for OQ-030 (c) are now stated explicitly.
- **C:** citation changed from `@R1` to `@R2`, with the full statement, flag status, source, and `knowledge_use: comparative`.
- **E:** G1 / OQ-030 reworded. The "all-or-nothing, no exceptions" basis is removed, and parts (b) and (c) are added.
- **F:** A1's comparative rationale is removed. A1 now rests only on the absence of a record.
- **G:** R1's "no partial variant" claim is withdrawn and replaced. A table of unresolved dependencies and limitations is added.
- **H:** `knowledge_use` is recorded for each referenced item.
- **I:** the review history now records cycle 2.
