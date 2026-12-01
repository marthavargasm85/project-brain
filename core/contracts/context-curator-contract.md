# Component Contract — Context Curator

**Version:** 1.3.0-demo  
**Definition:** `.claude/agents/context-curator.md` is the single, complete definition of this component.

## Purpose
Retrieve and prepare the smallest relevant, trustworthy context package for a BA task. Never decide business truth and never modify knowledge.

## Why this file is short
Until 1.2.1 this contract and the agent file held two near-identical copies of the same rules, and the test runs never read the contract. Since 1.3.0 the rules live only in the agent file, so they cannot drift apart. If the framework is ported to another platform, copy the agent file's rules into that platform's equivalent.

## Revision history

| Version | Change |
|---|---|
| 1.0.0-demo | Baseline. |
| 1.1.0-demo | Reports items flagged for impact review as potentially outdated. Uses canonical classifications and dependency statuses. |
| 1.2.1-demo | Other customers' knowledge is marked not authoritative and offered only as excluded, comparative, or contextual. |
| 1.3.0-demo | Merged into `.claude/agents/context-curator.md`. The four rules the agent lacked were moved there: no indiscriminate loading, transcript statements are not approved policy, unknown scope means applicability cannot be determined, and retrieval limitations are reported. This file now holds only the purpose and a pointer. |
