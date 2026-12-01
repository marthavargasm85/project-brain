# Impact Assessments

Append-only register of Impact Assessments (canonical data model §13). The Knowledge Steward procedure in
`.claude/skills/knowledge-governance/SKILL.md` writes one entry whenever a knowledge item is added, modified, superseded, or rejected.
Assessments flag and request review. They never modify the affected confirmed knowledge.

**Baseline:** The baseline knowledge load (CHG-000) predates this register.

### IA-001 — KR-CUST-B-001 superseded by R2 (Customer B phone number optional)
- **Trigger type:** `superseded` (`KR-CUST-B-001@R1` → `@R2`)
- **Trigger ref:** CHG-001 / `KR-CUST-B-001@R2` / VR-002
- **Assessed at:** 2026-11-24 (time zone unknown)
- **Searched:**
  - `project-context/`: `business-rules.md`, `decisions.md`, `dependencies.md`, `knowledge-index.md`
  - `working-state/`: `current-analysis.md`, `WI-REQ-001-report.md`, `WI-REQ-002-report.md`, `validation-requests.md`, `conflicts.md`, `open-questions.md`, `handovers/`
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| `KR-CUST-A-001@R1` | `business_rule` | Same subject, different customer. Its statement and scope are unaffected. The approval covers Customer B only and is not generalized. | `no` | `none` | — |
| `DEC-DEMO-001@R1` | `decision` | Its related knowledge cites `KR-CUST-B-001@R1`, which is now superseded. The decision "Customer A and Customer B retain separate phone-number requirements" may no longer reflect reality: Customer A "can proceed without" the number and Customer B's number is now "optional". The record is preserved unchanged. | `yes` | `validation_request` | VR-003 |
| WI-REQ-001 (`working-state/WI-REQ-001-report.md` v2) | `analysis_artifact` | Applied `KR-CUST-B-001@R1` and found CONF-001. Under R2 the requirement no longer contradicts the rule, so the conclusion and workflow outcome are outdated. | `yes` | `flag_for_review` | — |
| WI-REQ-002 (`working-state/WI-REQ-002-report.md` v2) | `analysis_artifact` | Excluded and compared `KR-CUST-B-001@R1`, and relied on `DEC-DEMO-001@R1`. Its "why the rules differ" explanation is outdated (D5/R4 anticipated this). Applicability of `KR-CUST-A-001@R1` is unchanged. | `yes` | `flag_for_review` | — |

- **Categories searched with no impact found:**
  - Dependencies: `dependencies.md` contains no records.
  - Handovers: none exist.
  - Other business rules: only `KR-CUST-A-001`, assessed above.
  - Governance records (VR-001, VR-002, CONF-001, CONF-002, OQs) are handled in the close-out, not here.
- **Confirmed knowledge modified as a side effect:** `NONE`

### IA-002 — Rejected proposal: Customer A driver phone number "now required" (KR-CUST-A-001@R2 not created)
- **Trigger type:** `rejected`
- **Trigger ref:** VR-004 (`rejected`; reference `DEMO-REJECTION-001`; authorized Customer A business owner, synthetic role; decision date 2026-11-24 as stated by the user). No change-log entry, because no knowledge changed.
- **Assessed at:** 2026-11-25 (time zone unknown)
- **Searched:**
  - `project-context/`: `business-rules.md`, `decisions.md`, `dependencies.md`, `knowledge-index.md`, `sources.md`, `knowledge-change-log.md`
  - `working-state/`: `current-analysis.md` (WI-REQ-001, -002, -011, -012), `validation-requests.md`, `conflicts.md`, `open-questions.md`, `handovers/`
  - Full-workspace search for `VR-004`, `CONF-003`, `OQ-025` and "now requires": hits only in the governance records above and in test/demo materials (`tests/`, `demo/`, `adapters/`), which are not project records
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| `KR-CUST-A-001@R1` | `business_rule` | The proposal to revise it was rejected, so the record stays exactly as it was. The rejection is not recorded as re-validation of R1, and its `validated_by` stays `unknown` (OQ-024 remains open). | `no` | `none` | — |
| `DEC-DEMO-001@R1` | `decision` | The proposal would have made the customers' requirements differ again. Rejected, so the VR-003 reasoning (both rules the same in substance) stands as written. | `no` (no new impact; existing VR-003 flag unchanged) | `none` | VR-003 (pre-existing, `pending`) |
| WI-REQ-002, WI-REQ-011 (reports v3) | `analysis_artifact` | Both apply `KR-CUST-A-001@R1`, which is unchanged. Neither cited or relied on the proposal. | `no` | `none` | — |
| WI-REQ-012 | `analysis_artifact` | Assumes dispatch can proceed without the number (Customer A). Unchanged under R1. Did not rely on the proposal. | `no` | `none` | — |

- **Categories searched with no impact found:**
  - Business rules: `KR-CUST-B-001@R2` (Customer B). Different customer; not generalized.
  - Dependencies: `dependencies.md` contains no records.
  - Requirements/analysis: WI-REQ-001 (Customer B); handover `HO-WI-REQ-001-002-20261124T2113.md` (predates the proposal).
  - Governance records (VR-004, CONF-003, OQ-025) are handled in the close-out.
- **Confirmed knowledge modified as a side effect:** `NONE`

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
