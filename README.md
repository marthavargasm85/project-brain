# Project Brain Framework — Claude Code MVP

**Version:** 1.3.0-demo (see `CHANGELOG.md`)  
**Role configuration:** Business Analyst  
**First workflow:** Guided Requirement Analysis  
**Implementation host:** Claude Code  
**Architecture:** Platform-independent core, Claude Code adapter

Project Brain helps a Business Analyst preserve trustworthy project context, analyze requirements consistently, and resume work across sessions without treating chat history as the source of truth.

> Persistent memory without governance is just a faster way to spread incorrect information.

## What this package implements

- A platform-independent framework specification, canonical data model, and **canonical vocabulary** (`core/specifications/canonical-vocabulary.md`, the single definition of every enum).
- A guided Requirement Analysis workflow covering **business rules, dependencies, gaps, and scope**. It includes a mandatory re-review loop (at most two rework cycles per review cycle, then human escalation; a new review cycle only after an approved, substantive knowledge change that materially affects the analysis) and separate reviewer and workflow outcomes.
- Main-session orchestration through `CLAUDE.md`.
- Two Claude Code subagents: Context Curator and Risk & Quality Reviewer.
- Three Claude Code skills: Feature Analysis, Knowledge Governance, and Story Drafting (on request only).
- A Knowledge Steward capability implemented as governance procedures, not as an autonomous agent. It includes impact analysis on every knowledge addition, modification, supersession, or rejection. That analysis flags affected records and raises `impact_review` requests, and never edits related confirmed knowledge.
- Story drafting on request: user stories with acceptance criteria traced to knowledge revisions, drafted from a ready, reviewed analysis and left for the BA to approve. Not a required workflow output.
- Project knowledge, working-state templates, conflict fixtures, acceptance tests, and a live-demo script.

## Deliberate MVP boundaries

This is a runnable demonstration, not a production integration platform.

Out of scope:
- Jira/Rally/Aha! connectors and external artifact synchronization.
- Live write-back to external systems.
- Multiple external platforms per project.
- Scheduled background jobs or autonomous memory updates.
- Autonomous approval of business rules or decisions.
- Automatic creation of user stories as a required workflow output.

External integration architecture and story synchronization are explicitly parked. The framework core remains platform-independent so these can be added later behind a connector contract.

## Quick start

1. Open this folder as the project workspace in Claude Code.
2. Read `CLAUDE.md` (Claude Code loads it as project instructions).
3. Run `/feature-analysis` with a requirement or ask Claude to start a Guided Requirement Analysis.
4. The Orchestrator will use the Context Curator subagent to assemble scoped context, perform analysis using the Feature Analysis skill, and use the Risk & Quality Reviewer subagent to challenge the result.
5. If new information may change durable knowledge, invoke `/knowledge-governance`. Do not silently edit confirmed knowledge.

Example:
```text
Start a Guided Requirement Analysis for this request:
"Allow provider dispatch to proceed when the driver's phone number is unavailable."
Use the project's customer scope. Do not assume this applies to every customer.
```

## Claude Code implementation layout

- `CLAUDE.md` — project-level instructions and Orchestrator behavior.
- `.claude/agents/` — specialist subagents.
- `.claude/skills/` — reusable skills invoked by slash command or by the Orchestrator.
- `core/` — platform-independent specifications and contracts.
- `project-context/` — durable project knowledge.
- `working-state/` — current execution state and handovers.
- `tests/` — fixtures and acceptance tests (AT-01..AT-19), including seeded start states in `tests/fixtures/seeds/`.
- `adapters/claude/run-acceptance.sh` — headless acceptance runner with automated checks (`check-results.js`).
- `demo/` — rehearsal script and expected outputs.

## Important operating rule

The assistant may propose changes to persistent knowledge, but it must not promote unverified information into confirmed knowledge. A human-authorized validation decision is required for material changes, especially conflicts involving customer behavior.

## Versioning

The specification is authoritative over implementation convenience. If implementation behavior conflicts with a core contract, follow the core contract and report the implementation gap. Update the specification deliberately; do not silently reinterpret it.
