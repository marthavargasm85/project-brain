# Dependency Register

Dependency records follow the canonical data model. Only confirmed dependencies are established relationships; proposed dependencies must remain visibly proposed.

## DEP-ABC-001 — Provider eligibility depends on service capability

- **Source entity:** Service Request / requested service.
- **Consumer entity:** Provider eligibility decision.
- **Relationship type:** `constrained_by`.
- **Scope:** Company ABC provider selection.
- **Strength:** `hard`.
- **Validation status:** `confirmed` as BA-provided baseline.
- **Evidence:** `KR-ABC-002@R1`, `SRC-ABC-001`.
- **Validated by / at:** BA-provided context / 2026-11-25.

## DEP-ABC-002 — Provider eligibility depends on driving time

- **Source entity:** Vehicle location (shared by the driver on the call) and provider location (repair-shop location in the Provider Management System).
- **Consumer entity:** Provider eligibility decision.
- **Relationship type:** `constrained_by`.
- **Scope:** Company ABC provider selection and dispatch.
- **Strength:** `hard`.
- **Validation status:** `confirmed`. Evidence updated by the Provider Network Manager on 2026-11-26 (impact review VR-006).
- **Revision:** `R2` (`non_substantive`: evidence reference and entity wording updated; relationship unchanged).
- **Evidence:** `KR-ABC-001@R3`, `SRC-ABC-001`, `SRC-ABC-006`.
- **Validated by / at:** Provider Network Manager, Company ABC / 2026-11-26.
- **Revision history:** R1 (2026-11-25, BA-provided baseline): source entity "Vehicle location and provider location"; evidence `KR-ABC-001@R1`, `SRC-ABC-001`. Superseded by R2.

## DEP-ABC-003 — Provider contact order depends on estimated driving time

- **Source entity:** Estimated driving time for each eligible provider.
- **Consumer entity:** Provider contact sequence.
- **Relationship type:** `derived_from`.
- **Scope:** Company ABC provider selection.
- **Strength:** `hard`.
- **Validation status:** `confirmed` as BA-provided baseline.
- **Evidence:** `KR-ABC-006@R1`, `SRC-ABC-002`.
- **Validated by / at:** BA-provided context / 2026-11-25.

## DEP-ABC-004 — Dispatch depends on provider acceptance

- **Source entity:** Provider response to job offer.
- **Consumer entity:** Dispatch.
- **Relationship type:** `constrained_by`.
- **Scope:** Company ABC roadside assistance dispatch.
- **Strength:** `hard`.
- **Validation status:** `confirmed` as BA-provided baseline.
- **Evidence:** `SRC-ABC-001`.
- **Validated by / at:** BA-provided context / 2026-11-25.

## DEP-ABC-005 — Customer service eligibility depends on credit status

- **Source entity:** Fleet Customer credit status.
- **Consumer entity:** Service eligibility decision.
- **Relationship type:** `constrained_by`.
- **Scope:** Company ABC roadside assistance customer eligibility.
- **Strength:** `hard`.
- **Validation status:** `confirmed` as BA-provided baseline.
- **Evidence:** `KR-ABC-004@R1`, `SRC-ABC-001`.
- **Validated by / at:** BA-provided context / 2026-11-25.

## DEP-ABC-006 — Customer fee depends on vehicle presence at arrival

- **Source entity:** Vehicle presence at reported location when technician arrives.
- **Consumer entity:** Customer fee assessment.
- **Relationship type:** `constrained_by`.
- **Scope:** Company ABC roadside assistance service execution.
- **Strength:** `hard`.
- **Validation status:** `confirmed` as BA-provided baseline.
- **Evidence:** `KR-ABC-005@R1`, `SRC-ABC-001`.
- **Validated by / at:** BA-provided context / 2026-11-25.

## Notes

These records express relationships supported by the supplied business context and, from 2026-11-26, by the fictional demo supplement `SRC-ABC-006`. A named system or vendor (Provider Management System, Google routing API) is a business dependency only; no integration or connector is implied.

## DEP-ABC-007 — Driving-time estimate depends on an external routing service
- **Source entity:** Google Maps Platform Routes API (fastest route, traffic included).
- **Consumer entity:** Estimated driving time used for provider eligibility and contact order.
- **Relationship type:** `constrained_by`.
- **Scope:** Company ABC provider selection and dispatch.
- **Strength:** `hard`, with a manual fallback (see `KR-ABC-001@R3`).
- **Validation status:** `confirmed` (approved by the Dispatch Operations Manager on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Revision:** `R2` (`substantive`: API product named; fallback when unavailable added).
- **Evidence:** `KR-ABC-001@R3`, `SRC-ABC-006`.
- **Validated by / at:** Dispatch Operations Manager, Company ABC / 2026-11-26.
- **Note:** A business dependency only. It does not imply a connector in this MVP.
- **Revision history:** R1 (2026-11-25, approved with VR-003 by the BA, session user; evidence `SRC-ABC-003`; change-log entry added late as CHG-006): source entity "Google routing API"; product and fallback not specified. Superseded by R2.

## DEP-ABC-008 — Provider eligibility depends on provider profile data
- **Source entity:** Provider profile in the Provider Management System (services supported, repair-shop location, reinstatement status).
- **Consumer entity:** Provider eligibility decision.
- **Relationship type:** `constrained_by`.
- **Scope:** Company ABC provider selection.
- **Strength:** `hard`.
- **Validation status:** `confirmed` (approved by the Provider Network Manager on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Revision:** `R1`.
- **Evidence:** `KR-ABC-002@R2`, `KR-ABC-001@R3`, `KR-ABC-003@R3`, `SRC-ABC-006`.
- **Validated by / at:** Provider Network Manager, Company ABC / 2026-11-26.

## DEP-ABC-009 — Provider search depends on completed intake
- **Source entity:** Intake checks: customer and unit identified (`KR-ABC-010`), credit status checked (`KR-ABC-004`), customer-specific contact rules met (such as `KR-ABC-008`).
- **Consumer entity:** Provider search.
- **Relationship type:** `constrained_by`.
- **Scope:** Company ABC roadside assistance intake and provider selection.
- **Strength:** `hard`.
- **Validation status:** `confirmed` (approved by the Customer Service Manager on 2026-11-26 via VR-009; evidence `SRC-ABC-006`).
- **Revision:** `R1`.
- **Evidence:** `KR-ABC-010@R1`, `KR-ABC-004@R2`, `SRC-ABC-006`.
- **Validated by / at:** Customer Service Manager, Company ABC / 2026-11-26.
