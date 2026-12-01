# Knowledge Change Log

Append-only audit trail of changes to Shared Project Knowledge (canonical data model §4, §9, §13).
Entries are written only by the Knowledge Governance procedure after explicit human authorization.
Never edit or delete existing entries. `Revision nature` (`substantive | non_substantive`) determines whether an approved change can open a new review cycle for affected work items (workflow contract Stage 5).

| Change ID | Date | Knowledge item | From revision | To revision | Revision nature | Change summary | Validation request | Decided by | Decision evidence |
|---|---|---|---|---|---|---|---|---|---|
| CHG-000 | 2026-11-24 | KR-CUST-A-001, KR-CUST-B-001, DEC-DEMO-001 | — | R1 | n/a (initial) | Baseline synthetic demonstration knowledge loaded | n/a | Package author (synthetic baseline) | SRC-DEMO-001..003 |
| CHG-001 | 2026-11-24 | KR-CUST-B-001 | R1 | R2 | substantive | Customer B driver phone number changed from required to optional before dispatching a provider (`CUS-B` / `PROC-DISPATCH` only). R1 kept as `superseded`. | VR-002 | Customer B Dispatch Operations business owner (synthetic demo role) | Email DEMO-APPROVAL-EMAIL-001 (SRC-DEMO-004), as stated by the BA |
| CHG-002 | 2026-11-25 | KR-CUST-B-002 | — | R1 | n/a (added) | Customer B priority-dispatch supervisor-confirmation rule added from the demonstration fixture (`CUS-B` / `PROC-DISPATCH` only). | n/a | Package author (synthetic fixture) | SRC-DEMO-005 |
| CHG-003 | 2026-11-25 | KR-CUST-B-002 | R1 | R2 | substantive | Exception added: between 22:00 and 06:00 local time the on-call dispatcher may confirm priority dispatches instead of a supervisor (`CUS-B` / `PROC-DISPATCH` only). R1 kept as `superseded`. | VR-004 | Customer B Dispatch Operations business owner (synthetic demo role) | Email DEMO-APPROVAL-EMAIL-002 (SRC-DEMO-006), as stated by the BA |
