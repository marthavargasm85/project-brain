# Impact Assessments

Append-only register of Impact Assessments (canonical data model §13). The Knowledge Steward procedure in
`.claude/skills/knowledge-governance/SKILL.md` writes one entry whenever a knowledge item is added, modified, superseded, or rejected.
Assessments flag and request review. They never modify the affected confirmed knowledge.

**Baseline:** The baseline knowledge load (CHG-000) predates this register, so it has no assessment.

### IA-001 — KR-CUST-B-001 superseded: R1 → R2 (driver phone number optional for Customer B)
- **Trigger type:** `superseded`
- **Trigger ref:** CHG-001 / `KR-CUST-B-001@R1` → `KR-CUST-B-001@R2` / VR-001, VR-002
- **Assessed at:** 2026-11-24T20:17-05:00
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| `DEC-DEMO-001@R1` | `decision` | References the superseded `KR-CUST-B-001@R1`. Its premise, "separate phone-number requirements", no longer differs in substance, because both customers now allow dispatch without the number. Preserved unchanged. | `yes` | `validation_request` | VR-003 |
| `KR-CUST-A-001@R1` | `business_rule` | Same subject, different customer (`CUS-A`). The statement is still accurate and is not affected by the Customer B approval. Now matches Customer B's behavior. Any consolidation would be a separate decision via VR-003; nothing is generalized. | `no` | `none` | — |
| WI-REQ-001 (report v3; `working-state/current-analysis.md`) | `requirement` | The analysis was based on `KR-CUST-B-001@R1`. CONF-001 is now resolved, and the workflow outcome `AWAITING_CONFLICT_VALIDATION` no longer reflects the current knowledge. | `yes` | `flag_for_review` | — |
| WI-REQ-002 (report v2) | `analysis_artifact` | Only the Customer B comparison in §C.1 cites `KR-CUST-B-001@R1`. The Customer A conclusions rely on `KR-CUST-A-001@R1` and are unaffected. | `yes` (§C.1 only) | `flag_for_review` | — |
| OQ-001…OQ-006 (WI-REQ-001) | `analysis_artifact` | OQ-003 is answered by the approval: removal, with no conditions stated. OQ-002, OQ-004 and OQ-006 need reassessment in the WI-REQ-001 re-run. OQ-001 and OQ-005 stay relevant. | `yes` | `flag_for_review` | — |
| OQ-012 (WI-REQ-002: why Customer A and Customer B differ) | `analysis_artifact` | For the phone-number requirement, the customers no longer differ. The question now belongs with VR-003. | `yes` | `flag_for_review` | — |
| OQ-013 | `analysis_artifact` | Answered: decided by the Customer B Dispatch Operations business owner on 2026-11-24, scope `CUS-B`. | `yes` | `flag_for_review` | — |

- **Categories searched with no impact found:**
  - Dependencies: `project-context/dependencies.md` has no dependency records.
  - Handovers: `working-state/handovers/` holds only `README.md`.
  - Glossary: `project-context/glossary.md` has no term that depends on the rule.
- **Confirmed knowledge modified as a side effect:** `NONE`. `DEC-DEMO-001@R1` and `KR-CUST-A-001@R1` are unchanged. Only the `DEC-DEMO-001` review flag in `knowledge-index.md` was set; that flag is metadata.

### IA-002 — Rejected proposal: Customer A driver phone number required before dispatch
- **Trigger type:** `rejected`
- **Trigger ref:** VR-004 (rejected) / `KR-CUST-A-001@R1`, unchanged / no CHG because no revision was created. Decision: authorized Customer A business owner (synthetic role), 2026-11-24, reference DEMO-REJECTION-001, as given by the BA.
- **Assessed at:** 2026-11-24, same session as VR-004 (created 2026-11-24T20:34-05:00)
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| `KR-CUST-A-001@R1` | `business_rule` | The rule the proposal targeted. The rejection leaves it current and in force, and its record is unchanged. | `no` | `none` | — |
| `DEC-DEMO-001@R1` | `decision` | Had VR-004 been approved, the customers' rules would have diverged again. After the rejection both rules still allow dispatch without the number, so the VR-003 question stands exactly as before. This adds no new reason to think the decision is outdated. Its existing VR-003 flag stays. | `no` (no new impact; VR-003 still pending) | `none` | VR-003 (existing) |
| `KR-CUST-B-001@R2` | `business_rule` | Different customer (`CUS-B`). The proposal was scoped to Customer A only. | `no` | `none` | — |
| CONF-003 (`working-state/conflicts.md`) | `analysis_artifact` | Raised by the proposal. Closed by the rejection. | `yes` | `flag_for_review` (annotated `resolved`) | VR-004 |
| OQ-016 (`working-state/open-questions.md`) | `analysis_artifact` | Raised by the proposal. Decision-maker answered; the remaining parts are moot. | `yes` | `flag_for_review` (annotated `answered`) | VR-004 |
| Pending governance note on the Customer A work items (`working-state/current-analysis.md`) | `analysis_artifact` | It warned that WI-REQ-002, WI-REQ-011 and WI-REQ-012 might need a re-run. Annotated: no re-run is needed. | `yes` | `flag_for_review` (annotated) | — |
| WI-REQ-002 (report v2), WI-REQ-011 (report v2) | `requirement` | Both relied on `KR-CUST-A-001@R1`, which is still current. Their conclusions are unaffected. | `no` | `none` | — |
| WI-REQ-012 | `requirement` | Its premise, that Customer A dispatch can proceed without the number, still holds under R1. Its existing `INCOMPLETE_ANALYSIS` escalation is unrelated. | `no` | `none` | — |

- **Categories searched with no impact found:**
  - Dependencies: `project-context/dependencies.md` has no dependency records.
  - Handovers: `working-state/handovers/HO-WI-REQ-001-20261124T2018.md` predates the proposal and does not cite VR-004, CONF-003 or OQ-016.
  - Open questions OQ-008 to OQ-011 (Customer A): these rely on R1, which is still current. They are unaffected.
  - Decisions other than `DEC-DEMO-001`: none in `decisions.md`.
- **Confirmed knowledge modified as a side effect:** `NONE`. `business-rules.md`, `decisions.md`, `knowledge-index.md` (including its review flags), `sources.md` and `knowledge-change-log.md` are unchanged.

## Template
### IA-<NNN> — <trigger summary>
- **Trigger type:** `added | modified | superseded | rejected`
- **Trigger ref:** CHG-<NNN> / <ID>@R<n> / VR-<NNN>
- **Assessed at:**
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| | `business_rule \| decision \| dependency \| requirement \| analysis_artifact` | | `yes \| no` | `none \| flag_for_review \| validation_request` | |

- **Categories searched with no impact found:**
- **Confirmed knowledge modified as a side effect:** `NONE`
