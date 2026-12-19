#!/usr/bin/env bash
# PostToolUse hook: format files Claude creates or edits with the project's Prettier config.
set -euo pipefail

file_path=$(jq -r '.tool_input.file_path // empty')

case "$file_path" in
  *.astro | *.ts | *.md | *.json) ;;
  *) exit 0 ;;
esac

[ -f "$file_path" ] || exit 0

cd "${CLAUDE_PROJECT_DIR:-.}"
pnpm exec prettier --write --log-level warn "$file_path"
