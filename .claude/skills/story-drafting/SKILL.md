---
name: story-drafting
description: Drafts user stories with acceptance criteria from a completed Requirement Analysis, for the BA to review and approve. Use only when the user asks for stories.
---

# Story Drafting Skill

Implements `core/contracts/story-designer-contract.md`. Use the exact values in `core/specifications/canonical-vocabulary.md`.

## When to use
Only when the BA asks for user stories for a work item. Never as an automatic step after analysis.

## 1. Check readiness
Read the work item in `working-state/current-analysis.md` and its analysis report.
- **Ready:** the latest workflow outcome is `READY_FOR_BA_REVIEW` or `READY_WITH_LIMITATIONS`, derived from a review of the current report version. Continue.
- **Not ready:** any other outcome, or no review. Tell the BA what blocks it, such as an open conflict, a pending validation request, or an unanswered blocking question. Do not draft. If the BA explicitly asks for a draft anyway, draft it with a `NOT READY` banner at the top that lists every blocker.

## 2. Draft
Write `working-state/<work item>-stories.md`. Start with a header:
- `DRAFT — not approved`;
- the work item, report version, and workflow outcome it is based on;
- the knowledge revisions used.

Then, for each story:

```
### ST-<work item>-<n> — <short title>
- **Story:** As a <role>, I want <capability>, so that <value>.
- **Acceptance criteria:**
  - AC1: Given <context>, when <event>, then <outcome>. Source: <ID@R<n>> | analysis finding | ASSUMPTION <ref>
- **Rules and decisions applied:** <ID@R<n>>, …
- **Dependencies:** (with dependency status)
- **Open questions and assumptions affecting this story:** <OQ/assumption refs>, or "none"
```

## 3. Rules
- **One user-visible behaviour per story.** No sizing estimates or splitting frameworks.
- **Trace every acceptance criterion** to a confirmed knowledge item, an analysis finding, or a labelled assumption. Behaviour with no support becomes an open question, not an acceptance criterion. Never invent behaviour, values, or timings.
- **Keep the analysis's limitations visible.** Open questions, assumptions, conflicts, and pending validation requests are carried into the affected stories, never resolved or dropped.
- **Respect scope.** Apply a customer-specific rule only to that customer's stories.
- **Do not change knowledge** or the analysis report. If drafting reveals a gap in the analysis, report it to the BA.
- **No external systems.** The output is Markdown only. If the BA asks to push stories to Jira or another tool, say that no connector is configured and that they can copy the draft.

## 4. Finish
- Record the stories file under the work item in `working-state/current-analysis.md` as an artifact (`draft`).
- Tell the BA the stories file, the count, and which stories carry open questions or assumptions.
- Offer one optional review by `risk-quality-reviewer`, checking traceability, scope, and hidden gaps. If the BA accepts, apply its corrections once. The stories remain a draft for the BA to approve; there is no rework-cycle procedure for stories.
