# Requirement Analysis Report: WI-REQ-002

**Report version:** 2 | **Date:** 2026-11-27 | **Workflow outcome:** `AWAITING_CONFLICT_VALIDATION` (from review 2; pending `VR-011`, no conflict identified)

Each statement carries one information classification. A label on a heading, list lead-in or table note covers every statement under it unless a statement has its own. `proposed` and `confirmed` in section D are dependency statuses, not classifications. Version 1 was replaced in this file; its findings and the changes are listed in the change list at the end.

## A. Executive summary

- **Requirement** (`SOURCE_STATEMENT`: intake team lead, name and date not stated, relayed by the BA; not approved): "When a Customer B driver calls for roadside assistance and doesn't have or doesn't want to give a phone number, the intake agent must still be able to submit the request so the provider search can run."
- **Business objective** (`INFERRED`): a missing phone number should not stop a Customer B driver's request from reaching provider search. Actors: Customer B driver, intake agent.
- **Business rationale** (`OPEN_QUESTION`): the reason and expected value are not stated.
- **Analysis status** (`SOURCE_STATEMENT`: this work item's record): version 2 reviewed (review 2: `AWAITING_HUMAN_VALIDATION`); workflow outcome `AWAITING_CONFLICT_VALIDATION`.
- **Key findings:**
  1. `CONFIRMED`: "For Customer B dispatches, the driver's phone number is optional." (`KR-ABC-011@R1`)
  2. `INFERRED`: no reviewed confirmed rule with established applicability to Customer B governs phone number handling at submission or hand-off to search. This does not mean that no intake or provider selection rule applies. `KR-ABC-011@R1` is scoped to dispatch, does not mention a driver who declines, and gives no authority over submission or search.
  3. `INFERRED`: the requirement goes in the same direction as that rule. Dispatch is the "assignment/sending of accepted work to a provider" (`glossary.md`, "Dispatch"), so it follows provider acceptance (`DEP-ABC-004`), which follows search. The extension to submission and search is pending as `VR-011`.
  4. `INFERRED`: no reviewed Customer B rule or record requires a phone number to submit or search. The glossary's "Intake" entry includes "capture contact data" but names no phone number. This absence in the reviewed context does not prove that no system requires one.
  5. `OPEN_QUESTION`: Customer B's identity and type are unknown (`OQ-013`), so applicability of other intake rules cannot be determined.
  6. `OPEN_QUESTION`: whether anyone must reach the driver later is not defined (`OQ-017`).

## B. Scope

**In scope: behaviour** (`SOURCE_STATEMENT`, the requirement):
- Customer B calls where the driver has no phone number, or does not want to give one.
- The intake agent can still submit the request, so that provider search can run.

**Process boundary** (`INFERRED`): call intake, request submission and hand-off to provider search. It ends when search can start. Dispatch is outside it.

**Out of scope** (`INFERRED`):
- Waiving any other intake check (needs confirmation, `OQ-016`).
- Running the search: eligibility, ranking, provider contact, timeout and escalation.
- Provider acceptance and dispatch. "So the search can run" promises neither a provider nor a dispatch.
- Fees and charging.
- Any other customer, including Customer A.
- Connectors or system integration.

Items from outside the boundary are used only as inputs to, or risks after, the hand-off.

**Customer applicability** (`SOURCE_STATEMENT`, the requirement): Customer B.

**Scope uncertainties:**
- `ASSUMPTION`: the Customer B in the requirement is the one in `KR-ABC-011@R1` (F1).
- `OPEN_QUESTION`: Customer B's identifier and type (`OQ-013`); meaning of "submit" and handling of the two cases (`OQ-015`); target date (`OQ-018`).

**Draft restatement for the BA** (`INFERRED` proposal, not approved): "For a Customer B roadside assistance call, a missing driver phone number, whether the driver has none or declines to give it, must not by itself prevent the intake agent from submitting the request for provider search. Other applicable intake checks are unchanged."

`INFERRED`: "by itself" and the last sentence are narrowing additions by this analysis (F2). They are **not** in the `VR-011` proposed statement. Approving `VR-011` as written would approve neither the restatement nor F2 unless the decision under part (d) says so.

**Draft test conditions** (`INFERRED` proposals; all depend on `VR-011` approval):
1. Driver has no number, other applicable checks pass: the request can be submitted and search can start. (Also depends on F1.)
2. Driver declines, other applicable checks pass: same result. (Also depends on F1 and F3.)
3. Another applicable intake check fails: the missing-phone behaviour does not override it. (**Depends on F2.**)
4. A non-Customer B request: this requirement changes nothing.

`OPEN_QUESTION`: what happens when a driver does give a number (`OQ-014`).

## C. Business rules

**Applied: none.** `INFERRED`: no referenced item's scope both covers Customer B and covers intake submission to hand-off with its applicability established.

**Closest Customer B rule** (`comparative`)

| ID and statement | Scope | Status | Source |
|---|---|---|---|
| `KR-ABC-011@R1`: "For Customer B dispatches, the driver's phone number is optional." | Customer B only; dispatch | confirmed / active; effective dates unknown | `SRC-ABC-007` |

- `INFERRED` (rationale): it is the basis for the direction of the requirement, the process-scope gap and `VR-011`. It is not authoritative for submission or search. It stays confirmed for its own dispatch scope. Linking it to this requirement's Customer B depends on F1.
- `SOURCE_STATEMENT` (`SRC-ABC-007`, approval limits): approval by John Doe, Dispatch Manager, on 2026-11-26 is as reported by the BA. No session record was supplied, authority over Customer B rules was not stated, and it was not independently verified.
- `INFERRED`: that approval does not extend to `VR-011`.

**Other rules** (all `comparative`). The "ID and summary" and "Scope" columns report records (`CONFIRMED`). The "Why comparative" column is `INFERRED`.

`CONFIRMED`: all are confirmed / active, effective from 2026-12-01, source `SRC-ABC-006` (with earlier bases where the record lists them).

`OPEN_QUESTION`: which behaviour governs before that date (`OQ-018`).

| ID and summary | Scope | Why comparative |
|---|---|---|
| `KR-ABC-010@R1`: account and registered unit linked before search; intake order puts customer-specific contact rules before search | Intake, all Fleet Customers | Falls in the process boundary, but whether Customer B is a Fleet Customer is unknown. Neither applied nor waived. |
| `KR-ABC-004@R2`: credit checked before search; on hold, no dispatch, driver told, fleet contact notified; limited one-request override | Customer eligibility; Fleet Customers | Same as above. |
| `KR-ABC-001@R3`: two-driving-hour limit; vehicle location is the one the driver shares on the call | Provider selection / dispatch | Outside the boundary. Basis for the location input and its risk. |
| `KR-ABC-002@R2`: provider must support all requested services | Provider selection / dispatch | Outside the boundary. Basis for requested service as a search input. |
| `KR-ABC-007@R2`: with no eligible provider left, supervisor contacts the fleet contact; no driver phone step stated | Provider selection / dispatch | Outside the boundary. Basis for the later-reachability question. |
| `KR-ABC-005@R2`: before the dry-run fee, dispatcher tries the driver (where a number is on the request) or the fleet contact | Service execution and charging | Outside the boundary. Basis for the later-reachability risk. |

`INFERRED`: once Customer B's type is known (`OQ-013`) and the date is set (`OQ-018`), reassess `KR-ABC-010@R1` and `KR-ABC-004@R2` for `applied`. The four items outside the boundary stay `comparative` unless the boundary is widened.

**Other customer** (`comparative`, never applied):
- `CONFIRMED`: `KR-ABC-008@R2` requires a driver phone number for Customer A (FC-001) only (confirmed / active from 2026-12-01; `SRC-ABC-006`).
- `INFERRED`: its capture point, format, fleet contact fallback, hold and no-override conditions are not carried to Customer B, and neither are their opposites. It is a contrast and a source of questions. Its citation as an example in `KR-ABC-010@R1` and `DEP-ABC-009` does not apply it to Customer B.

**Contextual:** `KR-ABC-003@R3`, `KR-ABC-006@R1`, `DEC-ABC-001@R2`, `KR-ABC-002@R1`, `KR-ABC-004@R1`.

**Review flags** (`CONFIRMED`, `knowledge-index.md`): none on any current referenced item.

`SOURCE_STATEMENT` (`sources.md`): `SRC-ABC-006` is a fictional demo supplement and is not real Company ABC policy.

## D. Dependencies

**Recorded dependencies.** Relationship and record status are `CONFIRMED` (`dependencies.md`); the impact column is `INFERRED`.

| Dependency and relationship | Impact on this requirement | Evidence | Status |
|---|---|---|---|
| `DEP-ABC-009@R1`: search depends on unit identification, credit check and customer-specific contact rules | `KR-ABC-011@R1` states no required contact item. Whether the other checks apply to Customer B is undetermined. | `KR-ABC-010@R1`, `KR-ABC-004@R2`, `SRC-ABC-006` | confirmed |
| `DEP-ABC-005`: service eligibility depends on credit status | Bears on `OQ-016` and F2. Applicability to Customer B undetermined. Its effect on search is covered by `DEP-ABC-009@R1`. | `KR-ABC-004@R1` (superseded), `SRC-ABC-001` | confirmed |
| `DEP-ABC-004`: dispatch depends on provider acceptance | Places dispatch after the hand-off. | `SRC-ABC-001` | confirmed |
| `DEP-ABC-002@R2`: eligibility depends on driving time from the driver-shared vehicle location | Location is a search input. | `KR-ABC-001@R3`, `SRC-ABC-001`, `SRC-ABC-006` | confirmed |
| `DEP-ABC-007@R2`: driving time depends on an external routing service, with manual fallback | Downstream of the hand-off; no phone content. | `KR-ABC-001@R3`, `SRC-ABC-006` | confirmed |
| `DEP-ABC-001`: eligibility depends on requested service | Requested service is a search input. The record cites superseded `KR-ABC-002@R1`; `IA-004` judged the relationship unchanged. | `KR-ABC-002@R1`, `SRC-ABC-001` | confirmed |

**Candidate dependencies** (all status `proposed`; the need described is `INFERRED`):

| ID and related process | Relationship and impact | Evidence |
|---|---|---|
| P1: intake form or system | Submission would need to accept a blank phone field. No system or mandatory-field list is recorded. | Requirement |
| P2: location capture | If no callback is possible, an unclear location may not be correctable after the call. | `KR-ABC-001@R3` |
| P3: later contact | Outcome notices, updates and pre-fee contact may need a driver number, fleet contact or other route. | `KR-ABC-004@R2`, `KR-ABC-005@R2`, `KR-ABC-007@R2` |
| P4: provider / technician | They may need to reach the driver. No reviewed item says so, or says whether the number is passed on. | None |
| P5: intake team | Agent guidance would need to cover both cases. | Requirement |

## E. Gaps and questions

The "Gap", "Why it matters" and "Can analysis continue?" columns are `INFERRED`; each question is an `OPEN_QUESTION`.

| Gap | Why it matters | Question | Can analysis continue? |
|---|---|---|---|
| No approved basis for submission/search behaviour | The confirmed rule covers dispatch only | `VR-011`, parts (a) to (e) (section G) | Yes, but the requirement is not an approved rule |
| Customer B identity and type | Decides which intake rules and contact routes exist | `OQ-013` | Yes, applicability undetermined |
| Other intake checks | Risk of bypassing identification or credit | `OQ-016` | Yes, with assumption F2 |
| Submission behaviour, two cases, later entry, intake "contact data" | Needed for acceptance criteria | `OQ-015` | Yes |
| Privacy, consent, caller ID: none identified in available context | Caller ID must not be assumed to be an acceptable substitute | `OQ-015` | Yes |
| Whether the agent still asks; format; alternative contact; exceptions | Defines intake behaviour | `OQ-014` | Yes |
| Later reachability, including dropped calls | Search may run while no one can be reached | `OQ-017` | Yes for submission; downstream behaviour cannot be determined |
| Target date | Related rules start 2026-12-01 | `OQ-018` | Yes; earlier behaviour cannot be determined |
| Business rationale | Not stated | Why is this needed? (ask the intake team lead) | Yes |

## F. Assumptions

All statements in this table are `ASSUMPTION`.

| # | Statement | Rationale | Validation needed | Impact if incorrect |
|---|---|---|---|---|
| F1 | Both uses of "Customer B" mean the same customer | Same label | `OQ-013` | The requirement loses its related confirmed Customer B rule |
| F2 | The requirement removes only the phone number as a blocker | A narrow reading avoids overriding other rules | `OQ-016`; `VR-011` part (d) | Possible conflict with `KR-ABC-010@R1`, `KR-ABC-004@R2`, `DEP-ABC-009@R1`, if they apply; test 3 changes |
| F3 | Having no number and declining get the same outcome | The requirement joins them with "or" | `OQ-015` | Separate flows and tests needed |

## G. Conflicts, risks, and unresolved dependencies

**Conflicts** (`INFERRED`): none identified. `conflicts.md` has no records. `KR-ABC-008@R2` has a different customer scope.

**Pending validation request: `VR-011`** (`SOURCE_STATEMENT`, the record: `knowledge_change`, `pending`, validator `unknown`).
- **Proposed statement:** the lead's wording, as quoted in A.
- **Affected knowledge:** `KR-ABC-011@R1` (`comparative`).
- **Decision required:** (a) approve, revise or reject; (b) name the approver and evidence; (c) new item or revision of `KR-ABC-011`; (d) confirm that only the phone number is removed as a blocker; (e) effective date.

**Effect of each decision** (`INFERRED`):

| | Approved as written | Revised | Rejected | Deferred |
|---|---|---|---|---|
| In-scope behaviour | Has a decided basis for Customer B | Follows the revised wording and scope | No approved basis; remains only the lead's statement | Unchanged; still no approved basis |
| Draft restatement | Not approved by this alone; needs part (d) | Rewrite to match | Withdrawn | Stays a proposal |
| Tests | 1 and 2 supported (2 still needs F3 if the wording leaves handling open); 3 depends on F2 via part (d); 4 stays | Rewrite 1 to 4 as needed | 1 to 3 withdrawn; 4 stays | 1 to 3 stay conditional |
| Assumptions | F1 resolved only if the approval or `OQ-013` identifies the customer; F2 only via (d) or `OQ-016`; F3 only if the decision says both cases are handled alike | Reassess F1 to F3 | F2 and F3 lapse; F1 remains for the link to `KR-ABC-011@R1` | All remain |
| P1, P5 | Remain `proposed` until confirmed | Reassess | No longer driven by an approved need | Remain `proposed` |

`KR-ABC-011@R1` changes only if the decision under (c) revises it. A rejection leaves it unchanged.

**Does correctness depend on `VR-011`?** (`INFERRED`) **Yes**, for the conclusion that the intake agent must be able to submit a Customer B request without a phone number. The statements of what `KR-ABC-011@R1` says and does not say rest on its own record. Linking it to the requirement's Customer B still depends on F1 and `OQ-013`.

**Follow-up** (`INFERRED`): on approval or revision, record the decision through Knowledge Governance (new confirmed revision or item, change-log entry, impact analysis), then reassess the affected sections of this work item and test the review-cycle conditions. On rejection, mark `VR-011` rejected, run impact analysis, and withdraw or rework the items above. On deferral, keep the item blocked on this point. In every case, run the close-out check.

**Impact reviews and impact flags** (`CONFIRMED`, `knowledge-index.md` review flags): none flagged on current referenced knowledge. No `impact_review` request is pending (`validation-requests.md`).

**Scope comparison** (`INFERRED`):

| Item | Customer | Process | Phone number |
|---|---|---|---|
| `KR-ABC-011@R1` | Customer B | Dispatch | Optional |
| Requirement | Customer B | Submission, so search can run; includes refusal | Must not stop submission |
| `KR-ABC-008@R2` | Customer A (FC-001) | Intake and dispatch | Required |

**Risks** (`INFERRED`):
- R1: no way to reach the driver after the call.
- R2: a wrong or unclear location may not be correctable, possibly affecting search results, arrival or the dry-run fee. The recorded rule is separate (`CONFIRMED`, `KR-ABC-005@R2`): "The fee is waived if the reported location was entered incorrectly by Company ABC."
- R3: "must still be able to submit" is read as bypassing other checks.
- R4: Customer A and Customer B phone handling are mixed up at intake.
- R5: if the fleet contact rules apply and no fleet contact is known, notices have no route.

**Traceability limitation** (`SOURCE_STATEMENT`, `knowledge-change-log.md` note): a test reset removed records of a former Customer B rule. They were not consulted and are not evidence.

**Required human decision:** `VR-011`.

## H. Traceability

- **Sources:** `SRC-ABC-001`, `SRC-ABC-002`, `SRC-ABC-003` (earlier basis of `KR-ABC-001@R3`, `003@R3`, `007@R2`; cited only as recorded lineage), `SRC-ABC-004` (earlier basis of `KR-ABC-008@R2`; lineage only), `SRC-ABC-006` (fictional), `SRC-ABC-007`; the relayed requirement (no source ID).
- **Other files:** `glossary.md` ("Dispatch", "Intake"), `knowledge-index.md`, `dependencies.md`, `knowledge-change-log.md`, `impact-assessments.md` (`IA-004`).
- **applied:** none.
- **excluded:** none.
- **comparative:** `KR-ABC-001@R3`, `KR-ABC-002@R2`, `KR-ABC-004@R2`, `KR-ABC-005@R2`, `KR-ABC-007@R2`, `KR-ABC-008@R2`, `KR-ABC-010@R1`, `KR-ABC-011@R1`.
- **contextual:** `KR-ABC-003@R3`, `KR-ABC-006@R1`, `DEC-ABC-001@R2`; `KR-ABC-002@R1` and `KR-ABC-004@R1` (superseded; appear only as old evidence citations in `DEP-ABC-001` and `DEP-ABC-005`).
- **Dependencies:** `DEP-ABC-001`, `DEP-ABC-002@R2`, `DEP-ABC-004`, `DEP-ABC-005`, `DEP-ABC-007@R2`, `DEP-ABC-009@R1`.
- **Working state:** `VR-010`, `VR-011`, `OQ-013` to `OQ-018`, `conflicts.md`, `current-analysis.md` (section for `WI-REQ-002`).

## I. Recommendation and next actions

- **Workflow outcome:** `AWAITING_CONFLICT_VALIDATION`. The reason is the pending validation request `VR-011`; no conflict is identified.
- **Review history:** cycle 1 (`initial`), rework count 1.
  - Review 1, version 1: `REWORK_REQUIRED`. Findings F-01 to F-05 (`MEDIUM`), F-06 and F-07 (`LOW`).
  - Review 2, version 2: `AWAITING_HUMAN_VALIDATION`. F-01 to F-07 resolved. New: N-01 and N-02 (`LOW`). Coverage `PASS` in all four areas. After this review, only the N-01 and N-02 wording corrections and this outcome record were made (not material; the version stays 2 and was not re-reviewed).
- **Required decision:** `VR-011`.
- **Follow-up:** answer `OQ-013`, then `OQ-016`, `OQ-015`, `OQ-014`, `OQ-017`, `OQ-018`.

## Change list (version 1 to 2)

Finding IDs F-01 to F-07 are the reviewer's. F1 to F3 are assumptions.

- **F-01:** boundary now ends at the hand-off (B). No item is `applied`; `KR-ABC-011@R1`, `001@R3` and `002@R2` moved to `comparative` (C, H). `007@R2` treated the same as `001` and `002`. Date condition stated. "Reassess" sentence fixed. A findings 2 and 3 and the `VR-011` affected use updated.
- **F-02:** "only" removed; the recorded waiver is quoted separately from the inferred risk (G, R2).
- **F-03:** G now has validator, parts (a) to (e), effects of all four decisions on behaviour, restatement, tests, assumptions and P1/P5, follow-up, and F1 caveat. B states restatement is not covered by approval as written, and test 3 depends on F2. Dependent conclusion reworded to the intake agent.
- **F-04:** classifications added or separated throughout; coverage rule stated at the top.
- **F-05:** (a) privacy, consent and caller ID added to `OQ-015`; (b) `WI-REQ-002` section added to `current-analysis.md`; (c) glossary and `DEP-ABC-004` cited; (d) `SRC-ABC-002` added, plus lineage sources; (e) `KR-ABC-002@R1` listed as `contextual`; (f) `DEP-ABC-009@R1`.
- **F-06:** glossary "Intake" wording added (A finding 4, E, `OQ-015`).
- **F-07:** `DEP-ABC-005` listed; `KR-ABC-004@R1` added to H.
