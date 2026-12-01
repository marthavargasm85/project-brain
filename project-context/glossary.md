# Glossary

| Term | Definition | Source/status |
|---|---|---|
| Fleet Customer | A customer that owns or operates assets requiring roadside assistance. | BA-provided context; `SRC-ABC-001` |
| Asset / Unit / Vehicle | A vehicle or other fleet asset that may require roadside assistance; examples include trucks, trailers, and vans. | BA-provided context; `SRC-ABC-001` |
| Driver | Person operating the asset who contacts Company ABC to request assistance. | BA-provided context; `SRC-ABC-001` |
| Roadside assistance request / Service Request | A request for support for an asset, such as a flat tire, towing, or brake issue. | BA-provided context; `SRC-ABC-001` |
| Provider / Repair Shop | A business in Company ABC's provider network that may perform roadside assistance work. | BA-provided context; `SRC-ABC-001` |
| Service capability | A service or combination of services a provider supports, such as tire service or towing. | BA-provided context; `SRC-ABC-001` |
| Provider eligibility | Whether a provider meets the conditions required to be considered for a job. | Derived summary of `KR-ABC-001@R3`, `KR-ABC-002@R2`, `KR-ABC-003@R3` |
| Driving time | Estimated time to drive from the provider to the vehicle location. | BA-provided context; `SRC-ABC-001` / `SRC-ABC-002` |
| Dispatch | Assignment/sending of accepted work to a provider. | BA-provided context; `SRC-ABC-001` |
| Technician | Person sent by a provider to the vehicle location to perform the requested work. | BA-provided context; `SRC-ABC-001` |
| Job status | A reported stage of service progress, such as technician en route, arrived, work in progress, or work completed. | BA-provided context; `SRC-ABC-001` |
| Credit hold | A Fleet Customer financial status that makes the customer ineligible for service under the supplied rule. | BA-provided context; `SRC-ABC-001` |
| Vehicle not present | Condition in which the technician arrives at the reported location but the vehicle is not there. | BA-provided context; `SRC-ABC-001` |
| Fleet Customer A | Fleet Customer `FC-001`, which has a customer-specific driver-contact rule (`KR-ABC-008`). | `SRC-ABC-006` (fictional demo supplement) |
| Fleet contact | The person at a Fleet Customer whom Company ABC contacts about a request (missing data, credit hold, escalation). | `SRC-ABC-006` (fictional demo supplement) |
| Provider Management System (PMS) | Company ABC's record of provider profiles: services supported, repair-shop location, and reinstatement status. | `SRC-ABC-006` (fictional demo supplement) |
| Reinstatement | Provider Network team action that makes a provider eligible again after five consecutive declines, and resets its count. | `KR-ABC-003@R3` |
| Dry-run fee | The flat USD 150 fee charged when the vehicle is not present on technician arrival. | `KR-ABC-005@R2` |
| Intake | The call stage before provider search: identify customer and unit, check credit, capture contact data. | `KR-ABC-010@R1` |
