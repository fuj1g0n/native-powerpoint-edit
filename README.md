# native-powerpoint-edit

A portable skill package for reading and editing Microsoft PowerPoint files through Windows desktop PowerPoint COM automation. It ships both an [Agent Plugins 1.0](https://agent-plugins.org/) manifest (`plugin.json`) and a [Claude Code plugin](https://code.claude.com/docs/en/plugins/manifest-reference) manifest (`.claude-plugin/plugin.json`) beside `skills/native-powerpoint-edit/SKILL.md`.

## Requirements

- Windows with desktop Microsoft PowerPoint in an interactive user session.
- Local paths, SharePoint URLs, or OneDrive URLs that desktop PowerPoint can open.

## Install

- **GitHub Copilot**: Install directly with `copilot plugin install fuj1g0n/native-powerpoint-edit`, reference this repository from a Copilot marketplace, or add `fuj1g0n/native-powerpoint-edit#<full-40-char-sha>` to `apm.yml` (`--target copilot`).
- **OpenAI Codex**: Reference this repository from a Codex marketplace (root `plugin.json` is supported natively), or install the plain skill subpath.
- **Claude Code**: Reference this repository from a Claude marketplace, pass `--plugin-dir`, or copy the plugin directory under `~/.claude/skills/`.
- **Plain Agent Skill (any compatible client)**: Install `skills/native-powerpoint-edit/` via `gh skill`, `npx skills`, or an APM skill subpath (`fuj1g0n/native-powerpoint-edit/skills/native-powerpoint-edit#<full-40-char-sha>`).

Do not install the same package through two managers in the same tool and scope.

## Documentation

- Skill definition: [skills/native-powerpoint-edit/SKILL.md](skills/native-powerpoint-edit/SKILL.md)
- Design rationale: [docs/design.md](docs/design.md)
- Contributor rules: [AGENTS.md](AGENTS.md)
- License: Apache License 2.0 ([LICENSE](LICENSE))
