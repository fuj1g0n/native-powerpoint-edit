# Design

## Runtime boundary

This plugin targets interactive Windows desktop sessions with Microsoft PowerPoint installed. Desktop COM (`PowerPoint.Application`) uses the user's existing Office authentication and rendering engine across local, SharePoint, and OneDrive files.

Unattended or server-side Office automation is out of scope because Microsoft does not support it ([Considerations for server-side Automation of Office](https://support.microsoft.com/en-us/visio/considerations-for-server-side-automation-of-office)).

## COM vs non-COM boundary

COM provides runtime interoperability (`IUnknown`, `IDispatch`), while document granularity comes from the [PowerPoint object model](https://learn.microsoft.com/en-us/office/vba/api/overview/powerpoint/object-model). Agents discover APIs beyond the representative list through Microsoft Learn and the local `MSPPT.OLB` type library (`Get-Member`).

COM is not the right tool for every PowerPoint task. Operational rules, anti-patterns (unencrypted local bulk text scans, lossless cross-dimension migration, cloud sync verification, image preparation), and safety invariants live in [skills/native-powerpoint-edit/SKILL.md](../skills/native-powerpoint-edit/SKILL.md) as the single source of truth.

## Packaging

This repository ships `skills/native-powerpoint-edit/SKILL.md` with two manifests sharing the same `skills/` tree:

- `plugin.json`: Agent Plugins 1.0 manifest for GitHub Copilot, VS Code, and OpenAI Codex (takes precedence over `.claude-plugin/plugin.json` in Agent Plugins clients).
- `.claude-plugin/plugin.json`: Claude Code plugin manifest for native Claude Code loading without duplicating skill files.

`mise run audit` runs `scripts/check-plugin-manifests.mjs` to enforce that `.claude-plugin/plugin.json` matches `plugin.json` (excluding `$schema` and `extensions`) and that every skill declares valid frontmatter.

## Why no scripts are bundled

This package is an agent skill, not a standalone CLI tool. Agents already write PowerShell against COM directly; a custom wrapper creates a second interface to learn, adds maintenance overhead, and blocks multi-deck transfers or custom open and save flows.

Promotion rule: keep the skill script-free unless real usage shows a deterministic boundary step failing repeatedly despite clear instructions. Only then extract a minimal helper for that exact failure mode.
