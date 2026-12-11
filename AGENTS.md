# Repository instructions

## Scope

Write repository content in English. Keep skills and docs minimal, concrete, and high-density. Keep `skills/native-powerpoint-edit/` portable across adopter repositories.

## Package layout

- `plugin.json`: root Agent Plugins 1.0 manifest.
- `.claude-plugin/plugin.json`: Claude Code plugin manifest (must match `plugin.json` metadata).
- `skills/native-powerpoint-edit/SKILL.md`: skill entry point.

Do not add `apm.yml` just to pick a consumer installer. Keep the skill script-free unless a failure meets the promotion rule in [docs/design.md](docs/design.md).

## Public repository hygiene

Never commit credentials, tenant hostnames, internal URLs, personal paths, private deck content, or session-specific empirical measurements.

## Validation

Run before opening a PR:

1. `git diff --check`
2. Parse `plugin.json` and `.claude-plugin/plugin.json` as valid JSON and confirm matching `name`, `version`, `description`, `author`, `repository`, and `license`.
3. Verify `skills/native-powerpoint-edit/SKILL.md` frontmatter, links, and contract rules.
4. Scan diffs for private data, tenant references, or session-specific numbers.
