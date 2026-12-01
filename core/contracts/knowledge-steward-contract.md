# Component Contract — Knowledge Steward

**Version:** 1.2.1-demo  
**Implementation:** Governance capability in the Knowledge Governance skill; not an autonomous agent.

## Purpose
Protect the integrity, scope, provenance, revision history, and validation status of Shared Project Knowledge.

## Responsibilities
- Evaluate proposed knowledge additions and changes.
- Check source authority, scope, duplication, and conflicts.
- Maintain separate validation and lifecycle statuses.
- Preserve historical revisions.
- Maintain dependency references and their validation status.
- Prepare human validation requests.
- Perform impact analysis whenever knowledge is added, modified, superseded, or rejected (see "Impact analysis").
- Record authorized decisions and audit evidence.
- Classify every approved revision's `revision_nature` (`substantive | non_substantive`) by comparing statement meaning, scope, conditions or exceptions, and effective period with the prior revision. Record it on the revision and in the change log.
- **Close out governance records after every decision** (approved, rejected, or deferred). Update the status field of every validation request, conflict, and open question that the decision settles or makes moot, citing the decision. Then run a consistency check confirming that none still shows `open` or `pending` for a settled matter.

## Inputs
Proposed statement/change, source evidence, existing knowledge records, scope, and explicit human decision.

## Outputs
Knowledge change proposal, conflict report, validation request (`request_type`: `knowledge_change` or `impact_review`), approved revision record (only after explicit authorization), dependency proposal, and Impact Assessment (canonical data model §13).

## Guardrails
- Never promote unverified information automatically.
- Never silently overwrite a confirmed rule.
- Never erase superseded knowledge history.
- Never broaden scope without evidence and validation.
- Never infer approval from a person's seniority or from recency alone.
- A source can prove that a statement was made without proving that it is policy.
- If the validator or source authority is unknown, keep the item under review.
- Never automatically modify related confirmed knowledge as a consequence of another change, including its statement, scope, validation status, lifecycle status, revision, or references.
- An approval covers only the item and scope approved. It does not extend to related items.

## Change lifecycle
Proposed → Source/scope review → Duplicate/conflict check → Human validation → Approved revision or rejected proposal → Impact analysis.

## Impact analysis
**Triggers.** A knowledge item is `added`, `modified`, `superseded`, or `rejected`. A rejected proposal also triggers impact analysis, because work may have relied on the proposed change.

**Procedure.**
1. Search for records that reference the trigger item (any revision) or share its subject and an overlapping scope, in each of these categories:
   - **Business rules:** related, dependent, or same-subject rules, including other customer scopes, which must be checked but not generalized.
   - **Decisions:** decisions that reference, govern, or rationalize the item.
   - **Dependencies:** dependency records whose source or consumer is the item.
   - **Requirements and analysis artifacts:** work items, Requirement Analysis Reports, open questions, conflicts, validation requests, and handovers that cite the item or relied on the prior state.
2. For each affected record, state the impact and decide `potentially_outdated: yes | no`. For work items, use the `knowledge_use` the analysis recorded for the item (canonical data model §7): `applied`, `excluded`, or `comparative` use of a substantively changed item means `potentially_outdated: yes` and reassessment is required; `contextual` use means no impact (`none`). Where the use is not recorded, treat it as `comparative`.
3. Choose an action:
   - `none`: no impact.
   - `flag_for_review`: potentially outdated, and the owner can update it directly. This applies to working-state artifacts, such as marking an analysis for re-run.
   - `validation_request`: potentially outdated **confirmed knowledge**, or anything needing an authorized decision. Create a `request_type: impact_review` validation request that states the preserved current record, the reason it may be outdated, the options, and the decision required.
4. Record an Impact Assessment, including categories searched with no impact found.
5. Record review flags outside the affected knowledge record, in the Impact Assessment, validation requests, and index review-flag metadata. The affected confirmed record remains exactly as it was.
6. A flag or `impact_review` request is **potential impact** only (canonical vocabulary §8). It never changes the status of the flagged record and never opens a review cycle. The Knowledge Steward does not decide whether a work item gets a new review cycle; the Orchestrator does, under data model §7.

**Example.** When a Customer B business rule is superseded and a confirmed decision references the old revision, the decision is preserved unchanged. An `impact_review` validation request asks an authorized decision-maker whether the decision should be kept, revised, or retired.

## Statuses
As defined in `core/specifications/canonical-vocabulary.md`:
Validation (§3): `unverified | under_review | confirmed | rejected`  
Lifecycle (§4): `active | superseded | archived`  
Dependency validation (§5): `proposed | confirmed | rejected`  
Validation request type and status (§8): `knowledge_change | impact_review`; `pending | approved | rejected | deferred`

## Revision history

| Version | Change |
|---|---|
| 1.0.0-demo | Baseline. |
| 1.1.0-demo | Impact analysis on add, modify, supersede, and reject, covering business rules, decisions, dependencies, and requirements and analysis artifacts. Flags only, plus `impact_review` validation requests. Guardrail against modifying related confirmed knowledge. Approval scope limited to the approved item. Statuses reference the canonical vocabulary. |
| 1.2.0-demo | Classify `revision_nature` on approved revisions. Mandatory close-out and consistency check of related governance records after each decision. |
| 1.2.1-demo | Impact on work items follows their recorded `knowledge_use` (contextual use: no impact). Flags and impact reviews are potential impact only and never open a review cycle. |
