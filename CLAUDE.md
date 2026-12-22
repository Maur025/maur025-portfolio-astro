# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

`AGENTS.md` is the main source of truth: commands, architecture and conventions live there and are shared with other agents. Add project guidance to that file; keep here only what is specific to Claude Code.

@AGENTS.md

## Claude Code specifics

- A PostToolUse hook (`.claude/hooks/format-on-write.sh`) runs Prettier on `.astro`, `.ts`, `.md` and `.json` files after `Edit` or `Write`. No need to format them by hand; files changed through the shell are not covered.
- Run `pnpm dev --background` to start the dev server; do not leave it in the foreground.
- Save Playwright screenshots in `.playwright-screenshots/`.
- The `impeccable` skill and its subagents are installed in `.claude/`, for UI design work.
