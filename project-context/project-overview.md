# Project Overview

**Project ID:** PRJ-ABC-ROADSIDE-DEMO  
**Project name:** Company ABC Roadside Assistance Management  
**Status:** Anonymized project context for Project Brain evaluation  
**Domain:** Commercial fleet roadside assistance  
**Framework scope:** Business Analyst  
**Last reviewed:** 2026-11-27

## Purpose

Company ABC coordinates roadside assistance for Fleet Customers whose assets require support while on the road. The project context describes the business process for receiving driver requests, selecting eligible repair-shop providers, dispatching accepted work, and tracking service progress.

## Business context

Fleet Customers own or operate assets (also called units or vehicles), including trucks, trailers, vans, and other vehicle types. When a driver requests assistance—for example, for a flat tire, towing, or brake issues—Company ABC contacts repair shops in its provider network.

A provider must be close enough to the vehicle and support the requested service. Eligible providers are contacted in estimated driving-time order, closest first. If a provider rejects the job, Company ABC proceeds to the next closest eligible provider. Once a provider accepts, the work is dispatched. Providers can then send status updates as the work progresses.

## Business objectives represented in this context

- Connect drivers who need roadside assistance with suitable repair-shop providers.
- Select providers that meet the defined travel-time, service-capability, and rejection-history conditions.
- Contact eligible providers in closest-first order and continue after a rejection.
- Track provider-reported progress through service completion.
- Apply Fleet Customer eligibility and service-fee rules.

## Scope represented

- Fleet Customers, drivers, assets/units, service requests, providers/repair shops, technicians, dispatches, and job statuses.
- Provider eligibility and closest-first selection.
- Provider acceptance/rejection and status updates.
- Customer credit-hold restriction and vehicle-not-present fee trigger.

## Out of scope for this demo

- Additional provider ranking mechanisms beyond closest estimated driving time.
- Integrations or route-optimization algorithms. The routing service and the Provider Management System are named only as business dependencies.
- Payment processing details and pricing beyond the dry-run fee in `KR-ABC-005`.
- Service-level agreements and exception policies beyond those recorded in the business rules.

## Source and authority note

The business context and sample rules were supplied by the BA using anonymized information from Company ABC. Company ABC is an anonymized name. The source register records what was provided, but this package does not independently verify the information against approved company policies, contracts, or system documentation. Do not present invented examples or unresolved questions as confirmed Company ABC policy.

## Demo data note

Any identifiers such as `FC-001`, `ASSET-001`, `PROV-001`, and example work items introduced in this package are synthetic placeholders, not real customer, asset, provider, or transaction records.

## Demo supplement (2026-11-27)

On the BA's instruction, the open questions and open rule details were answered with invented, consistent answers (`SRC-ABC-006`, a fictional dispatch policy workshop on 2026-11-26 with fictional approver roles). They make the dataset complete for demonstration. They are not Company ABC policy. Customer A is Fleet Customer `FC-001`.
