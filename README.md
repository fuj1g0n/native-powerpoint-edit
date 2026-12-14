# native-powerpoint-edit

A portable skill package for reading and editing Microsoft PowerPoint files through Windows desktop PowerPoint COM automation. It ships an [Agent Plugins 1.0](https://agent-plugins.org/) manifest (`plugin.json`) and a [Claude Code plugin](https://code.claude.com/docs/en/plugins/manifest-reference) manifest (`.claude-plugin/plugin.json`) beside `skills/native-powerpoint-edit/SKILL.md`. The repository also acts as a self-hosted plugin marketplace for GitHub Copilot, Claude Code, and OpenAI Codex.

## Requirements

- Windows with desktop Microsoft PowerPoint in an interactive user session.
- Local paths, SharePoint URLs, or OneDrive URLs that desktop PowerPoint can open.

## Install

### User-level plugin install

#### Desktop App

<details>
<summary>GitHub Copilot App</summary>

1. Select **Customize** in the app sidebar.
2. Select the marketplace settings control next to the marketplace dropdown and add `fuj1g0n/native-powerpoint-edit`.
3. Search **Browse** for `native-powerpoint-edit` and select **Install**.

</details>

<details>
<summary>Claude Desktop</summary>

1. Select **Plugins** in the sidebar (or select **Customize**, then **Plugins**).
2. Select **Add**, then **Add marketplace**, and enter `fuj1g0n/native-powerpoint-edit`.
3. Select `native-powerpoint-edit` in the plugin list, then select **Add**.

Plugins added this way save to your account and sync to Cowork and Claude Code.

</details>

<details>
<summary>ChatGPT desktop app (Codex)</summary>

Personal custom GitHub marketplaces are registered through Codex CLI (or `~/.agents/plugins/marketplace.json`) and installed from the desktop app's Plugins Directory. Workspace admins can instead import the repository from **Admin Console > Plugins > Add > Import marketplace**.

1. Register the marketplace from your terminal:

   ```sh
   codex plugin marketplace add fuj1g0n/native-powerpoint-edit
   ```

2. Restart the ChatGPT desktop app and open the **Plugins** tab.
3. Choose the `native-powerpoint-edit (fuj1g0n)` marketplace, open `native-powerpoint-edit`, and select the **+** button to install it.

</details>

#### CLI

<details>
<summary>GitHub Copilot CLI</summary>

Add this repository as a marketplace and install the plugin at user scope:

```sh
copilot plugin marketplace add fuj1g0n/native-powerpoint-edit
copilot plugin install native-powerpoint-edit@fuj1g0n-native-powerpoint-edit
```

To pin a full 40-character commit SHA, reference `fuj1g0n/native-powerpoint-edit` in your own `marketplace.json`.

</details>

<details>
<summary>Claude Code</summary>

From your shell, add this repository as a marketplace and install the plugin at user scope:

```sh
claude plugin marketplace add fuj1g0n/native-powerpoint-edit
claude plugin install native-powerpoint-edit@fuj1g0n-native-powerpoint-edit
```

Or add the marketplace and install in one shell command (v2.1.292 or later):

```sh
claude plugin install native-powerpoint-edit --marketplace fuj1g0n/native-powerpoint-edit
```

Inside a Claude Code terminal session (v2.1.337 or later), install directly at user scope from GitHub:

```text
/plugin install fuj1g0n/native-powerpoint-edit
```

</details>

<details>
<summary>Codex CLI</summary>

Add this repository as a marketplace and install the plugin at user scope:

```sh
codex plugin marketplace add fuj1g0n/native-powerpoint-edit
codex plugin add native-powerpoint-edit@fuj1g0n-native-powerpoint-edit
```

Omit `codex plugin marketplace add` when you declare `fuj1g0n/native-powerpoint-edit` in your personal `~/.agents/plugins/marketplace.json`.

</details>

### User-level Agent Skill install (any compatible client)

<details>
<summary>npx skills</summary>

Requires Node.js 22.20 or later. Pass `-g` (`--global`) to install the plain skill at user scope across compatible clients:

```sh
npx skills add fuj1g0n/native-powerpoint-edit -g
```

To target a specific client or pin a release tag or full commit SHA:

```sh
npx skills add fuj1g0n/native-powerpoint-edit@<tag-or-full-40-char-sha> --skill native-powerpoint-edit -g -a <agent>
```

</details>

## Documentation

- Skill definition: [skills/native-powerpoint-edit/SKILL.md](skills/native-powerpoint-edit/SKILL.md)
- Design rationale: [docs/design.md](docs/design.md)
- Contributor rules: [AGENTS.md](AGENTS.md)
- License: Apache License 2.0 ([LICENSE](LICENSE))
