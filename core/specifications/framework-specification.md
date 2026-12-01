# Project Brain Framework — Framework Specification

**Version:** 1.3.0-demo  
**Status:** MVP baseline  
**Role scope:** Business Analyst  
**First workflow:** Guided Requirement Analysis  
**Execution adapter:** Claude Code  
**Core portability:** Platform-independent Markdown specifications and data contracts

## 1. Vision

Project Brain is a governed project-context framework that helps Business Analysts retrieve trustworthy project knowledge, perform repeatable analysis, and preserve execution continuity across chats and working sessions.

It is not simply a prompt library, chat archive, or collection of autonomous agents.

## 2. Problem statement

Project knowledge accumulates across conversations, documents, decisions, rules, analysis artifacts, and individual working practices. When a BA changes, a chat ends, or work moves to a new tool, relevant context can be lost, misapplied, or reconstructed incorrectly.

Project Brain separates:
- agent instructions: how work is performed;
- Shared Project Knowledge: what the project has validated and retained;
- Working State: where current work stands.

## 3. v1.0 scope

### In scope
- BA role-specific configuration.
- One guided Requirement Analysis workflow.
- Business rules, dependencies, gaps, and scope as mandatory analysis areas.
- Context retrieval and curation.
- Knowledge governance and conflict validation.
- Risk and quality review.
- Structured Working State and handover.
- Claude Code adapter using project instructions, subagents, and skills.

### Out of scope
- Multi-role framework.
- External platform connectors and synchronization.
- Jira/Rally/Aha! integration or write-back.
- Multiple external platforms per project.
- Scheduled refresh jobs.
- Autonomous approval of business decisions.
- Story generation as a required or automatic workflow step (stories are drafted only on request).

## 4. Architectural principles

1. **Platform-independent core:** business concepts, contracts, workflow, and data model must not depend on Claude Code-specific features.
2. **Execution adapter:** Claude Code files implement the core contracts; they do not redefine them.
3. **Governed persistence:** durable knowledge requires source, scope, status, revision, and validation.
4. **Separation of memory types:** instructions, durable knowledge, and working state are distinct.
5. **Explicit orchestration:** specialist responsibilities, inputs, outputs, and handoffs are defined.
6. **Human authority:** material business-rule conflicts and knowledge promotions require human validation.
7. **Traceability:** analysis findings link to source references and exact knowledge revisions where available.
8. **Minimum necessary context:** retrieve relevant context, not the entire knowledge base.
9. **Fail visibly:** missing, stale, ambiguous, or conflicting information must be surfaced.
10. **No false automation claims:** files do not update themselves; an explicit workflow must read, propose, validate, and write changes.
11. **Canonical vocabulary:** every enumerated value is defined once in `core/specifications/canonical-vocabulary.md` and used exactly.
12. **Reviewed before ready:** no report version receives a workflow outcome until the Risk & Quality Reviewer has reviewed that version.

## 5. Logical components

- **Orchestrator:** main workflow coordinator; implemented by the Claude Code main session and `CLAUDE.md`.
- **Context Curator:** retrieves and qualifies relevant context; implemented as a subagent.
- **Feature Analyst:** analyzes the business need and requirement; implemented as a skill.
- **Knowledge Steward:** governs durable knowledge and dependency records; implemented as procedures in the Knowledge Governance skill, not as an autonomous agent.
- **Story Designer:** drafts user stories from a ready, reviewed analysis on the BA's request; implemented as the Story Drafting skill.
- **Risk & Quality Reviewer:** independently challenges analysis; implemented as a subagent.

## 6. Knowledge layers

### Agent instructions
Define role, objective, scope, workflow, guardrails, output, and handoff behavior.

### Shared Project Knowledge
Contains relatively stable project facts, business rules, customer variations, decisions, terminology, and source references.

### Working State
Contains current objective, active analysis, open questions, assumptions, unresolved conflicts, next actions, and handover state.

Do not treat conversation history as canonical project memory.

## 7. Requirement Analysis workflow

The workflow is guided, not fully autonomous. The Orchestrator may ask for clarification, route specialist work, and stop for human validation.

Mandatory areas:
- business rules;
- dependencies;
- gaps;
- scope.

Review loop: the Risk & Quality Reviewer reviews every materially revised report version. At most two rework cycles are allowed. Quality issues that remain after the second cycle are escalated to human review and are not silently accepted. The Reviewer sets reviewer outcomes. The Orchestrator sets workflow outcomes from them, using the mapping in the workflow contract.

Workflow contract: `core/workflows/requirement-analysis-workflow.md`.

## 8. Knowledge governance

Knowledge changes follow:
Propose → classify → check source and scope → detect duplicates/conflicts → request validation → record decision → revise knowledge with history → **impact analysis**.

Impact analysis runs whenever a knowledge item is added, modified, superseded, or rejected. It identifies potentially affected business rules, decisions, dependencies, and requirements and analysis artifacts. It flags potentially outdated records and raises `impact_review` validation requests where a human decision is needed. It never modifies related confirmed knowledge. A flag or pending impact review is potential impact only. It is recorded in affected analyses as an unresolved dependency or limitation, and it never reopens an analysis's rework allowance. Another customer's knowledge is never authoritative for an analysis; it can inform it only as excluded, comparative, or contextual knowledge (canonical data model §7).

A proposal is not a confirmed fact. A stakeholder statement is not automatically authoritative. A conflict is not resolved by choosing whichever statement is newest.

## 9. Claude Code adapter

Claude Code implementation is located in:
- `CLAUDE.md`
- `.claude/agents/`
- `.claude/skills/`

The main session acts as Orchestrator. Skills package reusable procedures. Subagents provide bounded specialist execution.

## 10. MVP acceptance criteria

The framework must demonstrate:
1. A requirement analyzed with project context is materially more project-specific than the same requirement without context.
2. Customer A and Customer B rules are kept separate.
3. A conflicting new statement does not silently overwrite confirmed knowledge.
4. The framework requests human validation and records the unresolved conflict.
5. Scope, business rules, dependencies, and gaps are all addressed.
6. A structured handover allows a new chat to resume without relying on the prior chat transcript.
7. Risk review identifies unsupported assumptions and traceability gaps.
8. The implementation does not claim live integrations or autonomous background updates.
9. A materially revised report is re-reviewed before it receives a workflow outcome, and unresolved issues after two rework cycles are escalated to human review.
10. A knowledge change produces an impact assessment that flags affected records and requests validation without modifying related confirmed knowledge.
11. All components use the canonical vocabulary exactly.
12. A pending validation request or conflict that materially affects the correctness of an analysis prevents a ready outcome. One that does not is recorded as a limitation with a reviewed rationale.
13. A change to another customer's knowledge triggers reassessment only where an analysis used it as comparative or excluded evidence, and a new review cycle only where it materially affects the analysis's reasoning, assumptions, or evidence.

## Revision history

| Version | Change |
|---|---|
| 1.0.0-demo | Baseline. |
| 1.1.0-demo | Principles 11 (canonical vocabulary) and 12 (reviewed before ready). Defined the review loop with a two-cycle rework limit. Governance lifecycle now ends with impact analysis on add, modify, supersede, and reject. Acceptance criteria 9–11 added. |
| 1.2.1-demo | Governance section: potential impact and cross-customer knowledge. Acceptance criteria 12–13 added. (Version jumps from 1.1.0 because 1.2.0 did not change this file.) |
| 1.3.0-demo | The Story Designer is implemented as the on-request Story Drafting skill. |
