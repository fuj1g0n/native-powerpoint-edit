import { ok, strictEqual } from "node:assert";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const STRIPPED_ENV_PATTERNS = [
  /^(GH_TOKEN|GITHUB_TOKEN|COPILOT_GITHUB_TOKEN|GH_HOST|COPILOT_GH_|ANTHROPIC|CLAUDE|OPENAI|CODEX)/i,
  /(TOKEN|API_KEY|SECRET)/i,
];

function usage() {
  return "Usage: node scripts/test-plugin-install.mjs <copilot|claude|codex> [--bin <path>]";
}

function parseCliArgs(argv) {
  let client;
  let bin;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--bin") {
      const value = argv[i + 1];
      if (!value || value.startsWith("-") || bin !== undefined) {
        throw new Error(usage());
      }
      bin = value;
      i += 1;
      continue;
    }
    if (arg.startsWith("-")) {
      throw new Error(usage());
    }
    if (client !== undefined) {
      throw new Error(usage());
    }
    client = arg;
  }

  if (!client || !Object.hasOwn(CLIENT_VERIFIERS, client)) {
    throw new Error(usage());
  }

  return { client, bin: bin ?? client };
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function loadExpectedPlugin(repoRoot) {
  const root = readJson(join(repoRoot, "plugin.json"));
  const ghMarketplace = readJson(
    join(repoRoot, ".github", "plugin", "marketplace.json"),
  );
  const skillNames = readdirSync(join(repoRoot, "skills"), {
    withFileTypes: true,
  })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  ok(typeof root.name === "string" && root.name.length > 0, "Missing plugin name");
  ok(
    typeof root.version === "string" && root.version.length > 0,
    "Missing plugin version",
  );
  ok(
    typeof ghMarketplace.name === "string" && ghMarketplace.name.length > 0,
    "Missing marketplace name",
  );
  ok(skillNames.length > 0, "Expected at least one skill directory under skills/");

  return {
    repoRoot,
    pluginName: root.name,
    pluginVersion: root.version,
    marketplaceName: ghMarketplace.name,
    pluginId: `${root.name}@${ghMarketplace.name}`,
    skillNames,
  };
}

function createIsolatedEnv(tmpDir) {
  const env = {};
  for (const [key, value] of Object.entries(process.env)) {
    if (value === undefined) {
      continue;
    }
    if (STRIPPED_ENV_PATTERNS.some((pattern) => pattern.test(key))) {
      continue;
    }
    env[key] = value;
  }

  const dirs = {
    home: join(tmpDir, "home"),
    xdgConfig: join(tmpDir, "xdg-config"),
    ghConfig: join(tmpDir, "gh-config"),
    copilotHome: join(tmpDir, "copilot-home"),
    copilotCache: join(tmpDir, "copilot-cache"),
    claudeConfig: join(tmpDir, "claude-config"),
    codexHome: join(tmpDir, "codex-home"),
  };

  for (const dir of Object.values(dirs)) {
    mkdirSync(dir, { recursive: true });
  }

  env.HOME = dirs.home;
  env.USERPROFILE = dirs.home;
  env.XDG_CONFIG_HOME = dirs.xdgConfig;
  env.GH_CONFIG_DIR = dirs.ghConfig;
  env.COPILOT_HOME = dirs.copilotHome;
  env.COPILOT_CACHE_HOME = dirs.copilotCache;
  env.CLAUDE_CONFIG_DIR = dirs.claudeConfig;
  env.CODEX_HOME = dirs.codexHome;
  env.CI = "true";
  env.NO_COLOR = "1";

  return { env, dirs };
}

function quoteCmdToken(value) {
  return `"${value.replace(/"/g, '""')}"`;
}

function run(bin, args, env) {
  const isWinBatch =
    process.platform === "win32" && /\.(cmd|bat)$/i.test(bin);
  const result = isWinBatch
    ? spawnSync(
        process.env.ComSpec || "cmd.exe",
        [
          "/d",
          "/s",
          "/c",
          `"${[bin, ...args].map(quoteCmdToken).join(" ")}"`,
        ],
        {
          env,
          encoding: "utf8",
          shell: false,
          windowsVerbatimArguments: true,
        },
      )
    : spawnSync(bin, args, {
        env,
        encoding: "utf8",
        shell: false,
      });

  const commandLine = [bin, ...args].join(" ");
  if (result.error) {
    throw new Error(
      `Failed to execute "${commandLine}": ${result.error.message}`,
    );
  }
  if (result.status !== 0) {
    throw new Error(
      [
        `Command failed (exit ${result.status ?? result.signal}): ${commandLine}`,
        `stdout:\n${result.stdout ?? ""}`,
        `stderr:\n${result.stderr ?? ""}`,
      ].join("\n"),
    );
  }
  return result.stdout ?? "";
}

function parseJsonOutput(stdout, label) {
  try {
    return JSON.parse(stdout);
  } catch (error) {
    throw new Error(
      `Failed to parse JSON from ${label}: ${error.message}\nRaw output:\n${stdout}`,
    );
  }
}

const CLIENT_VERIFIERS = {
  copilot({ bin, env, expected }) {
    run(bin, ["plugin", "marketplace", "add", expected.repoRoot], env);
    run(bin, ["plugin", "install", expected.pluginId], env);

    const plugins = parseJsonOutput(
      run(bin, ["plugin", "list", "--json"], env),
      "copilot plugin list --json",
    );
    ok(Array.isArray(plugins), "Expected copilot plugin list --json to return an array");
    const installed = plugins.find(
      (entry) =>
        entry.name === expected.pluginName &&
        entry.marketplace === expected.marketplaceName &&
        entry.enabled === true &&
        entry.version === expected.pluginVersion,
    );
    ok(
      installed,
      `Expected enabled plugin ${expected.pluginId}@${expected.pluginVersion} in ${JSON.stringify(plugins)}`,
    );

    const skills = parseJsonOutput(
      run(bin, ["skill", "list", "--json"], env),
      "copilot skill list --json",
    );
    ok(Array.isArray(skills), "Expected copilot skill list --json to return an array");
    for (const skill of expected.skillNames) {
      const found = skills.find(
        (entry) =>
          entry.name === skill &&
          entry.source === "plugin" &&
          entry.enabled === true,
      );
      ok(
        found,
        `Expected enabled plugin skill "${skill}" in ${JSON.stringify(skills)}`,
      );
    }
  },

  claude({ bin, env, dirs, expected }) {
    run(bin, ["plugin", "validate", expected.repoRoot], env);
    run(bin, ["plugin", "marketplace", "add", expected.repoRoot], env);
    run(bin, ["plugin", "install", expected.pluginId], env);

    const listOutput = run(bin, ["plugin", "list"], env);
    ok(
      listOutput.includes(expected.pluginId),
      `Expected "${expected.pluginId}" in claude plugin list output:\n${listOutput}`,
    );
    ok(
      listOutput.includes(`Version: ${expected.pluginVersion}`),
      `Expected "Version: ${expected.pluginVersion}" in claude plugin list output:\n${listOutput}`,
    );
    ok(
      /\benabled\b/i.test(listOutput),
      `Expected "enabled" in claude plugin list output:\n${listOutput}`,
    );

    const settingsPath = join(dirs.claudeConfig, "settings.json");
    ok(existsSync(settingsPath), `Expected ${settingsPath} to exist`);
    const settings = readJson(settingsPath);
    strictEqual(
      settings.enabledPlugins?.[expected.pluginId],
      true,
      `Expected enabledPlugins["${expected.pluginId}"] === true in ${settingsPath}`,
    );
  },

  codex({ bin, env, expected }) {
    run(bin, ["plugin", "marketplace", "add", expected.repoRoot], env);

    const added = parseJsonOutput(
      run(bin, ["plugin", "add", expected.pluginId, "--json"], env),
      "codex plugin add --json",
    );
    strictEqual(added.pluginId, expected.pluginId);
    strictEqual(added.version, expected.pluginVersion);
    ok(
      typeof added.installedPath === "string" && added.installedPath.length > 0,
      `Expected installedPath in ${JSON.stringify(added)}`,
    );
    for (const skill of expected.skillNames) {
      const skillFile = join(added.installedPath, "skills", skill, "SKILL.md");
      ok(existsSync(skillFile), `Expected installed skill file at ${skillFile}`);
    }

    const listed = parseJsonOutput(
      run(
        bin,
        ["plugin", "list", "--marketplace", expected.marketplaceName, "--json"],
        env,
      ),
      "codex plugin list --json",
    );
    ok(
      Array.isArray(listed.installed),
      `Expected installed array in ${JSON.stringify(listed)}`,
    );
    const installed = listed.installed.find(
      (entry) =>
        entry.pluginId === expected.pluginId &&
        entry.installed === true &&
        entry.enabled === true &&
        entry.version === expected.pluginVersion,
    );
    ok(
      installed,
      `Expected installed enabled plugin ${expected.pluginId}@${expected.pluginVersion} in ${JSON.stringify(listed.installed)}`,
    );
  },
};

function main() {
  let options;
  try {
    options = parseCliArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }

  const repoRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
  const expected = loadExpectedPlugin(repoRoot);
  const tmpDir = mkdtempSync(join(tmpdir(), `plugin-install-${options.client}-`));

  try {
    const { env, dirs } = createIsolatedEnv(tmpDir);
    CLIENT_VERIFIERS[options.client]({
      bin: options.bin,
      env,
      dirs,
      expected,
    });
    console.log(
      `PASS [${options.client}]: installed ${expected.pluginId} (${expected.pluginVersion})`,
    );
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
