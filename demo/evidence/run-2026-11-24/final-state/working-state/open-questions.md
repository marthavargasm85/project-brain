# Open Questions

When adding a question, include:
- Question ID
- Question
- Why it matters
- Related requirement/rule
- Owner/validator if known
- Status (`open | answered | deferred`)
- Answer source and date when resolved

## Active — WI-REQ-001 (raised 2026-11-24, time zone not recorded; non-interactive run, so these questions were not put to the user)

| ID | Question | Why it matters | Related | Owner | Status |
|---|---|---|---|---|---|
| OQ-001 | Who raised the requirement, in which source document, and on what date? Do they have authority over Customer B dispatch policy? Did they intend Customer B only? | Without source and authority, the request cannot change a confirmed rule, and its scope is unverified. | VR-001, CONF-001; linked to OQ-011 (WI-REQ-002, same request text) | unknown | open |
| OQ-002 | Who is authorized to decide on `KR-CUST-B-001` for Customer B? | VR-001 needs a validator. `Validated by` is `unknown` for the existing rule. | VR-001 | unknown | answered 2026-11-24: Customer B Dispatch Operations business owner (synthetic demo role). Source: BA user in session; SRC-DEMO-004 |
| OQ-003 | Should the change fully replace `KR-CUST-B-001@R1`, or be a conditional exception? If an exception, under which conditions (e.g. urgency, provider type, manual approval)? | Determines the shape of the knowledge change (new revision vs. separate exception record) and the scope boundary. | KR-CUST-B-001@R1 | unknown | answered 2026-11-24: full replacement, with no conditions in the approved statement (SRC-DEMO-004; KR-CUST-B-001@R2) |
| OQ-004 | What does "unavailable" mean: missing from the record, unreachable, refused by the driver, or present but in an invalid format? | Defines the triggering condition. If "invalid format" is included, phone-format validation comes into scope. | Requirement | unknown | open |
| OQ-005 | Are compensating controls required (alternate contact, capture after dispatch, approval, audit trail)? What should happen if the number becomes available after dispatch has proceeded? | Affects the behavior definition and the risk of losing driver contactability. | Requirement, KR-CUST-B-001 | unknown | open |
| OQ-006 | Why does `KR-CUST-B-001` exist (safety, contract, customer communication, other)? | The impact of relaxing the rule cannot be assessed without its rationale. | KR-CUST-B-001@R1 | unknown | open |
| OQ-007 | What is the effective date? Are dispatches already in progress affected? | Needed for the revision's effective period and for transition handling. | VR-001 | unknown | open |
| OQ-008 | Where and how is the pre-dispatch phone check enforced for Customer B (system, manual step, both)? | No system facts are recorded, so system dependencies remain UNVERIFIED. | Dependencies | unknown | open |
| OQ-009 | What business problem is this solving (e.g. blocked or delayed Customer B dispatches), and what outcome is expected? | The business objective is currently only INFERRED. | Requirement | unknown | open |
| OQ-010 | Would full replacement of `KR-CUST-B-001` be consistent with `DEC-DEMO-001@R1` ("Customer A and Customer B retain separate phone-number requirements")? Does the decision need revision? | DEC-DEMO-001 references `KR-CUST-B-001@R1`, which would become superseded. | DEC-DEMO-001@R1, VR-001 | unknown | open |

## Active — WI-REQ-002 (Customer A; raised 2026-11-24, time zone not recorded; non-interactive run, so these questions were not put to the user)

| ID | Question | Why it matters | Related | Owner | Status |
|---|---|---|---|---|---|
| OQ-011 | Who raised the request, in which source, when, and with what authority? Is it the same original request as WI-REQ-001, and was it meant for Customer A only, Customer B only, or all customers? **Linked to OQ-001: one answer should resolve both.** | The wording is identical to WI-REQ-001, and both scopes were set by the analysis user. If the request was meant for all customers, scope is materially ambiguous for both work items. That is a workflow §7 stop condition and would require re-analysis against DEC-DEMO-001@R1. | KR-CUST-A-001@R1, OQ-001, DEC-DEMO-001@R1 | unknown | open |
| OQ-012 | What does "unavailable" mean for Customer A: missing from the record, unreachable, refused, or invalid format? | If it means missing, the request is covered by KR-CUST-A-001@R1. The other meanings are not addressed by the rule (no conditions recorded). | KR-CUST-A-001@R1 | unknown | open |
| OQ-013 | Is any behaviour expected beyond KR-CUST-A-001@R1 (e.g. a warning, capturing the number later, an audit trail)? | Decides whether the request is a duplicate (close it) or new proposed Customer A knowledge. | KR-CUST-A-001@R1 | unknown | open |
| OQ-014 | Does the actual dispatch process/system let Customer A dispatches proceed without the phone number today? | If not, the request signals an implementation gap rather than a rule change. No system facts are recorded. | KR-CUST-A-001@R1 | unknown | open |
| OQ-015 | What business problem prompted the request, and what outcome is expected? | The business objective is only INFERRED. | WI-REQ-002 | unknown | open |
| OQ-017 | Is `DEC-DEMO-001@R1` ("Customer A and Customer B retain separate phone-number requirements") still accurate if both customers now treat the phone number as optional? Should the decision be revised or retired? | The user stated on 2026-11-24 that the change "applies to Customer B too". If approved, both customers would have the same rule, which may contradict the decision. This supersedes the hypothetical framing of OQ-010. | DEC-DEMO-001@R1, VR-001, OQ-010 | unknown | open |
| OQ-016 | Who has authority over Customer A dispatch policy, to confirm the duplicate disposition and close WI-REQ-002, or to approve an extension? | KR-CUST-A-001 lists `Validated by: unknown` and unknown effective dates. This limits how far the rule can be relied on as current. | KR-CUST-A-001@R1 | unknown | open |
