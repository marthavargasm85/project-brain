# Impact Assessments

Append-only register of impact assessments. The Knowledge Governance procedure writes an entry whenever a knowledge item is added, modified, superseded, or rejected. Assessments flag and request review; they never modify affected confirmed knowledge.

**Baseline:** No assessments. The baseline knowledge load (CHG-000) predates this register.

## Template
### IA-<NNN> — <trigger summary>
- **Trigger type:** `added | modified | superseded | rejected`
- **Trigger ref:** CHG-<NNN> / <ID>@R<n> / VR-<NNN>
- **Assessed at:**
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| | `business_rule | decision | dependency | requirement | analysis_artifact` | | `yes | no` | `none | flag_for_review | validation_request` | |

- **Categories searched with no impact found:**
- **Confirmed knowledge modified as a side effect:** `NONE`

---

### IA-001 — Approval of VR-001, VR-002 and VR-003
- **Trigger type:** `modified` (KR-ABC-001 and KR-ABC-003) and `added` (KR-ABC-007).
- **Trigger ref:** CHG-001, CHG-002, CHG-003 / `KR-ABC-001@R2`, `KR-ABC-003@R2`, `KR-ABC-007@R1` / VR-001, VR-002, VR-003.
- **Assessed at:** 2026-11-25.
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| KR-ABC-006@R1 | business_rule | Covers only explicit rejection. Timeout path is now in KR-ABC-007, and the rejection-history meaning changed in KR-ABC-003@R2. | yes | validation_request | VR-004 |
| DEC-ABC-001@R1 | decision | Lists KR-ABC-001 and KR-ABC-003 (R1) as related knowledge. Describes only the rejection path. | yes | validation_request | VR-005 |
| DEP-ABC-002@R1 | dependency | Evidence cites KR-ABC-001@R1. Now has a stated routing source and location inputs. | yes | validation_request | VR-006 |
| WI-REQ-001 (`current-analysis.md`) | requirement | Applies KR-ABC-001, KR-ABC-003, KR-ABC-006 and DEC-ABC-001. Its findings and limitations were written against R1. | yes | flag_for_review | — |
| HO-WI-REQ-001-20261125T0900 | analysis_artifact | Relied on R1 text and listed OQ-001..004, OQ-007 as open. | yes | flag_for_review | — |
| Open questions OQ-001, 002, 003, 007, 009, 010, 011 | analysis_artifact | Answered by the approved changes. | yes | flag_for_review (statuses updated in close-out) | — |

- **Categories searched with no impact found:** Business rules KR-ABC-002, KR-ABC-004 and KR-ABC-005 (different subjects and scopes, no overlap). Dependencies DEP-ABC-001, 003, 005 and 006. DEP-ABC-004 (dispatch still depends on provider acceptance; a late acceptance is not taken, which is consistent). Other customers' knowledge: none exists. Conflicts register: no records cite the changed items.
- **Confirmed knowledge modified as a side effect:** `NONE`

---

### IA-002 — Addition of KR-ABC-008 (customer A driver phone number)
- **Trigger type:** `added`
- **Trigger ref:** CHG-004 / `KR-ABC-008@R1` / VR-007
- **Assessed at:** 2026-11-25
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| WI-REQ-001 (`current-analysis.md`) | requirement | The work item is for "Fleet Customer (specific customer not supplied)". It is unknown whether customer A is that customer. Use is recorded as `contextual` until OQ-012 is answered. | yes | flag_for_review | — |

- **Categories searched with no impact found:** Business rules KR-ABC-001 to KR-ABC-007 (provider-side rules, none specific to customer A or to driver contact data). KR-ABC-004 and KR-ABC-005 (Fleet Customer rules, different subjects). `DEC-ABC-001@R1` (provider contact order). Dependencies DEP-ABC-001 to 007 (none involve driver contact data; no new dependency was approved). Conflicts register (no records cite the new item). Other customers' knowledge: none exists and none was changed.
- **Confirmed knowledge modified as a side effect:** `NONE`

---

### IA-004 — Demo supplement approved under VR-009, and impact-review decisions VR-004 to VR-006
- **Trigger type:** `modified` (KR-ABC-001, 002, 003, 004, 005, 007, 008; DEC-ABC-001; DEP-ABC-002, 007) and `added` (KR-ABC-010, DEP-ABC-008, DEP-ABC-009).
- **Trigger ref:** CHG-007 to CHG-020 / VR-005, VR-006, VR-009 / `SRC-ABC-006`.
- **Assessed at:** 2026-11-27
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| KR-ABC-006@R1 | business_rule | Kept unchanged (VR-004). Its "proceed after rejection" path and the timeout path in `KR-ABC-007@R2` are complementary. | no | none | — |
| DEP-ABC-001, DEP-ABC-003 | dependency | Evidence cites `KR-ABC-002@R1` / `KR-ABC-006@R1`. The relationships are unchanged; only DEP-ABC-001's evidence revision is older. | no | none | — |
| DEP-ABC-005, DEP-ABC-006 | dependency | Evidence cites `KR-ABC-004@R1` / `KR-ABC-005@R1`. Relationships unchanged by R2 details. | no | none | — |
| WI-REQ-001 (`current-analysis.md`) | requirement | No report version has been reviewed, so no review cycle is affected. Knowledge references must move to the new revisions. OQ-012 now names Customer A (FC-001) as the analysed customer, so `KR-ABC-008` becomes `applied`. | yes | flag_for_review (updated in close-out) | — |
| HO-WI-REQ-001-20261125T0900 | analysis_artifact | Written against R1; superseded by `current-analysis.md` until a new handover is written. | yes | flag_for_review | — |
| OQ-004, OQ-005, OQ-006, OQ-008, OQ-012 | analysis_artifact | Answered by `SRC-ABC-006`. | yes | flag_for_review (statuses updated in close-out) | — |

- **Categories searched with no impact found:** Conflicts register (no records). No knowledge of other customers is applied to another customer.
- **Confirmed knowledge modified as a side effect:** `NONE`

---

### IA-005 — Addition of KR-ABC-011 (Customer B driver phone number optional)
- **Trigger type:** `added`
- **Trigger ref:** CHG-021 / `KR-ABC-011@R1` / VR-010
- **Assessed at:** 2026-11-27
- **Affected items:**

| Affected ref | Record type | Impact | Potentially outdated | Action | VR |
|---|---|---|---|---|---|
| KR-ABC-008@R2 | business_rule | Same subject, different customer (FC-001 only). The two rules do not conflict. | no | none | — |
| KR-ABC-005@R2 | business_rule | Already allows for a request without a driver phone number (driver contacted where a number is on the request, or the fleet contact). Consistent. Whether Customer B is a Fleet Customer is open (OQ-013). | no | none | — |
| KR-ABC-010@R1 | business_rule | The intake order applies customer-specific contact rules, naming `KR-ABC-008` as an example. The wording still holds. | no | none | — |
| DEP-ABC-009@R1 | dependency | Provider search depends on customer-specific contact rules being met. The new rule does not make the number a precondition. | no | none | — |
| WI-REQ-001 (`current-analysis.md`) | requirement | Customer A work item. Its analysis does not use `KR-ABC-011` and did not rely on the absence of a Customer B rule. Its only mention is a status note on VR-010. | no | none | — |
| OQ-013, OQ-014 | analysis_artifact | Not answered by the approval. They remain open and now also relate to `KR-ABC-011@R1`. | no | flag_for_review (annotated in close-out) | — |

- **Categories searched with no impact found:** Business rules KR-ABC-001 to KR-ABC-004, KR-ABC-006 and KR-ABC-007 (different subjects). Decisions (`DEC-ABC-001@R2`, provider contact order). Dependencies DEP-ABC-001 to DEP-ABC-008 (none involve driver contact data). Conflicts register (no records). Handover `HO-WI-REQ-001-20261125T0900` (Customer B and the new rule are not part of its work item). No Customer B knowledge is applied to another customer.
- **Confirmed knowledge modified as a side effect:** `NONE`
