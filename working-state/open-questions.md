# Open Questions

OQ-001 to OQ-012 are answered (2026-11-27). OQ-013 and OQ-014 (raised on 2026-11-27 with VR-010) and OQ-015 to OQ-018 (raised on 2026-11-27 for WI-REQ-002) are open. OQ-004, OQ-005, OQ-006, OQ-008 and OQ-012 were answered by `SRC-ABC-006`, a fictional demo supplement.

### OQ-001 — Driving-time calculation source
- **Question:** What source or service provides estimated driving time between the provider and vehicle location?
- **Why it matters:** The two-hour eligibility threshold and closest-first ordering depend on a consistent driving-time estimate.
- **Related requirement/rule:** `KR-ABC-001@R1`, `KR-ABC-006@R1`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** Google API, fastest route (VR-003 approved; `KR-ABC-001@R2`; `SRC-ABC-003`), 2026-11-25.

### OQ-002 — Time at which driving time is evaluated
- **Question:** Is estimated driving time evaluated when the provider list is created, immediately before each provider is contacted, or at another point?
- **Why it matters:** Travel estimates can change; the evaluation point may affect eligibility and contact order.
- **Related requirement/rule:** `KR-ABC-001@R1`, `KR-ABC-006@R1`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** Driving time includes traffic and is evaluated at the moment the provider search is run (VR-003 approved; `KR-ABC-001@R2`; `SRC-ABC-003`), 2026-11-25.

### OQ-003 — Meaning of the last five rejected jobs
- **Question:** Which jobs count toward the provider's last five: all jobs offered, only jobs responded to, or another defined set? Does an accepted job reset the rejection sequence?
- **Why it matters:** The provider eligibility rule cannot be implemented consistently without defining the counted events and sequence.
- **Related requirement/rule:** `KR-ABC-003@R1`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** Last five consecutive attempts, any customer, all declined; timeout counts as a decline; an accepted job resets the sequence (VR-001 approved; `KR-ABC-003@R2`; `SRC-ABC-003`), 2026-11-25.

### OQ-004 — Provider service capability source
- **Question:** Where is the authoritative list of services supported by each provider maintained, and how is it kept current?
- **Why it matters:** Provider eligibility depends on matching requested service(s) to provider capabilities.
- **Related requirement/rule:** `KR-ABC-002@R1`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** Provider profile in the Provider Management System, maintained by the Provider Network team; changes verified before they take effect; annual review (VR-009; `KR-ABC-002@R2`; `SRC-ABC-006`, fictional demo supplement), 2026-11-26.

### OQ-005 — Credit-hold check timing and override
- **Question:** At what point is Fleet Customer credit status checked, and is any authorized exception or override permitted?
- **Why it matters:** The rule blocks service for customers on credit hold, but the operational control point is not defined.
- **Related requirement/rule:** `KR-ABC-004@R1`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** Checked at intake after customer and unit identification, before the provider search; one-request override by the Credit and Collections Manager only when the driver is in an unsafe location (VR-009; `KR-ABC-004@R2`; `SRC-ABC-006`), 2026-11-26.

### OQ-006 — Vehicle-not-present fee details
- **Question:** What is the fee amount, how is the vehicle's absence evidenced, and are there exceptions?
- **Why it matters:** The trigger is known, but the amount and charging procedure are not.
- **Related requirement/rule:** `KR-ABC-005@R1`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** Flat USD 150 dry-run fee; arrival within 0.25 miles plus a time-stamped photo; contact attempt before charging; waived when Company ABC entered the location incorrectly (VR-009; `KR-ABC-005@R2`; `SRC-ABC-006`), 2026-11-26.

### OQ-007 — Provider response timeout
- **Question:** How long does Company ABC wait for a provider to accept or reject a job before moving to another eligible provider?
- **Why it matters:** The sequence after an explicit rejection is known, but behavior when a provider does not respond is not specified.
- **Related requirement/rule:** `KR-ABC-006@R1`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** 15 minutes, then the next closest eligible provider is attempted; late acceptance is not taken (VR-002 approved; `KR-ABC-007@R1`; `SRC-ABC-003`), 2026-11-25.

### OQ-008 — Customer and asset scope of a service request
- **Question:** What identifiers and validation steps are required to associate a driver, asset, and roadside assistance request with the correct Fleet Customer?
- **Why it matters:** Customer eligibility and asset context depend on identifying the correct customer and unit.
- **Related requirement/rule:** `KR-ABC-004@R1` and overall process context.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** Driver gives the account number (or company name) and unit number; the agent checks the unit against the account asset list; unknown units are confirmed with the fleet contact before dispatch (VR-009; `KR-ABC-010@R1`; `SRC-ABC-006`), 2026-11-26.

### OQ-009 — Source of the provider's location
- **Question:** The BA stated that provider and vehicle locations are provided when the customer calls. The customer can give the vehicle location. Where does each provider's location come from (provider master data, provider-reported, other)?
- **Why it matters:** Driving time cannot be computed without both endpoints, and the rule depends on a consistent provider location.
- **Related requirement/rule:** `KR-ABC-001@R1`, `VR-003`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** Vehicle location: shared by the driver on the call. Provider location: stored in the system as the physical location of the repair shop (VR-003 approved; `KR-ABC-001@R2`; `SRC-ABC-003`), 2026-11-25.

### OQ-010 — Treatment of no-response timeouts in rejection history
- **Question:** Does an offer that times out after 15 minutes count as a "decline" for the five-consecutive-attempts rule, or does it break the sequence?
- **Why it matters:** It changes which providers become ineligible under `KR-ABC-003`.
- **Related requirement/rule:** `KR-ABC-003@R1`, `VR-001`, `VR-002`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** A 15-minute timeout counts as a decline (VR-001 and VR-002 approved; `KR-ABC-003@R2`, `KR-ABC-007@R1`; `SRC-ABC-003`), 2026-11-25.

### OQ-011 — What "a different provider" means after a timeout
- **Question:** Is the next provider the next closest eligible one, and is the first provider's offer withdrawn at 15 minutes (or can it still accept)?
- **Why it matters:** Late acceptances could create duplicate dispatches. The closest-first order may not be preserved.
- **Related requirement/rule:** `KR-ABC-006@R1`, `DEC-ABC-001@R1`, `VR-002`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** "Different provider" is the next closest eligible provider; the first offer is withdrawn and a late acceptance cannot be taken (VR-002 approved; `KR-ABC-007@R1`; `SRC-ABC-003`), 2026-11-25.


### OQ-012 — Identity and type of customer A
- **Question:** Who is customer A, and is it the Fleet Customer in WI-REQ-001? Where and when is the driver's phone number captured, and what happens if the driver cannot provide one?
- **Why it matters:** `KR-ABC-008` is customer-specific. It applies to WI-REQ-001 only if customer A is the analysed customer. Without a capture point and failure handling, the rule cannot be turned into a requirement.
- **Related requirement/rule:** `KR-ABC-008@R1`, `VR-007`.
- **Owner/validator:** Not specified.
- **Status:** `answered`.
- **Answer source and date:** Customer A is Fleet Customer FC-001 and is the analysed customer for WI-REQ-001. Customer A: number captured at intake, 10 digits, fleet contact asked if missing, request held, no override. (VR-009; `KR-ABC-008@R2`; `SRC-ABC-006`), 2026-11-26.

### OQ-013 — Identity and type of Customer B
- **Question:** Who is Customer B (account identifier and customer type)? Is it a Fleet Customer?
- **Why it matters:** A customer-specific rule needs an unambiguous scope.
- **Related requirement/rule:** `KR-ABC-011@R1`, `VR-010` (approved; the approval did not answer this question). Also WI-REQ-002.
- **Owner/validator:** Not specified.
- **Status:** `open`.
- **Answer source and date:** —

### OQ-014 — Handling of the optional driver phone number for Customer B
- **Question:** Should the intake agent still ask for the number? If one is given, must it meet a format (such as 10 digits)? If none is given, is a fleet contact or another way to reach the driver needed? Are there conditions or exceptions, such as particular service types, under which the number is required?
- **Why it matters:** "Optional" says that a number is not mandatory, but not how intake and dispatch behave. `KR-ABC-008@R2` answers these points for Customer A only, and its answers must not be carried over to Customer B.
- **Related requirement/rule:** `KR-ABC-011@R1`, `VR-010` (approved; the approval did not answer this question).
- **Owner/validator:** Not specified.
- **Status:** `open`.
- **Answer source and date:** —

### OQ-015 — Submission behaviour without a phone number (WI-REQ-002)
- **Question:** What does "submit" mean (system, mandatory fields, validation)? Does anything there require a phone number today? Are "doesn't have" and "doesn't want to give" handled the same way, must the reason be recorded, and can a number be added later? Do any privacy, consent or caller ID rules apply (may caller ID be recorded or used when the driver declines)? The glossary's "Intake" entry includes "capture contact data" without naming a phone number: what contact data does it mean for Customer B?
- **Why it matters:** Acceptance criteria cannot be written or tested without the submission behaviour.
- **Related requirement/rule:** WI-REQ-002, `VR-011`.
- **Owner/validator:** Not specified (suggested: intake team lead).
- **Status:** `open`.
- **Answer source and date:** —

### OQ-016 — Other intake checks for Customer B (WI-REQ-002)
- **Question:** Does the requirement remove only the phone number as a blocker, with all other applicable intake checks unchanged?
- **Why it matters:** Reading "must still be able to submit" as unconditional could bypass identification or credit checks, if they apply to Customer B.
- **Related requirement/rule:** WI-REQ-002, `KR-ABC-010@R1`, `KR-ABC-004@R2`, `DEP-ABC-009`, `VR-011`.
- **Owner/validator:** Not specified.
- **Status:** `open`.
- **Answer source and date:** —

### OQ-017 — Reaching a Customer B driver after the call (WI-REQ-002)
- **Question:** With no driver number, does any later step need to reach the driver (dropped call, unclear location, outcome notices, updates, provider or technician arrival, contact before a fee)? If so, by what other route?
- **Why it matters:** The search can run while a later step has no way to reach anyone.
- **Related requirement/rule:** WI-REQ-002, `KR-ABC-005@R2`, `KR-ABC-004@R2`, `KR-ABC-007@R2`. Overlaps the alternative-contact part of OQ-014.
- **Owner/validator:** Not specified.
- **Status:** `open`.
- **Answer source and date:** —

### OQ-018 — Target date for the Customer B behaviour (WI-REQ-002)
- **Question:** From what date must the behaviour apply? If before 2026-12-01, which intake and search rules govern until then?
- **Why it matters:** Several related rules are effective from 2026-12-01. The effective date of `KR-ABC-011@R1` is `unknown`.
- **Related requirement/rule:** WI-REQ-002, `KR-ABC-011@R1`, `VR-011`.
- **Owner/validator:** Not specified.
- **Status:** `open`.
- **Answer source and date:** —
