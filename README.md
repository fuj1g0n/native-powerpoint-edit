# native-powerpoint-edit

A portable skill package for reading and editing Microsoft PowerPoint files through Windows desktop PowerPoint COM automation. It ships both an [Agent Plugins 1.0](https://agent-plugins.org/) manifest (`plugin.json`) and a [Claude Code plugin](https://code.claude.com/docs/en/plugins/manifest-reference) manifest (`.claude-plugin/plugin.json`) beside `skills/native-powerpoint-edit/SKILL.md`.

## Requirements

- Windows with desktop Microsoft PowerPoint in an interactive user session.
- Local paths, SharePoint URLs, or OneDrive URLs that desktop PowerPoint can open.

## Install

### User-level plugin install

<details>
<summary>GitHub Copilot</summary>

Install directly from GitHub:

```sh
copilot plugin install fuj1g0n/native-powerpoint-edit
```

Direct `owner/repo` installs are deprecated in Copilot CLI. For SHA-pinned and forward-compatible installs, reference `fuj1g0n/native-powerpoint-edit` in a Copilot `marketplace.json` and run:

```sh
copilot plugin marketplace add <marketplace-source>
copilot plugin install native-powerpoint-edit@<marketplace>
```

</details>

<details>
<summary>Claude Code</summary>

Inside a Claude Code terminal session (v2.1.337 or later), install directly at user scope from GitHub:

```text
/plugin install fuj1g0n/native-powerpoint-edit
```

From your shell, install at user scope through a Claude marketplace that references `fuj1g0n/native-powerpoint-edit`:

```sh
claude plugin install native-powerpoint-edit --marketplace <marketplace-source>
```

</details>

<details>
<summary>OpenAI Codex</summary>

Codex CLI installs plugins from a marketplace and has no direct non-marketplace install command. Reference `fuj1g0n/native-powerpoint-edit` in a Codex marketplace (`.agents/plugins/marketplace.json`) and run:

```sh
codex plugin marketplace add <marketplace-source>
codex plugin add native-powerpoint-edit@<marketplace>
```

Omit `codex plugin marketplace add` when the entry lives in the auto-discovered personal `~/.agents/plugins/marketplace.json`.

</details>

### User-level plain Agent Skill install (any compatible client)

<details>
<summary>gh skill install</summary>

Install the plain skill at user scope with `gh skill install`. Set `--agent` to your client (such as `github-copilot`, `claude-code`, `codex`, `cursor`, or `universal`) and `--pin` to a commit SHA:

```sh
gh skill install fuj1g0n/native-powerpoint-edit skills/native-powerpoint-edit --scope user --agent <agent> --pin <full-40-char-sha>
```

Omit `--agent` for the default (`github-copilot`), or pass `--dir <path>` to target a custom user skills directory.

</details>

## Documentation

- Skill definition: [skills/native-powerpoint-edit/SKILL.md](skills/native-powerpoint-edit/SKILL.md)
- Design rationale: [docs/design.md](docs/design.md)
- Contributor rules: [AGENTS.md](AGENTS.md)
- License: Apache License 2.0 ([LICENSE](LICENSE))
