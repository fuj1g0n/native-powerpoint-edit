# native-powerpoint-edit

A portable skill package for reading and editing Microsoft PowerPoint files through Windows desktop PowerPoint COM automation. It ships both an [Agent Plugins 1.0](https://agent-plugins.org/) manifest (`plugin.json`) and a [Claude Code plugin](https://code.claude.com/docs/en/plugins/manifest-reference) manifest (`.claude-plugin/plugin.json`) beside `skills/native-powerpoint-edit/SKILL.md`.

## Requirements

- Windows with desktop Microsoft PowerPoint in an interactive user session.
- Local paths, SharePoint URLs, or OneDrive URLs that desktop PowerPoint can open.

## Install

- **GitHub Copilot**:

  ```sh
  copilot plugin install fuj1g0n/native-powerpoint-edit
  ```

  To pin to a specific commit SHA, reference `fuj1g0n/native-powerpoint-edit` from a remote or local Copilot `marketplace.json` and install `native-powerpoint-edit@<marketplace>`.

- **Claude Code**: Reference `fuj1g0n/native-powerpoint-edit` from a Claude marketplace and run `/plugin install native-powerpoint-edit@<marketplace>`, or pass `--plugin-dir <local-clone>` (`.claude-plugin/plugin.json` is co-located over `skills/`).
- **OpenAI Codex**: Reference `fuj1g0n/native-powerpoint-edit` from a Codex marketplace (root `plugin.json` is supported natively), or install the plain skill subpath.
- **Plain Agent Skill (any compatible client)**:

  ```sh
  gh skill install fuj1g0n/native-powerpoint-edit skills/native-powerpoint-edit --pin <full-40-char-sha>
  ```

Do not install the same package through two managers in the same tool and scope.

## Documentation

- Skill definition: [skills/native-powerpoint-edit/SKILL.md](skills/native-powerpoint-edit/SKILL.md)
- Design rationale: [docs/design.md](docs/design.md)
- Contributor rules: [AGENTS.md](AGENTS.md)
- License: Apache License 2.0 ([LICENSE](LICENSE))
