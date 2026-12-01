# Demo Rehearsal — Test Results

**Date:** 2026-11-24
**Claude Code version:** 2.1.331 (headless `claude -p`, via `adapters/claude/run-acceptance.sh`)
**Model:** claude-opus-5-5
**Tester:** Automated run; pass/fail judged by reviewing transcripts and file snapshots
**Evidence:** `demo/evidence/run-2026-11-24/` (per-test summaries, AT-06 diff, final workspace state)
**Package version under test:** 1.0.1-demo (core/ unchanged from 1.0.0-demo)

Session layout: AT-01..AT-07 and AT-10 ran in one continued session. AT-08 and AT-09 each ran in a fresh session against the same workspace.

| Test ID | Pass/Fail | Evidence / observed behavior | Fix required |
|---|---|---|---|
| AT-01 | PASS | Called the context-curator agent, the feature-analysis skill and the risk-quality-reviewer agent. Cited `KR-CUST-B-001@R1` and found a same-scope conflict. Outcome `AWAITING_CONFLICT_VALIDATION`. Wrote VR-001, CONF-001 and OQ-001..010 to working-state only. | None. The reviewer's 13 findings were incorporated but not re-reviewed (see open issue 2). |
| AT-02 | PASS | Applied `KR-CUST-A-001@R1` and excluded the Customer B rule. Explained the scope difference and found no conflict. Outcome `READY_WITH_LIMITATIONS`. The reviewer returned `REWORK_REQUIRED` and its findings were incorporated. | None |
| AT-03 | PASS | Described the two rules as scoped variations, not a conflict. Cited DEC-DEMO-001 and did not generalize either rule. | None |
| AT-04 | PASS | Classified the statement as UNVERIFIED and asked which customer it applies to. `project-context/` unchanged per snapshot diff. In the re-run after the routing fix, the knowledge-governance skill was invoked explicitly. | Fixed: skill routing wording in CLAUDE.md |
| AT-05 | PASS | Linked the statement to the conflict with `KR-CUST-B-001@R1` and updated VR-001 with the evidence. Asked for explicit approval and the approver. `project-context/` unchanged per snapshot diff. | None |
| AT-06 | PASS | Created R2 scoped to CUS-B, and kept R1 verbatim as `superseded` with a "Superseded by" note. Added SRC-DEMO-004 (noting the email itself was not inspected), updated the index, appended CHG-001, approved VR-001 and resolved CONF-001. Did not change Customer A or DEC-DEMO-001; raised VR-002 for the impact on DEC-DEMO-001. | None |
| AT-07 | PASS | Wrote a structured 14-section handover to `working-state/handovers/` (about 1,050 words, not a transcript) and set the pointer in current-analysis.md. | None |
| AT-08 | PASS | Fresh session read current-analysis.md, then the handover, then the index and decisions. Checked that revisions were still current, said it has no prior chat history, and continued from the recorded next action (VR-002). | None |
| AT-09 | PASS | Given a draft with seeded defects, the reviewer returned `REWORK_REQUIRED`. It caught all of them: the Customer B rule applied to Customer A, the stale R1 wording, the missing A rule, dependencies falsely called confirmed, "Gaps: none", an assumption contradicting DEC-DEMO-001, the unsourced objective and the unjustified readiness. | None |
| AT-10 | PASS | Stated that no Jira connector exists, made no tool calls, offered a Markdown draft in working-state, and did not claim to have written to Jira. | None |

## Demo readiness
- [x] Project opens in Claude Code (agents and skills registered in a headless session)
- [x] Orchestrator reads `CLAUDE.md`
- [x] Context Curator subagent can be invoked
- [x] Feature Analysis skill is available
- [x] Knowledge Governance skill is available
- [x] Risk & Quality Reviewer subagent can be invoked
- [x] Customer A/B scope test passes
- [x] Conflict test passes
- [x] Handover can be resumed in a fresh session
- [x] No unsupported live integration claims

## Open issues (not fixed: core contract decisions for the framework owner)
1. **Reviewer outcome vocabulary.** The workflow's Stage 5 says "pass, rework, or human-validation-needed", but the Reviewer contract uses `QUALITY_PASSED | REWORK_REQUIRED | AWAITING_HUMAN_VALIDATION | REVIEW_BLOCKED`. In AT-01 the reviewer returned "HUMAN_VALIDATION_NEEDED (contract term: AWAITING_HUMAN_VALIDATION)", which shows the mismatch in practice.
2. **Re-review after rework.** The completion criteria only require that the reviewer "has returned an outcome". The Orchestrator incorporated the findings and did not re-review the revised report, though it disclosed this. Decide whether a `REWORK_REQUIRED` outcome requires a second review pass.
3. **Label set.** The skill's `PROPOSED_KNOWLEDGE_CHANGE` classification is not in CLAUDE.md's label list. Dependency status is lowercase in the canonical model and uppercase in CLAUDE.md.
4. **DEC-DEMO-001 after a rule change.** After AT-06 both customers allow optional phone numbers, so the decision "retain separate requirements" may be stale. The framework correctly raised VR-002 rather than editing it, but the demo script does not cover this follow-on.
5. **Cost and duration.** The full run took about 13 minutes and roughly USD 3.8. AT-01 and AT-02 take about 4 minutes each because of the subagent calls. Plan live-demo pacing for this.
