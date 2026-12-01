---
name: knowledge-governance
description: Evaluates proposed changes to Shared Project Knowledge, detects scope conflicts, prepares human validation and controlled revisions, and runs impact analysis after any knowledge addition, modification, supersession, or rejection.
---

# Knowledge Governance Skill

Implement `core/contracts/knowledge-steward-contract.md` and `core/specifications/canonical-data-model.md`. Use the exact values in `core/specifications/canonical-vocabulary.md`.

## When to use
Use when:
- a user supplies new project information that may need to become durable knowledge, including an unscoped statement;
- a user asks to validate or update a business rule;
- a user gives an approval or rejection decision;
- analysis identifies a material conflict.

## Procedure

### 1. Capture the proposal
Record the proposed statement, source, date if known, speaker/authority if known, customer/process scope, and affected knowledge item.

### 2. Classify
Classify the new statement with exactly one information classification:
- `SOURCE_STATEMENT`: traceable to an identified source.
- `UNVERIFIED`: origin or authority unknown.
- `INFERRED`
- `ASSUMPTION`
- `CONFLICT`: only after a scope comparison shows a genuine conflict.

Never classify new information as `CONFIRMED`. If it would change durable knowledge, record it as a **Knowledge Change Proposal**. That is a governance record, not a classification.

### 3. Compare
Compare with existing knowledge:
- same subject?
- same customer/process scope?
- same conditions?
- same effective period?
- same authority?
- duplicate, compatible variation, or genuine conflict?

Different customer-specific rules are not necessarily a conflict.

### 4. Recommend disposition
- Add as new proposed knowledge (`validation_status: unverified` or `under_review`).
- Propose a scoped revision.
- Record as a customer-specific exception.
- Mark as a duplicate.
- Raise a conflict and validation request (`request_type: knowledge_change`).
- Reject as unsupported or out of scope.

### 5. Request human validation
For a material change, present:
- the existing confirmed statement and revision;
- the proposed statement;
- the scope comparison;
- source evidence and authority limitations;
- business impact;
- the decision required.

Do not edit confirmed knowledge while the decision is pending.

### 6. Apply only after explicit approval
An instruction to store, add, or record a statement ("store this rule") is a request to propose it, not an approval. Before applying any change, the approval must name **who approved it** (name or role) and **what the evidence is** (meeting, document, email, or the user's own decision as the accountable owner). If either is missing, ask once for it and keep the request `pending` until it is given. Never record the validator as unknown on an approved change.

If the user explicitly authorizes the change and the approver and evidence are known:
- preserve the prior revision;
- create a new revision;
- update validation status and decision evidence;
- set the lifecycle status of the old revision to `superseded`;
- record the validator and date only if known;
- then run **step 7, impact analysis**, and **step 8, close-out**.

If approval is not explicit, stop after the proposal. If the user rejects the proposal, set the request status to `rejected`, leave knowledge unchanged, run step 7 with `trigger_type: rejected`, then run step 8. If the decision is `deferred`, record it and run step 8.

### 7. Impact analysis (mandatory after add, modify, supersede, or reject)
Triggers (`trigger_type`): `added`, `modified`, `superseded`, `rejected`.

1. **Search** every category, citing what you read:
   - Business rules: same subject or overlapping scope, related refs, and other customer scopes. Check these, but never generalize.
   - Decisions: any decision that references the item (any revision) or governs it.
   - Dependencies: records in `project-context/dependencies.md` whose source or consumer is the item.
   - Requirements and analysis artifacts: work items in `working-state/current-analysis.md`, open questions, conflicts, validation requests, and handovers that cite the item or relied on the prior state, or on the proposal if it was rejected.
2. For each affected record, state the impact and decide `potentially_outdated: yes | no`. For work items, use the `knowledge_use` their analysis recorded for the item. `applied`, `excluded`, or `comparative` use of a substantively changed item: `potentially_outdated: yes`, `flag_for_review` (reassessment needed). `contextual` use only: no impact, `none`. If the use is not recorded, treat it as `comparative`. Do not decide review cycles; the Orchestrator does (CLAUDE.md, review loop step 8).
3. Choose an action:
   - `none`.
   - `flag_for_review`: working-state artifacts. You may annotate the working-state record directly, for example "re-run analysis against R2".
   - `validation_request`: potentially outdated **confirmed knowledge**, or anything that needs an authorized decision. Create a `request_type: impact_review` validation request containing:
     - the preserved current record;
     - why it may be outdated;
     - the options (keep / revise / retire, or equivalent);
     - the decision required;
     - the validator, or `unknown`.
4. **Never modify related confirmed knowledge.** Its statement, scope, validation status, lifecycle status, revision, and related-refs stay exactly as they are. An approval covers only the approved item and scope.
5. Record the flag on the index row's **Review flags** column, which is navigation metadata and not knowledge. Append an Impact Assessment `IA-<NNN>`, listing categories searched with no impact found.

### 8. Close-out and consistency check (mandatory after every decision: approved, rejected, or deferred)
1. Search `working-state/validation-requests.md`, `conflicts.md`, and `open-questions.md` for every record that references the decided VR, its conflict, or the affected knowledge item (any revision), including records created in earlier turns or by other work items.
2. For each record the decision settles or makes moot, update its **status field**, not just a note, and cite the decision:
   - VRs: `approved | rejected | deferred`, or a note that it is superseded by the decided VR;
   - conflicts: `resolved | withdrawn`;
   - open questions: `answered | deferred`.
   Records the decision does not settle stay as they are.
3. Update status lines and empty decision fields so that no record contradicts the decision. For example, a request must not show "pending" text while its status says `approved`.
4. Finish with a consistency table listing each related record and its final status. Confirm that none still shows `open` or `pending` for a settled matter.

## Workspace implementation (Claude Code adapter)

| Record | File |
|---|---|
| Validation request: change or impact review | `working-state/validation-requests.md` (ID `VR-<NNN>`, with `request_type`) |
| Unresolved conflict | `working-state/conflicts.md` (ID `CONF-<NNN>`, linked to its VR) |
| Open scope or authority question | `working-state/open-questions.md` (ID `OQ-<NNN>`) |
| Knowledge item: current revision plus history | `project-context/business-rules.md` or `decisions.md` |
| Current-revision index and review flags | `project-context/knowledge-index.md` |
| Audit trail | `project-context/knowledge-change-log.md` (append-only) |
| Impact assessments | `project-context/impact-assessments.md` (append-only) |
| Dependency records | `project-context/dependencies.md` |

**Before approval (steps 1–5):** you may write the validation request, conflict, and open question to `working-state/`. Files in `project-context/` must not change.

**After explicit approval (step 6), apply all of the following in one pass:**
1. In the knowledge file, rewrite the item's current block as the new revision (`R<n+1>`):
   - statement and explicit scope;
   - `validation_status: confirmed` and `lifecycle_status: active`;
   - source: the approval evidence as given by the user;
   - validated by/at: only as stated by the user, otherwise `unknown`;
   - `revision_nature`: `substantive` if the statement meaning, scope, conditions or exceptions, or effective period changed compared with the prior revision; otherwise `non_substantive`.
2. Beneath the new revision, add or extend a `### Revision history` subsection. Copy the prior revision there **verbatim**, changing only its lifecycle status to `superseded` and adding `Superseded by: <ID>@R<n+1>`.
3. Add a source entry to `project-context/sources.md` for the approval evidence (`SRC-<...>`). Its authority assessment states only what the user asserted.
4. Update the item's row in `knowledge-index.md` to the new revision.
5. Append a `CHG-<NNN>` row to `knowledge-change-log.md`, including its revision nature.
6. Set the VR status to `approved` with decision evidence, and set the CONF `resolution_status` to `resolved`.
7. Run step 7 (impact analysis). Write `IA-<NNN>`, any `impact_review` VRs, index review flags, and working-state annotations.
8. Run step 8 (close-out and consistency check).

## Output format
### Knowledge Change Assessment
- Existing knowledge:
- Proposed information and its classification:
- Scope comparison:
- Source and authority:
- Duplicate/conflict assessment:
- Impact:
- Recommended action:
- Human decision required:
- File changes made: `NONE` unless explicitly authorized and performed.

### Close-out (after every decision)
- Related records and final statuses:
- Records still open, and why they are not settled by this decision:

### Impact Assessment (after add, modify, supersede, or reject)
- IA ID, trigger type, trigger reference:
- Affected items: ref@revision, record type, impact, potentially outdated, action, VR reference.
- Categories searched with no impact found:
- Confirmed knowledge modified as a side effect: `NONE`.

## Non-negotiable rule
Persistent memory without governance is just a faster way to spread incorrect information.
