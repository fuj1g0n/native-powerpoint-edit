# Repository instructions

## Scope

Write repository content in English. Keep skills and docs minimal, concrete, and high-density. Keep `skills/native-powerpoint-edit/` portable across adopter repositories.

## Package layout

- `plugin.json`: root Agent Plugins 1.0 manifest.
- `.claude-plugin/plugin.json`: Claude Code plugin manifest (must match `plugin.json` metadata).
- `.github/plugin/marketplace.json`: self-hosted GitHub Copilot marketplace manifest.
- `.claude-plugin/marketplace.json`: self-hosted Claude Code marketplace manifest (must match `.github/plugin/marketplace.json`).
- `.agents/plugins/marketplace.json`: self-hosted OpenAI Codex marketplace manifest.
- `skills/native-powerpoint-edit/SKILL.md`: skill entry point.

Do not add `apm.yml` or introduce APM. Keep the skill script-free unless a failure meets the promotion rule in [docs/design.md](docs/design.md).

## Public repository hygiene

Never commit credentials, tenant hostnames, internal URLs, personal paths, private deck content, or session-specific empirical measurements.

## Validation

Use the toolchain declared in [`mise.toml`](mise.toml) and pinned in `mise.lock`. Run these checks before opening a PR:

1. `git diff --check`
2. `mise run audit` to verify parity across `plugin.json`, `.claude-plugin/plugin.json`, `.github/plugin/marketplace.json`, `.claude-plugin/marketplace.json`, and `.agents/plugins/marketplace.json`, plus `skills/*/SKILL.md` frontmatter.
3. `node scripts/test-plugin-install.mjs <copilot|claude|codex>` for each CLI installed locally. GitHub Actions runs this unauthenticated matrix across GitHub Copilot CLI, Claude Code CLI, and OpenAI Codex CLI.
4. Scan diffs for private data, tenant references, or session-specific numbers.
