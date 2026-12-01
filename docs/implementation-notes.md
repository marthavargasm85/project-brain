# Claude Code Implementation Notes

## Why this decomposition

This MVP intentionally uses a small number of Claude Code primitives:

- `CLAUDE.md` is the project-level operating contract and main-session Orchestrator.
- Subagents are used for bounded work that benefits from independent context and read-only review.
- Skills package repeatable procedures and are invoked by slash command or by the main session.
- Markdown under `core/` remains the portable, platform-independent specification.
- Project knowledge and Working State remain separate from instructions.

## Why Knowledge Steward is not a subagent

Knowledge governance includes human authorization and controlled file changes. In the MVP it is safer as an explicit skill/procedure invoked by the main session. This avoids implying that an autonomous agent can approve durable project knowledge.

## Story drafting (since 1.3.0)

Story design is downstream of a ready, reviewed analysis, so it is a single on-request skill (`story-drafting`) rather than an agent or a workflow stage. It adds no new statuses or review cycles: one optional reviewer pass, then the BA approves.

## Context Curator definition (since 1.3.0)

The agent file `.claude/agents/context-curator.md` is the single definition. The contract only states the purpose, because the two near-identical copies were drifting and the contract was never read at runtime.

## Tool permissions

The two subagents are configured with read-only tools (`Read`, `Grep`, `Glob`) to reduce accidental mutation. The main session performs approved working-state or knowledge edits after explicit user authorization.

## How to test
Run `tests/acceptance-tests.md` and record outcomes in `demo/test-results-template.md`.

## Headless acceptance runner (adapter)

`adapters/claude/run-acceptance.sh <output-dir> [AT-xx ...]` runs the acceptance tests as real `claude -p`
sessions against a disposable copy of the workspace (baseline knowledge is never mutated):

- AT-01..AT-07 and AT-10 run in one continued session (`--resume`), in order.
- AT-08 runs in a fresh session to prove resumption from files only.
- AT-09, AT-11 and AT-12 each run in a fresh session (seeded draft, re-review loop, rework-limit escalation).
- AT-16 (new review cycle after an approved change) runs in a fresh session after S1 and before AT-08; AT-17 (no rework-limit bypass) runs in a fresh session.
- AT-14a/b run in their own fresh session (proposal, then rejection).
- AT-18 (pending impact review vs. readiness) and AT-19 (cross-customer comparative vs. contextual knowledge) run last, each in a fresh session that starts from `tests/fixtures/seeds/governance-1.2.1`. A test is seeded when `acceptance-prompts/<id>.seed` names a state directory; the seeded state is snapshotted as `<id>-SEED`. Run them alone with `run-acceptance.sh <out> AT-18 AT-19`.
- AT-13 (impact analysis) and AT-15 (vocabulary and terminology) are assertions in `check-results.js`.

`check-results.js` writes `check-results.md` with automated assertions: knowledge files byte-identical before approval, R1→R2 shape, `decisions.md` untouched, IA/VR records present, reviewer invocation counts and outcome sequence, no Jira tool calls, canonical vocabulary in specs and in runtime output, and no real names or local paths. `redact-evidence.js` strips local paths before evidence is saved.

Per test it writes `logs/<id>.jsonl` (raw stream), `logs/<id>.summary.md` (subagent/skill calls, subagent
outputs, final answer) and `snapshots/<id>/` (project-context and working-state after the step), so
"did not modify knowledge" is verified by diffing snapshots, not by trusting the model's prose.
Requires the `claude` CLI and Node.js. Final pass/fail combines the automated checks with human review of the summaries against `tests/acceptance-tests.md`.

## Governance registers added in 1.0.1-demo

- `project-context/knowledge-change-log.md`: append-only audit trail (AT-06 "records the change").
- `project-context/dependencies.md`: Dependency Records (canonical model §6).
- `working-state/conflicts.md`: unresolved Conflicts (canonical model §11; fixture step 10).
- `working-state/handovers/`: handover location; `current-analysis.md` points at the latest one (AT-08).
