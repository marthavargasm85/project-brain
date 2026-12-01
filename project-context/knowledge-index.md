# Knowledge Index

| ID | Type | Summary | Scope | Validation | Lifecycle | Revision | Source | Review flags |
|---|---|---|---|---|---|---|---|---|
| KR-ABC-001 | business_rule | Provider must be within two driving hours (Google Routes API, fastest route with traffic at search time; manual fallback if unavailable) | Company ABC provider selection / dispatch | confirmed | active | R3 | SRC-ABC-006 | — |
| KR-ABC-002 | business_rule | Provider must support the requested service(s); capabilities held in the Provider Management System | Company ABC provider selection / dispatch | confirmed | active | R2 | SRC-ABC-006 | — |
| KR-ABC-003 | business_rule | Provider ineligible after five consecutive declines or timeouts, any customer; acceptance or reinstatement resets | Company ABC provider selection / dispatch | confirmed | active | R3 | SRC-ABC-006 | — |
| KR-ABC-004 | business_rule | Fleet Customer on credit hold cannot be serviced; checked at intake; one-request safety override by Credit and Collections Manager | Company ABC customer eligibility | confirmed | active | R2 | SRC-ABC-006 | — |
| KR-ABC-005 | business_rule | USD 150 dry-run fee if vehicle is absent when technician arrives | Company ABC service execution | confirmed | active | R2 | SRC-ABC-006 | — |
| KR-ABC-006 | business_rule | Contact closest eligible provider first; proceed to next after rejection | Company ABC provider selection | confirmed | active | R1 | SRC-ABC-002 | — |
| KR-ABC-007 | business_rule | 15-minute response timeout for all services; next closest eligible provider; no eligible provider left means supervisor escalation | Company ABC provider selection / dispatch | confirmed | active | R2 | SRC-ABC-006 | — |
| KR-ABC-008 | business_rule | Customer A (FC-001) only: driver phone number required before dispatch | Fleet Customer A (FC-001) only | confirmed | active | R2 | SRC-ABC-006 | — |
| KR-ABC-010 | business_rule | Request must be linked to a Fleet Customer account and registered unit before provider search | Company ABC intake (all Fleet Customers) | confirmed | active | R1 | SRC-ABC-006 | — |
| KR-ABC-011 | business_rule | Customer B only: driver phone number optional for dispatch | Customer B only (identifier not stated) | confirmed | active | R1 | SRC-ABC-007 | — |
| DEC-ABC-001 | decision | Use closest-first provider contact order | Company ABC provider selection | confirmed | active | R2 | SRC-ABC-002, SRC-ABC-006 | — |

Only current revisions are listed. Superseded revisions remain in the source file's **Revision history** and in `knowledge-change-log.md`. Dependency records (DEP-ABC-001 to DEP-ABC-009) are in `dependencies.md`.

Related registers: `sources.md` (sources), `dependencies.md` (dependency records), `knowledge-change-log.md` (audit trail), `impact-assessments.md` (impact analysis).

**Authority note:** `confirmed` means included in the BA-provided baseline or approved within this demo dataset. Items sourced from `SRC-ABC-006` are a fictional demo supplement. Nothing here is independently verified against an official Company ABC artifact.
