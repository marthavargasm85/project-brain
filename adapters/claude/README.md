# Claude Code Adapter

This folder documents the Claude Code implementation boundary. The portable specifications remain under `core/`.

For a runnable Claude Code workspace, the adapter files are placed at the workspace root as:
- `CLAUDE.md`
- `.claude/agents/`
- `.claude/skills/`

Claude Code-specific frontmatter, tool allowlists, slash-command skill packaging, and subagent invocation belong to this adapter. Do not move Claude Code-specific syntax into `core/` contracts.

The current demo package is already laid out as a runnable Claude Code workspace. This directory is an architectural marker for future packaging/install automation.

## Acceptance runner
`run-acceptance.sh`, `summarize-run.js` and `acceptance-prompts/` run `tests/acceptance-tests.md` headlessly via the Claude Code CLI. They are adapter-specific; the test definitions in `tests/` stay platform-independent. A prompt with a sibling `<id>.seed` file starts from the state directory it names (for example `tests/fixtures/seeds/governance-1.2.1`), so a targeted test can run alone without repeating earlier tests.
