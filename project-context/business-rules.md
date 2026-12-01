# Business Rules

The baseline statements below were supplied by the BA from anonymized Company ABC information. Their wording is captured as provided. Details answered on 2026-11-26 come from the fictional demo supplement `SRC-ABC-006` (see the governance note at the end). The source register describes the provenance and limits of this information.

## KR-ABC-001 — Provider travel-time limit

- **Statement:** Work cannot be dispatched to a repair-shop provider if the provider is more than two driving hours away from the vehicle location.
- **Knowledge type:** `business_rule`.
- **Scope:** Company ABC roadside assistance provider selection and dispatch.
- **Validation status:** `confirmed` (approved by the Dispatch Operations Manager on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Lifecycle status:** `active`.
- **Revision:** `R3`.
- **Revision nature:** `substantive`.
- **Effective from / to:** 2026-12-01 / `unknown`.
- **Validated by / at:** Dispatch Operations Manager, Company ABC / 2026-11-26.
- **Source:** `SRC-ABC-006`; earlier basis `SRC-ABC-001`, `SRC-ABC-003`.
- **Conditions:**
  - The limit is expressed as driving time, not straight-line distance.
  - Driving time is the estimated time on the fastest route, calculated with the Google Maps Platform Routes API, including traffic.
  - The departure time used for traffic is the moment the provider search is run. Driving time is calculated once per search and is not recalculated before each provider is contacted. A new search recalculates all driving times.
  - The vehicle location is the location the driver shares when calling Company ABC for assistance. The provider location is the physical location of the repair shop, stored in the provider's profile in the Provider Management System.
  - If the routing service is unavailable, the system retries for up to 5 minutes. After that, the dispatcher is alerted and selects providers manually using the same eligibility rules, and records the manual driving-time estimate and the reason on the request.

### Revision history

#### KR-ABC-001@R2
- **Statement:** Work cannot be dispatched to a repair-shop provider if the provider is more than two driving hours away from the vehicle location.
- **Validation status:** `confirmed` (approved by the BA in the 2026-11-25 session via VR-003; not independently verified against an official policy artifact).
- **Lifecycle status:** `superseded`.
- **Superseded by:** `KR-ABC-001@R3`.
- **Revision:** `R2`.
- **Validated by / at:** BA (session user; name not stated) / 2026-11-25.
- **Source:** `SRC-ABC-003` (approval of `VR-003`); original basis `SRC-ABC-001`.
- **Conditions:** The limit is expressed as driving time, not straight-line distance. Driving time is the estimated time on the fastest route, calculated with a Google API, and includes traffic. It is evaluated at the moment the search for providers is run. The vehicle location is the location the driver shares when calling Company ABC for assistance. The provider location is the physical location of the repair shop, as stored in the system.
- **Open details:** Which Google API product, the departure-time assumption used for traffic, and whether driving time is re-evaluated before each provider is contacted had not been specified.

#### KR-ABC-001@R1
- **Statement:** Work cannot be dispatched to a repair-shop provider if the provider is more than two driving hours away from the vehicle location.
- **Knowledge type:** `business_rule`.
- **Scope:** Company ABC roadside assistance provider selection and dispatch.
- **Validation status:** `confirmed` as BA-provided baseline; not independently verified against an official policy artifact.
- **Lifecycle status:** `superseded`.
- **Superseded by:** `KR-ABC-001@R2`.
- **Revision:** `R1`.
- **Effective from / to:** `unknown` / `unknown`.
- **Validated by / at:** BA-provided context / 2026-11-25.
- **Source:** `SRC-ABC-001`.
- **Conditions:** The limit is expressed as driving time, not straight-line distance.
- **Open details:** Routing source, traffic assumptions, and the point in time at which travel time is evaluated have not been specified.

## KR-ABC-002 — Provider service capability

- **Statement:** Work cannot be dispatched to a provider that does not support the service requested.
- **Knowledge type:** `business_rule`.
- **Scope:** Company ABC roadside assistance provider selection and dispatch.
- **Validation status:** `confirmed` (approved by the Provider Network Manager on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Lifecycle status:** `active`.
- **Revision:** `R2`.
- **Revision nature:** `substantive`.
- **Effective from / to:** 2026-12-01 / `unknown`.
- **Validated by / at:** Provider Network Manager, Company ABC / 2026-11-26.
- **Source:** `SRC-ABC-006`; original basis `SRC-ABC-001`.
- **Conditions:**
  - The authoritative list of each provider's services is the provider profile in the Provider Management System (PMS), maintained by the Provider Network team.
  - The service catalogue is: tire service, towing, jump start, lockout, fuel delivery, and mobile mechanical repair (which includes brake repair).
  - A provider requests a capability change through the Provider Network team. The change takes effect only after the team verifies the provider's equipment and insurance for that service. Every provider profile is reviewed at least once a year.
  - If a request needs more than one service, the provider must support all of them.

### Revision history

#### KR-ABC-002@R1
- **Statement:** Work cannot be dispatched to a provider that does not support the service requested.
- **Validation status:** `confirmed` as BA-provided baseline; not independently verified against an official policy artifact.
- **Lifecycle status:** `superseded`.
- **Superseded by:** `KR-ABC-002@R2`.
- **Revision:** `R1`.
- **Validated by / at:** BA-provided context / 2026-11-25.
- **Source:** `SRC-ABC-001`.
- **Conditions:** Providers may support one service or a combination of services. Examples include tire services and towing.
- **Open details:** The authoritative source and maintenance process for provider capabilities had not been specified.

## KR-ABC-003 — Provider rejection history

- **Statement:** Work cannot be dispatched to a provider if the provider declined the last five consecutive attempts by Company ABC to reach out to it, regardless of the customer those attempts were for. An attempt that receives no response within 15 minutes counts as a decline. An accepted job resets the consecutive-decline sequence.
- **Knowledge type:** `business_rule`.
- **Scope:** Company ABC roadside assistance provider selection and dispatch. The history is a provider-level attribute spanning all customers.
- **Validation status:** `confirmed` (approved by the Provider Network Manager on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Lifecycle status:** `active`.
- **Revision:** `R3`.
- **Revision nature:** `substantive`.
- **Effective from / to:** 2026-12-01 / `unknown`.
- **Validated by / at:** Provider Network Manager, Company ABC / 2026-11-26.
- **Source:** `SRC-ABC-006`; earlier basis `SRC-ABC-001`, `SRC-ABC-003`.
- **Conditions:**
  - The counted events are consecutive attempts to reach the provider. Each counts as a decline if the provider declines or does not respond within 15 minutes (see `KR-ABC-007`).
  - There is no look-back time window: the sequence counts consecutive attempts however much time has passed between them.
  - A provider that reaches five consecutive declines stays ineligible until the Provider Network team reinstates it after contacting the provider. Reinstatement resets the count to zero.

### Revision history

#### KR-ABC-003@R2
- **Statement:** Work cannot be dispatched to a provider if the provider declined the last five consecutive attempts by Company ABC to reach out to it, regardless of the customer those attempts were for. An attempt that receives no response within 15 minutes counts as a decline. An accepted job resets the consecutive-decline sequence.
- **Validation status:** `confirmed` (approved by the BA in the 2026-11-25 session via VR-001; not independently verified against an official policy artifact).
- **Lifecycle status:** `superseded`.
- **Superseded by:** `KR-ABC-003@R3`.
- **Revision:** `R2`.
- **Validated by / at:** BA (session user; name not stated) / 2026-11-25.
- **Source:** `SRC-ABC-003` (approval of `VR-001`); original basis `SRC-ABC-001`.
- **Open details:** Whether the 15-minute no-response rule applies equally to all service types, any look-back time window, and how an ineligible provider becomes eligible again had not been specified.

#### KR-ABC-003@R1
- **Statement:** Work cannot be dispatched to a provider if the provider has rejected the last five jobs.
- **Knowledge type:** `business_rule`.
- **Scope:** Company ABC roadside assistance provider selection and dispatch.
- **Validation status:** `confirmed` as BA-provided baseline; not independently verified against an official policy artifact.
- **Lifecycle status:** `superseded`.
- **Superseded by:** `KR-ABC-003@R2`.
- **Revision:** `R1`.
- **Effective from / to:** `unknown` / `unknown`.
- **Validated by / at:** BA-provided context / 2026-11-25.
- **Source:** `SRC-ABC-001`.
- **Conditions:** The rule refers to the provider's last five jobs.
- **Open details:** Whether these are the last five jobs offered, accepted, or otherwise counted, and whether an accepted job resets the sequence, have not been specified.

## KR-ABC-004 — Fleet Customer credit hold

- **Statement:** A Fleet Customer with credit on hold cannot be serviced.
- **Knowledge type:** `business_rule`.
- **Scope:** Company ABC roadside assistance customer eligibility.
- **Validation status:** `confirmed` (approved by the Credit and Collections Manager on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Lifecycle status:** `active`.
- **Revision:** `R2`.
- **Revision nature:** `substantive`.
- **Effective from / to:** 2026-12-01 / `unknown`.
- **Validated by / at:** Credit and Collections Manager, Company ABC / 2026-11-26.
- **Source:** `SRC-ABC-006`; original basis `SRC-ABC-001`.
- **Conditions:**
  - Credit status is checked at intake, after the customer and unit are identified (`KR-ABC-010`) and before the provider search is run.
  - If the customer is on credit hold, the request is not dispatched. The intake agent tells the driver and notifies the Fleet Customer's fleet contact.
  - Only the Credit and Collections Manager may approve an override. An override releases one request only, and only when the driver is waiting in an unsafe location. The approver's name and the time are recorded on the request.

### Revision history

#### KR-ABC-004@R1
- **Statement:** A Fleet Customer with credit on hold cannot be serviced.
- **Validation status:** `confirmed` as BA-provided baseline; not independently verified against an official policy artifact.
- **Lifecycle status:** `superseded`.
- **Superseded by:** `KR-ABC-004@R2`.
- **Revision:** `R1`.
- **Validated by / at:** BA-provided context / 2026-11-25.
- **Source:** `SRC-ABC-001`.
- **Open details:** The timing of the credit check and any authorized override process had not been specified.

## KR-ABC-005 — Vehicle not present on technician arrival

- **Statement:** If the technician arrives at the reported location and the vehicle is not there, a fee is charged to the Fleet Customer.
- **Knowledge type:** `business_rule`.
- **Scope:** Company ABC roadside assistance service execution and customer charging.
- **Validation status:** `confirmed` (approved by the Billing Manager on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Lifecycle status:** `active`.
- **Revision:** `R2`.
- **Revision nature:** `substantive`.
- **Effective from / to:** 2026-12-01 / `unknown`.
- **Validated by / at:** Billing Manager, Company ABC / 2026-11-26.
- **Source:** `SRC-ABC-006`; original basis `SRC-ABC-001`.
- **Conditions:**
  - The fee is a flat USD 150 "dry-run fee".
  - Evidence required: the technician sets the job status to "arrived" from within 0.25 miles of the reported location, and uploads a time-stamped photo of the location.
  - Before the fee is applied, the dispatcher tries to contact the driver (where a phone number is on the request) or the Fleet Customer's fleet contact.
  - The fee is waived if the reported location was entered incorrectly by Company ABC.

### Revision history

#### KR-ABC-005@R1
- **Statement:** If the technician arrives at the reported location and the vehicle is not there, a fee is charged to the Fleet Customer.
- **Validation status:** `confirmed` as BA-provided baseline; not independently verified against an official policy artifact.
- **Lifecycle status:** `superseded`.
- **Superseded by:** `KR-ABC-005@R2`.
- **Revision:** `R1`.
- **Validated by / at:** BA-provided context / 2026-11-25.
- **Source:** `SRC-ABC-001`.
- **Open details:** Fee amount, evidence required, charging process, and exceptions had not been specified.

## KR-ABC-006 — Closest eligible provider contacted first

- **Statement:** When multiple providers meet the eligibility conditions, Company ABC contacts the provider with the shortest estimated driving time to the vehicle location first. If that provider rejects the job, Company ABC proceeds to the next closest eligible provider.
- **Knowledge type:** `business_rule`.
- **Scope:** Company ABC roadside assistance provider selection.
- **Validation status:** `confirmed` as BA-provided baseline; kept unchanged by the Dispatch Operations Manager on 2026-11-26 (impact review VR-004: complementary to `KR-ABC-007`).
- **Lifecycle status:** `active`.
- **Revision:** `R1`.
- **Effective from / to:** `unknown` / `unknown`.
- **Validated by / at:** BA-provided context / 2026-11-25.
- **Source:** `SRC-ABC-002`.
- **Conditions:** Eligibility is evaluated before closest-first ordering. Other provider prioritization mechanisms are intentionally excluded from this demo. The no-response path is defined in `KR-ABC-007`.

## KR-ABC-007 — Provider response timeout

- **Statement:** If a provider neither accepts nor declines a job offer within 15 minutes, Company ABC attempts the next closest eligible provider. The first provider's offer is withdrawn at that point, and a late acceptance cannot be taken.
- **Knowledge type:** `business_rule`.
- **Scope:** Company ABC roadside assistance provider selection and dispatch.
- **Validation status:** `confirmed` (approved by the Dispatch Operations Manager on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Lifecycle status:** `active`.
- **Revision:** `R2`.
- **Revision nature:** `substantive`.
- **Effective from / to:** 2026-12-01 / `unknown`.
- **Validated by / at:** Dispatch Operations Manager, Company ABC / 2026-11-26.
- **Source:** `SRC-ABC-006`; earlier basis `SRC-ABC-003`.
- **Conditions:**
  - A timeout counts as a decline for the rejection-history rule (`KR-ABC-003`). The next provider is chosen by closest-first order among eligible providers (`KR-ABC-006@R1`).
  - The 15 minutes apply to every service type.
  - If no eligible provider remains (none was eligible, or every eligible provider declined or timed out), the request is escalated to the dispatch supervisor. The supervisor contacts the Fleet Customer's fleet contact to agree the next step: run a new search later, or the customer arranges its own service. The eligibility rules, including the two-driving-hour limit, are not relaxed.
- **Related knowledge:** `KR-ABC-006@R1`, `KR-ABC-003@R3`, `DEC-ABC-001@R2`.

### Revision history

#### KR-ABC-007@R1
- **Statement:** If a provider neither accepts nor declines a job offer within 15 minutes, Company ABC attempts the next closest eligible provider. The first provider's offer is withdrawn at that point, and a late acceptance cannot be taken.
- **Validation status:** `confirmed` (approved by the BA in the 2026-11-25 session via VR-002; not independently verified against an official policy artifact).
- **Lifecycle status:** `superseded`.
- **Superseded by:** `KR-ABC-007@R2`.
- **Revision:** `R1`.
- **Validated by / at:** BA (session user; name not stated) / 2026-11-25.
- **Source:** `SRC-ABC-003` (approval of `VR-002`).
- **Open details:** Whether 15 minutes applies to every service type, and what happens when no eligible provider remains, had not been specified.

## KR-ABC-008 — Customer A: driver phone number required for dispatch

- **Statement:** For Fleet Customer A (`FC-001`), the driver's phone number is required so that any request for assistance can be dispatched to a provider.
- **Knowledge type:** `business_rule`.
- **Scope:** Fleet Customer A (`FC-001`) only. Company ABC roadside assistance intake and dispatch. This rule must not be applied to any other customer.
- **Validation status:** `confirmed` (approved by the Customer Account Manager for FC-001 on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Lifecycle status:** `active`.
- **Revision:** `R2`.
- **Revision nature:** `substantive`.
- **Effective from / to:** 2026-12-01 / `unknown`.
- **Validated by / at:** Customer Account Manager, Fleet Customer A (FC-001) / 2026-11-26.
- **Source:** `SRC-ABC-006`; earlier basis `SRC-ABC-004`.
- **Conditions:**
  - The intake agent captures the number during the call, before the request is submitted for provider search. It must be a 10-digit phone number.
  - If the driver cannot give a number, the agent contacts Customer A's fleet contact to obtain a number where the driver can be reached. The request stays on hold and is not dispatched until a number is recorded.
  - No override is allowed.

### Revision history

#### KR-ABC-008@R1
- **Statement:** For customer A, the driver's phone number is required so that any request for assistance can be dispatched to a provider.
- **Validation status:** `confirmed` (added on the BA's instruction in the 2026-11-25 session via VR-007; no approver was named, which was a governance gap, see VR-007).
- **Lifecycle status:** `superseded`.
- **Superseded by:** `KR-ABC-008@R2`.
- **Revision:** `R1`.
- **Validated by / at:** BA (session user; name not stated) / 2026-11-25.
- **Source:** `SRC-ABC-004` (approval of `VR-007`).
- **Open details:** Customer A's identifier and type, the capture point, what happens if the driver cannot give a number, and any format validation or override had not been specified.

## KR-ABC-010 — Customer and unit identification before provider search

- **Statement:** A roadside assistance request must be linked to a Fleet Customer account and to a unit registered on that account before the provider search is run.
- **Knowledge type:** `business_rule`.
- **Scope:** Company ABC roadside assistance intake (all Fleet Customers).
- **Validation status:** `confirmed` (approved by the Customer Service Manager on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Lifecycle status:** `active`.
- **Revision:** `R1`.
- **Revision nature:** `substantive` (new item).
- **Effective from / to:** 2026-12-01 / `unknown`.
- **Validated by / at:** Customer Service Manager, Company ABC / 2026-11-26.
- **Source:** `SRC-ABC-006`.
- **Conditions:**
  - The driver gives the Fleet Customer's account number (or company name) and the unit number. The intake agent checks that the unit is on the account's registered asset list.
  - If the unit is not found, the agent contacts the Fleet Customer's fleet contact to confirm it. The request is not dispatched until the unit is confirmed.
  - Intake order: identify the customer and unit (this rule), check credit status (`KR-ABC-004`), apply customer-specific contact rules (such as `KR-ABC-008`), then run the provider search.

## KR-ABC-011 — Customer B: driver phone number optional for dispatch

- **Statement:** For Customer B dispatches, the driver's phone number is optional.
- **Knowledge type:** `business_rule`.
- **Scope:** Customer B only; dispatch. Customer B's identifier and customer type have not been stated (OQ-013). This rule must not be applied to any other customer.
- **Validation status:** `confirmed` (approved by John Doe, Dispatch Manager, in a requirements gathering session on 2026-11-26, as reported by the BA; VR-010; evidence `SRC-ABC-007`).
- **Lifecycle status:** `active`.
- **Revision:** `R1`.
- **Revision nature:** `substantive` (new item).
- **Effective from / to:** `unknown` / `unknown`.
- **Validated by / at:** John Doe, Dispatch Manager / 2026-11-26.
- **Source:** `SRC-ABC-007`.
- **Open details:** Whether the intake agent still asks for the number, any format for a number that is given, whether another way to reach the driver is needed when none is given, and any conditions or exceptions have not been specified (OQ-014).

## Revision convention

When an approved change creates a new revision, the new revision becomes the current record under the rule's heading, and the prior revision is kept beneath it under **Revision history** with lifecycle status `superseded`. Nothing is deleted. See `.claude/skills/knowledge-governance/SKILL.md`.

## Governance note

For R1 baseline items, `confirmed` means included in the BA-provided baseline for this evaluation dataset. Revisions approved on 2026-11-26 rest on `SRC-ABC-006`, a **fictional demo supplement**: the approver roles and the workshop are invented, consistent answers created for demonstration. None of this is verified against Company ABC's real policies, and it must not be presented as real Company ABC policy.
