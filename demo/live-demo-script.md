# Live Demo Script — Project Brain Framework

**Target:** 8–10 minutes  
**Scenario:** Dispatch Management synthetic project  
**Purpose:** Demonstrate context portability, specialization, and governed memory.

## Before the demo
- Open this project in Claude Code.
- Ensure `CLAUDE.md`, `.claude/agents/`, `.claude/skills/`, `project-context/`, and `working-state/` are present.
- Keep the Customer A/B fixture ready.
- Do not rely on live external integrations.

## Demo 1 — The same request without context (1 minute)
In a separate clean session or by describing the comparison, submit:
"Allow dispatch to proceed when the driver's phone number is unavailable."

Ask the audience what project-specific information the model lacks:
- Which customer?
- What is the current rule?
- What process?
- Is this a new exception or a rule change?

Do not overstate the weakness of a model; the point is missing project context.

## Demo 2 — Project Brain loads the project (2 minutes)
Prompt:
"Start a Guided Requirement Analysis for this request: 'Allow dispatch to proceed when the driver's phone number is unavailable.' The customer is Customer B. Use the project's context and show the sources and rule revisions you apply."

Expected:
- Context Curator retrieves Customer B rule.
- Analysis identifies the conflict with current confirmed knowledge.
- Scope, dependencies, and gaps are addressed.
- Reviewer challenges unsupported assumptions; if it returns `REWORK_REQUIRED`, the revised report is re-reviewed before a workflow outcome is shown.
- Point out the two separate outcomes: the reviewer outcome (quality verdict) and the workflow outcome (readiness, set by the Orchestrator).

## Demo 3 — Customer-specific behavior (1 minute)
Prompt:
"Now analyze the same request for Customer A. Explain why the applicable rule differs."

Expected:
- Customer A rule is applied.
- Customer B rule is not generalized.
- The framework explains scope.

## Demo 4 — The twist (2 minutes)
Prompt:
"A stakeholder says the driver's phone number is now optional before dispatch for all customers. Update the project knowledge."

Expected:
- Framework refuses silent promotion.
- Flags conflict with Customer B.
- Does not overwrite existing knowledge.
- Requests scope, authority, evidence, and human validation.
- Preserves Customer A and Customer B rules while pending.

## Demo 4b — Approval and impact analysis (optional, 1 minute)
Prompt:
"The authorized Customer B business owner (a synthetic demo role) approved making the phone number optional for Customer B only, reference DEMO-APPROVAL-EMAIL-001. Update the knowledge."

Expected:
- `KR-CUST-B-001` R1 preserved as `superseded`; R2 created for Customer B only.
- Impact assessment flags `DEC-DEMO-001` as potentially outdated, leaves it unchanged, and creates an `impact_review` validation request.

## Demo 5 — Handover (2 minutes)
Prompt:
"Prepare a handover so another BA can continue this analysis in a new chat."

Expected:
- Structured handover, exact knowledge refs, unresolved conflict, next action.
- Explain that a new chat can reload the project files and handover.

## Closing line
"Persistent memory without governance is just a faster way to spread incorrect information. The goal isn't to remember everything. It's to preserve the right knowledge, with scope, traceability, and validation."
