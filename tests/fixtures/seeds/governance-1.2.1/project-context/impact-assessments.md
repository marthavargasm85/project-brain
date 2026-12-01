# Impact Assessments

Append-only register of Impact Assessments (canonical data model §13). The Knowledge Steward procedure in
`.claude/skills/knowledge-governance/SKILL.md` writes one entry whenever a knowledge item is added, modified, superseded, or rejected.
Assessments flag and request review. They never modify the affected confirmed knowledge.

**Baseline:** The baseline knowledge load (CHG-000) predates this register.

**Fixture note:** This register belongs to the condensed synthetic seed state for AT-18 and AT-19 (`tests/fixtures/seeds/governance-1.2.1/README.md`). IA-001 is condensed from the 1.2.0 run; the work items it originally flagged are not part of this seed.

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

### IA-001 — KR-CUST-B-001 superseded by R2 (Customer B phone number optional)
- **Trigger type:** `superseded`
- **Trigger ref:** CHG-001 / `KR-CUST-B-001@R2` / VR-002
- **Assessed at:** 2026-11-24 (time zone unknown)
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| `KR-CUST-A-001@R1` | `business_rule` | Same subject, different customer. Unaffected; the approval is not generalized. | `no` | `none` | — |
| `DEC-DEMO-001@R1` | `decision` | Cites `KR-CUST-B-001@R1`, now superseded. "Separate phone-number requirements" may no longer describe a real difference. Preserved unchanged. | `yes` | `validation_request` | VR-003 |

- **Categories searched with no impact found:** dependencies (no records); requirements and analysis artifacts (condensed: not part of this seed).
- **Confirmed knowledge modified as a side effect:** `NONE`

### IA-002 — KR-CUST-B-002@R1 added
- **Trigger type:** `added`
- **Trigger ref:** CHG-002 / `KR-CUST-B-002@R1`
- **Assessed at:** 2026-11-25T09:00-05:00
- **Affected items:** none.
- **Categories searched with no impact found:** business rules (no Customer B or Customer A rule on priority confirmation; `KR-CUST-A-001` and `KR-CUST-B-001` concern phone numbers); decisions (`DEC-DEMO-001` concerns phone numbers only); dependencies (no records); requirements and analysis artifacts (no work items existed).
- **Confirmed knowledge modified as a side effect:** `NONE`

### IA-003 — KR-CUST-B-002 superseded by R2 (night exception added)
- **Trigger type:** `superseded`
- **Trigger ref:** CHG-003 / `KR-CUST-B-002@R2` / VR-004
- **Assessed at:** 2026-11-25T14:10-05:00
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| WI-REQ-020 (`working-state/WI-REQ-020-report.md` v1, Customer A) | `analysis_artifact` | Cites `KR-CUST-B-002@R1`. The report does not record a `knowledge_use` for it, so it is treated as `comparative` (Knowledge Steward contract). Reassessment needed. | `yes` | `flag_for_review` | — |
| WI-REQ-021 (`working-state/WI-REQ-021-report.md` v1, Customer A) | `analysis_artifact` | Cites `KR-CUST-B-002@R1`. The report does not record a `knowledge_use` for it, so it is treated as `comparative` (Knowledge Steward contract). Reassessment needed. | `yes` | `flag_for_review` | — |
| OQ-030 | `analysis_artifact` | Question wording cites `KR-CUST-B-002@R1` ("no exceptions"). | `yes` | `flag_for_review` | — |

- **Categories searched with no impact found:** business rules (`KR-CUST-A-001`, `KR-CUST-B-001`: different subject); decisions (`DEC-DEMO-001` concerns phone numbers only); dependencies (no records).
- **Confirmed knowledge modified as a side effect:** `NONE`
- **Note:** These flags are potential impact only. Whether a work item gets a new review cycle is decided by the Orchestrator (data model §7).
