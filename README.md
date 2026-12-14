# native-powerpoint-edit

A portable skill package for reading and editing Microsoft PowerPoint files through Windows desktop PowerPoint COM automation. It ships an [Agent Plugins 1.0](https://agent-plugins.org/) manifest (`plugin.json`) and a [Claude Code plugin](https://code.claude.com/docs/en/plugins/manifest-reference) manifest (`.claude-plugin/plugin.json`) beside `skills/native-powerpoint-edit/SKILL.md`. The repository also acts as a self-hosted plugin marketplace for GitHub Copilot, Claude Code, and OpenAI Codex.

## Requirements

- Windows with desktop Microsoft PowerPoint in an interactive user session.
- Local paths, SharePoint URLs, or OneDrive URLs that desktop PowerPoint can open.

## Install

### User-level plugin install

<details>
<summary>GitHub Copilot</summary>

In GitHub Copilot App, open **Customize**, open marketplace settings, and add `fuj1g0n/native-powerpoint-edit`. Search for `native-powerpoint-edit` and install it.

In GitHub Copilot CLI, add this repository as a marketplace and install the plugin at user scope:

```sh
copilot plugin marketplace add fuj1g0n/native-powerpoint-edit
copilot plugin install native-powerpoint-edit@fuj1g0n-native-powerpoint-edit
```

To pin a full 40-character commit SHA, reference `fuj1g0n/native-powerpoint-edit` from your own `marketplace.json`.

</details>

<details>
<summary>Claude Code</summary>

From your shell, add this repository as a marketplace and install the plugin at user scope:

```sh
claude plugin marketplace add fuj1g0n/native-powerpoint-edit
claude plugin install native-powerpoint-edit@fuj1g0n-native-powerpoint-edit
```

You can also install from your shell in one command:

```sh
claude plugin install native-powerpoint-edit --marketplace fuj1g0n/native-powerpoint-edit
```

Inside a Claude Code terminal session (v2.1.337 or later), install directly at user scope from GitHub:

```text
/plugin install fuj1g0n/native-powerpoint-edit
```

</details>

<details>
<summary>OpenAI Codex</summary>

In Codex CLI, add this repository as a marketplace and install the plugin at user scope:

```sh
codex plugin marketplace add fuj1g0n/native-powerpoint-edit
codex plugin add native-powerpoint-edit@fuj1g0n-native-powerpoint-edit
```

In the ChatGPT desktop app, install the plugin from the Plugins Directory after adding the marketplace.

To pin externally, add an entry for `fuj1g0n/native-powerpoint-edit` in your personal `~/.agents/plugins/marketplace.json` and omit `codex plugin marketplace add`.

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
