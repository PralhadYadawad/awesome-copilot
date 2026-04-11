---
name: vibecheqq-pr
description: Analyze only the files changed in the current git branch to enforce quality on new code.
---

# /vibecheqq-pr

Review only **git-changed files** — ideal as a pre-commit quality gate.

## Instructions

1. Determine the workspace root
2. Run `git diff --name-only HEAD` (or `git diff --name-only main..HEAD`) to get changed files
3. For each changed file with a supported extension:
   - Use the `vibecheqq_file` MCP tool
   - Collect violations
4. Present a summary:
   - Total files checked
   - Files passing (score >= 85) vs failing
   - Top violations across all changed files
5. Flag any **critical or high** violations as blockers
