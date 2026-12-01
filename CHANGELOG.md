# Changelog — Project Brain Framework, Claude Code MVP

## 1.3.0-demo — 2026-11-25

Two simplifications requested by the owner, with no new agents and no new statuses.

### Context Curator: one definition instead of two
- `.claude/agents/context-curator.md` is now the single, complete definition. The contract had two copies of the same rules and was never opened in any test session.
- The four rules only the contract had were moved into the agent file:
  - no indiscriminate loading;
  - transcript statements are not approved policy;
  - unknown scope means applicability cannot be determined;
  - retrieval limitations are reported.

  The agent also gains "do not hide contradictions".
- `core/contracts/context-curator-contract.md` now holds only the purpose and a pointer.

### Story Designer: implemented as one on-request skill
- New skill, `.claude/skills/story-drafting/SKILL.md` (about 50 lines). It runs only when the BA asks.
- **Readiness gate:** the latest reviewed outcome must be `READY_FOR_BA_REVIEW` or `READY_WITH_LIMITATIONS`. Otherwise the skill reports the blockers. A draft can still be made on the BA's explicit request, with a `NOT READY` banner listing every blocker.
- **Output:** one Markdown draft per work item, `working-state/<work item>-stories.md`. Every acceptance criterion cites a knowledge revision, an analysis finding, or a labelled assumption. Open questions and assumptions stay visible on the affected stories.
- **Review:** one optional reviewer pass, with no rework cycles. The BA approves.
- **Deliberately left out:** sizing, splitting frameworks, story statuses, story standards, and Jira sync.
- **Files changed:**
  - story-designer-contract (rewritten as implemented);
  - `CLAUDE.md` routing;
  - framework-specification §3 and §5;
  - README;
  - implementation notes;
  - manifest.

### Tests
- No automated test added or run. Story drafting is meant to be evaluated by hand with the BA's own dataset.

## 1.2.1-demo — 2026-11-25

Clarifies two governance rules after review of the 1.2.0 results. Specifications were changed first, then contracts, then the Claude Code adapter, then tests. No new agents, no connectors, and no change to the BA scope or the review-cycle conditions agreed in 1.2.0. The 1.2.0 results and evidence are kept unchanged as historical release evidence.

### 1. Pending impact reviews
- **Potential vs. confirmed substantive impact** (vocabulary §8; data model §7, "Pending matters and readiness"):
  - an impact flag, `potentially_outdated: yes`, or a `pending` `impact_review` is potential impact;
  - only an approved `substantive` revision can be confirmed substantive impact.
- A pending impact review never opens a review cycle or resets the rework allowance. It is recorded in report section G (renamed "Conflicts, risks, and unresolved dependencies") as an unresolved dependency or limitation, with:
  - its reference;
  - the affected item and that item's knowledge use;
  - its effect under each possible decision;
  - whether correctness depends on it.
- **Readiness** (workflow §6 mapping, Orchestrator rule 15):
  - No `READY_*` outcome while a pending validation request or open conflict materially affects correctness, that is, while at least one possible decision would change an applied rule, scope boundary, or conclusion, or remove the only basis for a statement.
  - A pending matter is non-blocking only with an explicit independent-basis rationale that the Reviewer has verified. When in doubt, it is blocking.
  - A matter is never left out of the report so that a `READY_*` outcome can be given.
- **Reviewer:** new checks. A missing pending matter or an unsupported non-blocking rationale is `HIGH`. When correctness depends on a correctly recorded pending matter, the outcome is `AWAITING_HUMAN_VALIDATION`.

### 2. Cross-customer comparative knowledge
- New enum `knowledge_use`: `applied | excluded | comparative | contextual`. It is recorded for every knowledge item an analysis references (report section H and Working State).
- Another customer's knowledge is **never authoritative**. It is never `applied`, never `CONFIRMED` for the analysed customer, and never fills that customer's gap. The Reviewer treats a violation as `CRITICAL`. The Context Curator lists such knowledge separately.
- **`contextual` use:** a change triggers no reassessment and no review cycle.
- **`comparative` or `excluded` use:** an approved `substantive` change requires reassessment.
- **Condition 3 for a new review cycle** now reads: material effect on the **reasoning, assumptions, or evidence**, even if the final conclusion is unchanged. A reset for `contextual` knowledge or for potential impact alone is unjustified (`CRITICAL`).
- **Knowledge Steward impact analysis:** work-item impact follows the recorded `knowledge_use`. If none is recorded, the item is treated as `comparative`. The Steward flags; the Orchestrator decides review cycles.

### Files changed
- **Specs:** canonical-vocabulary, canonical-data-model, the workflow contract, and framework-specification (acceptance criteria 12–13).
- **Contracts:** Orchestrator (rules 14–15), Reviewer, Knowledge Steward, Context Curator, and Feature Analyst.
- **Adapter:** CLAUDE.md (review loop steps 9–10, guardrail, output discipline), both agents, both skills, and the `working-state/current-analysis.md` template.

### Consistency with the 1.2.0 results
Both 1.2.0 owner notes are now settled by the specification, and the observed 1.2.0 behaviour conforms:
- **Note 1** (AT-16, VR-003 pending): the run recorded VR-003 as a limitation, cited an independent basis for each affected statement, and the reviewer verified it. Under 1.2.1 this is a valid `READY_WITH_LIMITATIONS`.
- **Note 2** (AT-08, CHG-001 opening cycle 2 for the Customer A item WI-REQ-002): the Customer B rule was used as `excluded` and `comparative` evidence (the contrast section, D5, OQ-014). That evidence changed while the conclusion did not, which is exactly the case the clarified condition 3 counts as material. The cycle was justified.

The other existing tests are unaffected in what they assert. The new adapter instructions (`knowledge_use`, the section G requirements, and the reviewer checks) change the expected report content of the analysis tests (AT-01, AT-02, AT-08, AT-11, AT-16), but not their assertions.

### Tests
- **AT-18:** a pending impact review is recorded and does not reset the cycle, and an analysis whose correctness depends on it gets no `READY_*` outcome.
- **AT-19:** a Customer B change opens a new cycle for a Customer A item that uses it as `comparative` evidence, with the conclusion unchanged, and not for one that uses it as `contextual`. Customer B knowledge is never applied to Customer A.
- Both start from a new synthetic seed, `tests/fixtures/seeds/governance-1.2.1`, through a new per-test `.seed` mechanism in the runner. They can run alone without repeating the suite.
- `check-results.js` adds 16 assertions for AT-18 and AT-19 (including that OQ-030 stays open). Against the untouched seed, they fail where work is expected and pass where nothing should happen, so they discriminate.
- AT-16's expected text no longer hard-codes `VR-001`.
- **Result (targeted run, approved by the owner):** AT-18 and AT-19 pass, with 19 of 19 checks (`demo/test-results-2026-11-25-v1.2.1.md`, evidence in `demo/evidence/run-2026-11-25-v1.2.1/`). As first run it was 18 of 19. One check ("no new review cycle") gave a false negative on correct behaviour, because the work-item record explained when a *future* cycle would open. That check now matches only recorded cycles, and the saved outputs were re-scored without re-running. The full suite was not re-run, and the 1.2.0 evidence is unchanged. Usage: about USD 4.80 in API-equivalent estimates.
- **AT-19 validity defect:** the AT-19 session read the seed README, which states the expected outcomes. The seed's `current-analysis.md` pointed to it, and the runner copies `tests/` into the workspace. The AT-19 pass is therefore **not valid evidence**. AT-18 is unaffected. A harness fix and an AT-19 re-run are pending the owner's decision.

## 1.2.0-demo — 2026-11-24

Settles open issues 1 and 2 from the 1.1.0 test run. Specifications were changed first, then contracts, then the adapter, then tests.

### Issue 1: review cycles (rework allowance after a knowledge change)
Decision: Option 1, reset on knowledge change, with the refinement below.
- **Review cycles (data model §7).** Each cycle is an initial review plus at most two rework cycles. The two-rework limit applies within each cycle.
- **When a new cycle may open.** Only when all of the following hold:
  1. the knowledge change was approved by an explicit, authorized decision and recorded;
  2. the revision is `revision_nature: substantive`;
  3. it materially affects this work item's analysis;
  4. the same change-log entry has not already opened a cycle for this work item.
- **What never opens a cycle:** an impact flag alone, a `non_substantive` revision, a pending or rejected proposal, reviewer findings, or anyone's request. When in doubt, no new cycle is opened.
- **What each cycle records,** independently: `cycle_trigger`, the triggering revision, the change-log entry, approval provenance, reset reason, and rework count. Earlier cycles are preserved unchanged.
- **Anti-bypass safeguards:**
  - one cycle per change-log entry per work item;
  - substantive vs. non-substantive is classified by the Knowledge Steward from objective field comparisons (statement meaning, scope, conditions or exceptions, effective period) and recorded in the change log;
  - the Reviewer verifies every reset, and an unjustified reset is a `CRITICAL` finding.
- **New vocabulary:** `revision_nature` and `cycle_trigger`.
- **Files changed:** canonical-vocabulary, canonical-data-model, the workflow contract, the Orchestrator and Reviewer contracts, CLAUDE.md, and the reviewer agent.

### Issue 2: governance close-out after decisions
- The Knowledge Steward contract and the knowledge-governance skill (step 8) now require a close-out after every decision, whether approved, rejected, or deferred:
  - update the status fields, not just notes, of every related validation request, conflict, and open question;
  - finish with a consistency table.
- New data-model integrity rule: no record may show `open` or `pending` for a settled matter.
- The change log gains a `Revision nature` column.

### Tests
- New tests:
  - AT-16: a new review cycle is opened, with provenance, after the approved R2 change.
  - AT-17: no new cycle for an impact flag, a `non_substantive` revision, or reuse of `CHG-001`.
- AT-06 and AT-14 gain close-out assertions.
- Run against the 1.1.0 evidence, the new checks correctly flag the stale CONF-002 and the missing revision nature.
- **Result:** all 17 acceptance tests pass, with 64 of 64 automated checks (`demo/test-results-2026-11-25-v1.2.md`, evidence in `demo/evidence/run-2026-11-25-v1.2/`).
  - The run was split in three because the plan usage limit was reached.
  - The tests after AT-10 started from the post-AT-10 state via the new `SEED_STATE` runner option.
- The AT-16 provenance check now reads the approving VR from the CHG-001 entry instead of assuming `VR-001`.

## 1.1.0-demo — 2026-11-24

Implements the five refinements approved after the 1.0.1-demo review. Specifications were changed first, then component contracts, then the Claude Code adapter, then tests. No new agents. No connectors. BA scope and the Guided Requirement Analysis workflow are unchanged.

### 1. Reviewer outcomes vs. workflow outcomes (two separate canonical enums)
- `core/specifications/canonical-vocabulary.md` §6 and §7 define both enums.
  - Reviewer outcomes describe the quality of one report version and are set only by the Reviewer.
  - Workflow outcomes describe the readiness of the work item and are set only by the Orchestrator.
  - Neither is a business approval.
- `core/workflows/requirement-analysis-workflow.md` §6 defines the reviewer → workflow mapping table, applied first match wins.
- The reviewer contract and agent:
  - set outcome criteria by severity;
  - set precedence (`REVIEW_BLOCKED` > `REWORK_REQUIRED` > `AWAITING_HUMAN_VALIDATION` > `QUALITY_PASSED`);
  - forbid the reviewer from stating a workflow outcome.

### 2. Mandatory review after rework
- The workflow (Stage 5 "review loop") and Orchestrator contract (rules 9–11) now state:
  - every materially revised report version is re-reviewed;
  - at most two rework cycles are allowed (reviews 1–3);
  - if the third review is still `REWORK_REQUIRED`, the outcome is `INCOMPLETE_ANALYSIS` and the report goes to human review;
  - the Orchestrator's own corrections never clear findings.
- "Material revision" is defined in the canonical data model §7. Corrections for `LOW` findings only are non-material and need no re-review.
- The re-review procedure:
  - verifies each prior finding against the revised text;
  - reviews all revised content;
  - raises new findings on unchanged content only if they are `CRITICAL` or `HIGH`, so later reviews cannot loop endlessly on minor points.
- After escalation, the BA can request a further revision (which is then reviewed), accept the report with recorded limitations, or stop.
- New data model fields: `report_version`, `reviewer_outcome`, `review_history`, `rework_cycle_count`, `workflow_outcome`, plus a Review Report record (§12).

### 3. Canonical vocabulary
- New single authoritative definition, `core/specifications/canonical-vocabulary.md`, covering:
  - information classifications;
  - knowledge validation status;
  - knowledge lifecycle status;
  - dependency validation status;
  - reviewer outcomes;
  - workflow outcomes;
  - supporting enums: severity, validation request status and type, conflict resolution status, open-question status, and impact-assessment fields.
- Normalized:
  - `INFERENCE` → `INFERRED`.
  - `PROPOSED_KNOWLEDGE_CHANGE` is no longer a classification. It is a Knowledge Change Proposal, a governance record.
  - Dependency statuses use lowercase record values everywhere (`proposed | confirmed | rejected`).
  - Case convention: `UPPER_SNAKE_CASE` for report labels and outcomes, `lower_snake_case` for record fields.
- All contracts, CLAUDE.md, both agents, and both skills now reference the vocabulary and use its exact values.
- **Interpretation choice for confirmation:** conflict `resolution_status` previously had no defined values. It now uses `open | resolved | withdrawn`. Validation requests gain `request_type: knowledge_change | impact_review`.

### 4. Knowledge impact analysis
- The Knowledge Steward contract runs impact analysis whenever knowledge is `added`, `modified`, `superseded`, or `rejected`.
  - It covers business rules, decisions, dependencies, and requirements and analysis artifacts.
  - It records categories with no impact, so an absence of impact is explicit.
  - Each affected record gets a `potentially_outdated` flag and an action: `none`, `flag_for_review`, or `validation_request`.
  - It **never modifies related confirmed knowledge**, and an approval covers only the item and scope approved.
- New Impact Assessment record (data model §13), with an append-only register at `project-context/impact-assessments.md`.
- **Interpretation choice for confirmation:** flags live *outside* the affected record. They are kept in the Impact Assessment, in an `impact_review` validation request, and in a new navigation-only **Review flags** column in `knowledge-index.md`. The affected record's validation status stays `confirmed` and is not set to `under_review`, because changing it would modify confirmed knowledge. The Context Curator reports flagged items as potentially outdated.
- For DEC-DEMO-001 in AT-06, the decision is preserved byte-for-byte and an impact-review request is created. This is captured in the fixture and in AT-13.

### 5. Public demo terminology
- Removed the real company name from `project-context/project-overview.md`, which now states that Customer A and Customer B are fictional.
- The test runner now redacts local absolute paths from evidence. The 1.0.1 evidence was redacted the same way (see its `REDACTION-NOTE.md`).
- AT-15 statically scans the project, including evidence, for real company names, personal names, and local user paths.

### Tests
- Updated: AT-01 (review loop and outcome derivation), AT-06 (impact analysis), AT-09 (canonical reviewer outcome).
- New tests:
  - AT-11: mandatory re-review.
  - AT-12: rework-limit escalation.
  - AT-13: impact analysis on supersession.
  - AT-14: impact analysis on rejection.
  - AT-15: canonical vocabulary and synthetic terminology, both static and runtime.
- New `adapters/claude/check-results.js` provides automated file-level and log-level assertions.

### Test run
- All 15 acceptance tests pass. The automated checks pass 49 of 49.
- Evidence is in `demo/evidence/run-2026-11-24-v1.1/`. The results file is `demo/test-results-2026-11-24-v1.1.md`.
- The runner now loads project settings only (`--setting-sources project`), so shell commands that write files are denied regardless of the tester's user settings. This change was made after the full run and verified with an AT-04 smoke run.

### Revision history preserved
- Every changed `core/` file carries a revision-history table.
- Knowledge data follows the R1 → R2 revision convention.
- 1.0.1 run evidence is kept under `demo/evidence/run-2026-11-24/`.

## 1.0.1-demo — 2026-11-24
Filled adapter and data gaps. `core/` was unchanged in this release.
- Added a change log, dependency and conflict registers, and a handover location.
- Defined the revision procedure and added the canonical knowledge fields.
- Added the headless acceptance runner and skill-routing traceability.
- All 10 acceptance tests passed (`demo/test-results-2026-11-24.md`).

## 1.0.0-demo
Initial package.
