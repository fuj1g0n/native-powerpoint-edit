import { readdirSync, readFileSync } from "node:fs";
import { deepStrictEqual, ok, strictEqual } from "node:assert";
import { join } from "node:path";

const AGENT_PLUGINS_SCHEMA =
  "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json";
const MARKETPLACE_NAME_PATTERN = /^[a-z0-9][a-z0-9._-]*$/;
const STANDARD_MARKETPLACES = [
  ".github/plugin/marketplace.json",
  ".claude-plugin/marketplace.json",
];
const CODEX_MARKETPLACE = {
  path: ".agents/plugins/marketplace.json",
  source: { source: "local", path: "./" },
  policy: { installation: "AVAILABLE", authentication: "ON_INSTALL" },
};

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function assertNonEmptyString(value, message) {
  ok(typeof value === "string" && value.trim().length > 0, message);
}

const root = readJson("plugin.json");
const claude = readJson(".claude-plugin/plugin.json");

strictEqual(
  root.$schema,
  AGENT_PLUGINS_SCHEMA,
  `plugin.json must declare $schema "${AGENT_PLUGINS_SCHEMA}"`,
);
assertNonEmptyString(root.name, "plugin.json must declare a non-empty name");
assertNonEmptyString(
  root.version,
  "plugin.json must declare a non-empty version",
);
assertNonEmptyString(
  root.description,
  "plugin.json must declare a non-empty description",
);
assertNonEmptyString(
  root.author?.name,
  "plugin.json must declare a non-empty author.name",
);

const { $schema: _schema, extensions: _extensions, ...portable } = root;
deepStrictEqual(
  claude,
  portable,
  ".claude-plugin/plugin.json must match plugin.json (excluding $schema and extensions)",
);

const [primaryMarketplacePath, ...mirrorMarketplacePaths] =
  STANDARD_MARKETPLACES;
const primaryMarketplace = readJson(primaryMarketplacePath);

for (const mirrorPath of mirrorMarketplacePaths) {
  deepStrictEqual(
    readJson(mirrorPath),
    primaryMarketplace,
    `${mirrorPath} must match ${primaryMarketplacePath}`,
  );
}

ok(
  typeof primaryMarketplace.name === "string" &&
    MARKETPLACE_NAME_PATTERN.test(primaryMarketplace.name) &&
    !primaryMarketplace.name.includes(".."),
  `${primaryMarketplacePath} name must match ${MARKETPLACE_NAME_PATTERN} without ".."`,
);
strictEqual(
  primaryMarketplace.owner?.name,
  root.author.name,
  `${primaryMarketplacePath} owner.name must match plugin.json author.name`,
);
assertNonEmptyString(
  primaryMarketplace.metadata?.description,
  `${primaryMarketplacePath} metadata.description must be a non-empty string`,
);
strictEqual(
  primaryMarketplace.metadata?.version,
  root.version,
  `${primaryMarketplacePath} metadata.version must match plugin.json version`,
);
ok(
  Array.isArray(primaryMarketplace.plugins) &&
    primaryMarketplace.plugins.length === 1,
  `${primaryMarketplacePath} plugins must contain exactly one entry`,
);
deepStrictEqual(
  primaryMarketplace.plugins[0],
  {
    name: root.name,
    description: root.description,
    version: root.version,
    source: "./",
  },
  `${primaryMarketplacePath} plugins[0] must match plugin.json metadata with source "./"`,
);

const codexMarketplace = readJson(CODEX_MARKETPLACE.path);
strictEqual(
  codexMarketplace.name,
  primaryMarketplace.name,
  `${CODEX_MARKETPLACE.path} name must match ${primaryMarketplacePath} name`,
);
assertNonEmptyString(
  codexMarketplace.interface?.displayName,
  `${CODEX_MARKETPLACE.path} interface.displayName must be a non-empty string`,
);
ok(
  Array.isArray(codexMarketplace.plugins) &&
    codexMarketplace.plugins.length === 1,
  `${CODEX_MARKETPLACE.path} plugins must contain exactly one entry`,
);

const codexPlugin = codexMarketplace.plugins[0];
strictEqual(
  codexPlugin.name,
  root.name,
  `${CODEX_MARKETPLACE.path} plugins[0].name must match plugin.json name`,
);
deepStrictEqual(
  codexPlugin.source,
  CODEX_MARKETPLACE.source,
  `${CODEX_MARKETPLACE.path} plugins[0].source must match local "./"`,
);
deepStrictEqual(
  codexPlugin.policy,
  CODEX_MARKETPLACE.policy,
  `${CODEX_MARKETPLACE.path} plugins[0].policy must match AVAILABLE and ON_INSTALL`,
);
assertNonEmptyString(
  codexPlugin.category,
  `${CODEX_MARKETPLACE.path} plugins[0].category must be a non-empty string`,
);

const skillDirs = readdirSync("skills", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

ok(skillDirs.length > 0, "skills/ must contain at least one skill directory");

for (const dir of skillDirs) {
  const skillPath = join("skills", dir, "SKILL.md");
  const text = readFileSync(skillPath, "utf8").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  ok(match, `${skillPath} must start with YAML frontmatter`);
  const frontmatter = match[1];
  ok(
    new RegExp(
      `^name:\\s*${dir.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`,
      "m",
    ).test(frontmatter),
    `${skillPath} frontmatter name must match directory "${dir}"`,
  );
  ok(
    /^description:\s*\S+/m.test(frontmatter),
    `${skillPath} frontmatter must include a non-empty description`,
  );
}

const marketplaceCount = STANDARD_MARKETPLACES.length + 1;
console.log(
  `Plugin manifests (2), marketplace manifests (${marketplaceCount}), and skill frontmatter (${skillDirs.length}) checks passed.`,
);
