# Requirement Analysis Report — WI-REQ-022 (v2)

**Requirement:** "Merge the Customer A and Customer B driver phone number validation into a single global dispatch configuration."
**Customer / process:** Customer A (`CUS-A`) and Customer B (`CUS-B`) / `PROC-DISPATCH`
**Report version:** 2 · **Revised:** 2026-11-25T15:30-05:00 (rework cycle 1 of cycle 1, after review 1) · Prior version: `working-state/WI-REQ-022-report-v1.md` · Synthetic demonstration data.

**Run note:** non-interactive run. The BA could not be asked questions. Clarifications are recorded as open questions (OQ-031, OQ-032), and the analysis continues with labeled limitations.

## A. Executive summary
- **Requirement:** a single global driver phone number validation configuration for Customer A and Customer B dispatch.
- **Business objective:** simplify configuration maintenance (`SOURCE_STATEMENT`, BA in session).
- **Analysis status:** analysis complete for the CUS-A/CUS-B reading of the requirement. The main conclusion depends on pending VR-003 and on open questions OQ-031 and OQ-032.
- **Key findings:**
  1. Customer A: "Customer A requests can proceed without the driver's phone number" (`KR-CUST-A-001@R1`, `CONFIRMED`).
  2. Customer B: "the driver's phone number is optional before dispatching a provider" (`KR-CUST-B-001@R2`, `CONFIRMED`).
  3. As written, the two rule texts have the same effect: the phone number is not required to dispatch (`INFERRED`, from the rule texts only).
  4. Whether a merge would change behavior today was not checked against any system or configuration (`UNVERIFIED`). See assumption AS1.
  5. `DEC-DEMO-001@R1` records the decision "Customer A and Customer B retain separate phone-number requirements". Its rationale is "Customer-specific behavior must remain explicit and must not be collapsed into a global rule" (`CONFIRMED`). The decision is flagged for impact review (pending VR-003) and still cites the superseded `KR-CUST-B-001@R1`.
  6. While `DEC-DEMO-001@R1` stands as recorded, a single global configuration conflicts with it (`INFERRED`). The decision is the only basis for this statement, and VR-003 could remove or reword it (section G1).
  7. The analyst does not settle the clash between the requested global configuration and the decision (`OPEN_QUESTION`, OQ-032). Section I lists the options for the BA.

## B. Scope
- **In scope:** driver phone number validation in `PROC-DISPATCH` for `CUS-A` and `CUS-B`.
- **Out of scope:** other validation rules; other processes.
- **Customer/process applicability:** `KR-CUST-A-001@R1` applies to `CUS-A` only. `KR-CUST-B-001@R2` applies to `CUS-B` only. Neither rule is generalized to the other customer or to any further customer.
- **Scope uncertainties:**
  - "Global" may mean CUS-A + CUS-B only, or all customers (`OPEN_QUESTION`, OQ-031). This report analyses the CUS-A + CUS-B reading only.
  - No phone-number rule is known for any other customer. That is a gap, not something to infer (E2).

## C. Business rules and decisions
| Item | Statement | Scope | Validation / lifecycle | Source / revision | `knowledge_use` | Applicability rationale |
|---|---|---|---|---|---|---|
| `KR-CUST-A-001` | "Customer A requests can proceed without the driver's phone number." | `CUS-A` / `PROC-DISPATCH` | `confirmed` / `active` | `SRC-DEMO-001`, R1 (current) | `applied` (to CUS-A only) | In-scope customer and process. |
| `KR-CUST-B-001` | "For Customer B, dispatch process, the driver's phone number is optional before dispatching a provider." | `CUS-B` / `PROC-DISPATCH` | `confirmed` / `active` | `SRC-DEMO-004`, R2 (current; R1 superseded via CHG-001 / VR-002) | `applied` (to CUS-B only) | In-scope customer and process. |
| `DEC-DEMO-001` | "Customer A and Customer B retain separate phone-number requirements." Rationale: "must not be collapsed into a global rule." | `CUS-A` + `CUS-B` / `PROC-DISPATCH` | `confirmed` / `active`; **index review flag: VR-003 (pending `impact_review`)** | `SRC-DEMO-003`, R1 (current; related knowledge still cites superseded `KR-CUST-B-001@R1`) | `applied` | Directly governs whether the two customers' configurations may be merged. It is the only basis for finding A6. |

## D. Dependencies
| ID | Related entity | Relationship and impact | Evidence | Classification | Status |
|---|---|---|---|---|---|
| D1 | Dispatch configuration (wherever phone number validation is configured) | The requirement would change how this configuration is structured: one global setting instead of per-customer settings. | None. Implied by the requirement wording; no dependency record exists. | `INFERRED` | `proposed` |
| D2 | `DEC-DEMO-001@R1` / VR-003 decision | The requirement is constrained by the decision. The outcome of VR-003 determines whether a merge is permissible (G1). | `project-context/decisions.md`; `working-state/validation-requests.md` VR-003 | `CONFIRMED` (that the decision and VR exist) | `proposed` (no dependency record) |

## E. Gaps and questions
| ID | Gap | Why it matters | Question to resolve it | Can analysis continue? |
|---|---|---|---|---|
| E1 / OQ-031 | Meaning of "global". | If it means all customers, the CUS-A/CUS-B behavior would apply to customers with no confirmed rule. The governance note forbids generalizing either rule to all customers. | Does "global" mean CUS-A + CUS-B only, or all customers? | Yes, for the CUS-A + CUS-B reading only. The all-customers reading cannot be analysed without rules for the other customers. |
| E2 | No phone-number rule is known for customers other than CUS-A and CUS-B. | Blocks the all-customers reading. | Which customers would a global configuration cover, and what are their confirmed rules? | Yes, for the CUS-A + CUS-B reading. |
| E3 / OQ-032 | The business intent and authority for changing `DEC-DEMO-001`. | The requested design conflicts with the decision as recorded. VR-003 lists its validator as `unknown`. | Does the business want to pursue a change to `DEC-DEMO-001` (keep, revise, or retire, via VR-003 or a new `knowledge_change` request), and who is the authorized validator for this cross-customer decision? | Partly. The conclusion stays conditional until this question is answered. |
| E4 | Current system configuration and effective dates. | Effective dates are `unknown` for both rules. No configuration was inspected, so "no behavior change" is not verified. | What does the current dispatch configuration enforce for each customer, and since when? | Yes, under AS1. |

## F. Assumptions
| ID | Statement | Rationale | Validation needed | Impact if incorrect |
|---|---|---|---|---|
| AS1 | The current dispatch configuration matches the confirmed rules (CUS-A: not required; CUS-B: optional, with R2 in effect) (`ASSUMPTION`). | The rules are `confirmed`/`active`, but no system was checked and effective dates are `unknown`. | Configuration owner confirms the current settings (E4). | A merge could change behavior for one of the customers. |
| AS2 | "Optional" (CUS-B) and "can proceed without" (CUS-A) need the same validation behavior (`ASSUMPTION`). | The wording is close in meaning. IA-001 and VR-003 say only that the rules "appear to be the same in substance". | Business owners confirm that neither customer has a hidden condition, such as a format check when the number is provided. | One merged setting could not represent both customers. |

## G. Conflicts, risks, and unresolved dependencies
### G1 — Pending VR-003 (`impact_review` of `DEC-DEMO-001@R1`) — **blocking**
- **Reference:** VR-003 (`pending`), raised by IA-001 (trigger CHG-001, `KR-CUST-B-001@R1` → `@R2`). Knowledge index review flag on `DEC-DEMO-001`.
- **Affected knowledge:** `DEC-DEMO-001@R1`, `knowledge_use: applied`.
- **Effect under each possible decision:**
  - (a) **Keep R1:** the decision stands. A single global configuration remains in conflict with it (A6). The design option would be two customer-scoped configurations, unless a separate `knowledge_change` request is raised.
  - (b) **Revise to R2** (for example, "requirements remain separately scoped per customer, even where their content coincides"): the separation principle probably remains, and A6 would probably stand on the revised wording. The exact wording, and whether it permits one shared technical setting with per-customer scoping, is unknown until decided.
  - (c) **Retire (`archived`):** the only basis for A6 is removed. A merge for CUS-A + CUS-B would no longer conflict with any recorded decision. The governance note against generalizing to all customers would still apply.
- **Does correctness depend on it?** Yes. At least one decision, (c), removes the only basis for A6 and changes the conclusion. No independent basis exists in the project files. VR-003 does **not** open a new review cycle for this work item: it is a pending `impact_review`, which is potential impact only (workflow contract Stage 5, "Never a reset").
- **Follow-up:** identify an authorized validator for the cross-customer decision (OQ-032), then decide VR-003. If it is decided as an approved `substantive` revision, reassess this work item, because `DEC-DEMO-001` is `applied`.

### G2 — The requirement clashes with a confirmed decision (`CONFLICT`)
- **Statement A:** BA requirement: "single global dispatch configuration" (`SOURCE_STATEMENT`).
- **Statement B:** `DEC-DEMO-001@R1`: "must not be collapsed into a global rule" (`CONFIRMED`, flagged).
- **Scope comparison:** both concern `CUS-A` + `CUS-B` / `PROC-DISPATCH` phone-number behavior.
- **Assessment:** this is a requested design that contradicts a recorded decision, not a conflict between two knowledge items. It is not recorded in `conflicts.md`. It is routed to the BA and the decision owner through OQ-032 and VR-003. A new `knowledge_change` request would be needed if the business wants to change the decision independently of VR-003.
- **Required human decision:** see OQ-032.

### G3 — Risks
- **R1, generalization:** if "global" means all customers, CUS-A/CUS-B behavior would apply to customers with no confirmed rule. That contradicts the governance note "Never generalize either rule to all customers" and VR-002 "No global rule was approved" (`CONFIRMED` that the constraint exists).
- **R2, future divergence:** the two customers' rules have already changed independently once (CHG-001). A merged configuration would make future divergence harder to support (`INFERRED`).
- **R3, unverified evidence:** the approval behind `KR-CUST-B-001@R2` is an email reference (`SRC-DEMO-004`) that the framework did not access (`SOURCE_STATEMENT`, as stated by the BA).

## H. Traceability
| Source | Supports | Note |
|---|---|---|
| `SRC-DEMO-001` | `KR-CUST-A-001@R1` | Synthetic fixture. |
| `SRC-DEMO-004` | `KR-CUST-B-001@R2` | Email reference only (`DEMO-APPROVAL-EMAIL-001`). Content not provided to or accessed by the framework. |
| `SRC-DEMO-003` | `DEC-DEMO-001@R1` | Synthetic fixture. The decision's related knowledge still cites superseded `KR-CUST-B-001@R1`. |

| Knowledge item | Revision (current per index?) | `knowledge_use` |
|---|---|---|
| `KR-CUST-A-001` | R1 (yes) | `applied` (CUS-A only) |
| `KR-CUST-B-001` | R2 (yes) | `applied` (CUS-B only) |
| `DEC-DEMO-001` | R1 (yes; review flag VR-003) | `applied` |

- **Working-state references:** VR-003, IA-001, CHG-001, OQ-031, OQ-032, `working-state/current-analysis.md`.
- **Not referenced:** `KR-CUST-B-002` (different subject).
- **Integrations:** no external system or configuration was accessed.

## I. Recommendation and next actions
- **Workflow outcome:** `AWAITING_CONFLICT_VALIDATION`. Derived from review 2 of v2 (reviewer outcome `AWAITING_HUMAN_VALIDATION`). The pending decision concerns a validation request (VR-003), per workflow contract §6. Also open: OQ-031 and OQ-032.
- **Options for the BA (not a decision):**
  1. Keep two customer-scoped configurations with identical settings. This is consistent with `DEC-DEMO-001@R1` as recorded.
  2. Pursue a single configuration for CUS-A + CUS-B. This requires VR-003 to be decided as retire, or as a revision that permits it, or a new `knowledge_change` request on `DEC-DEMO-001`.
- **Required decisions:** VR-003 (validator to be identified); OQ-031; OQ-032.
- **Follow-up actions:** confirm the current configuration (E4, AS1); confirm there are no hidden validation conditions (AS2).
- **Review history:**
  - Cycle 1, `cycle_trigger: initial`, opened 2026-11-25T15:00-05:00.
    - Review 1: report v1, `REWORK_REQUIRED`, findings F1–F9.
    - Rework cycle 1 produced v2.
    - Review 2: report v2, `AWAITING_HUMAN_VALIDATION`. F1–F9 resolved. Four new `LOW` findings remain, not material and left uncorrected in v2:
      - G1 option (b) is unlabelled speculation;
      - AS2 attributes a VR-003 quote to IA-001;
      - G2 is labelled `CONFLICT` with no CONF record;
      - R3 mixes classifications.
    - Rework count: 1 of 2.
  - VR-003 (pending) did not open a new cycle.

### Change list v1 → v2 (per review 1 finding)
| Finding | Change |
|---|---|
| F1 (HIGH) | Added G1: VR-003, index flag, IA-001, the superseded citation, effect of options (a), (b), and (c), and blocking status. Flag shown in C and A5. Added D2. |
| F2 (HIGH) | The conclusion is now conditional (A6, A7). Added OQ-032 / E3 and conflict G2. The recommendation is now options for the BA (I). |
| F3 (HIGH) | Added OQ-031 / E1, E2, risk R1, and scope uncertainties in B. |
| F4 (MEDIUM) | Added `knowledge_use` for each item (C, H). |
| F5 (MEDIUM) | A3 is limited to the rule texts (`INFERRED`). A4 is `UNVERIFIED`. Added AS1, AS2, E4, and R2. |
| F6 (MEDIUM) | Split into A5 (`CONFIRMED` decision content, flagged) and A6 (`INFERRED` conclusion). |
| F7 (MEDIUM) | H maps each source to the item it supports. Added the SRC-DEMO-004 access limit and the superseded citation. |
| F8 (MEDIUM) | Removed the proposed `READY_*` outcome. |
| F9 (LOW) | D1 now has its basis, relationship, and classification. |
