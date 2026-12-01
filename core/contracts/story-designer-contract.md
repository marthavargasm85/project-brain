# Component Contract — Story Designer

**Version:** 1.3.0-demo  
**MVP status:** Implemented as the `story-drafting` skill (`.claude/skills/story-drafting/SKILL.md`). It runs only on request; it is not a required workflow output.

## Purpose
Convert a completed, reviewed requirement analysis into draft user stories and acceptance criteria for the BA to approve.

## Responsibilities
- Confirm the analysis is ready: its latest reviewed outcome is `READY_FOR_BA_REVIEW` or `READY_WITH_LIMITATIONS`.
- Write small stories, one user-visible behaviour each, with testable acceptance criteria.
- Trace every acceptance criterion to a knowledge revision, an analysis finding, or a labelled assumption.
- Carry open questions, assumptions, and unresolved conflicts into the affected stories.

## Inputs
The reviewed Requirement Analysis Report and the knowledge it cites.

## Output
One Markdown story draft per work item, in Working State, marked as a draft.

## Guardrails
- Do not treat a generated story as approved.
- Do not invent missing behaviour.
- Do not create stories that conceal unresolved conflicts or open questions.
- Do not alter project knowledge.
- No external story synchronization.

## Revision history

| Version | Change |
|---|---|
| 1.0.0-reference | Reference contract only. |
| 1.3.0-demo | Implemented as the on-request `story-drafting` skill. Readiness gate tied to the analysis's reviewed outcome. The one-optional-review model replaces the "Story Design Package" and "project story standards" inputs, which were never defined. |
