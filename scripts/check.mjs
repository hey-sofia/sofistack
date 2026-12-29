// Safety check for sofistack. No dependencies, no network, changes nothing.
// Usage: node scripts/check.mjs [repo folder]
import { existsSync, lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const PLUGIN = "plugins/sofistack";
const ROOT_FILES = new Set([
  ".claude-plugin/marketplace.json",
  ".githooks/pre-push",
  ".gitignore",
  "LICENSE",
  "PROVENANCE.md",
  "README.md",
  "scripts/check.mjs",
  "scripts/check.test.mjs",
]);
const EXECUTABLE = new Set([".githooks/pre-push"]);
const PLUGIN_FILE =
  /^plugins\/sofistack\/(\.claude-plugin\/plugin\.json|THIRD_PARTY_LICENSES\.md|skills\/[a-z0-9-]+\/(SKILL\.md|references\/([a-z0-9-]+\/)*[A-Za-z0-9-]+\.md))$/;
const MANIFEST_KEYS = new Set(["name", "version", "description", "author"]);
const FRONTMATTER_KEYS = new Set([
  "name",
  "description",
  "disable-model-invocation",
  "user-invocable",
  "paths",
]);
const LINK_HOSTS = new Set(["127.0.0.1", "localhost"]);
// The only install commands allowed anywhere, and only in the README.
const OWN_INSTALL = new Set([
  "claude plugin marketplace add hey-sofia/sofistack",
  "claude plugin install sofistack@sofistack",
]);
const LINK_PREFIXES = ["https://github.com/cursor/plugins/"];

const HIDDEN =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180B-\u180F\u200B-\u200F\u2028-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFFB\u{E0000}-\u{E0FFF}]/u;
// The repo is public, so nothing in it should point to a person or their computer.
const PERSONAL = [
  [/\b[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}\b/i, "email address"],
  [/(\/Users\/|\/home\/|\\Users\\)[\w.-]+/, "path to someone's home folder"],
];
// The skills are for any project. Personal details belong in ~/.claude, not here.
const MAINTAINER = /\b(Sofia|SofiPoint|sofiaa|sofi-(pixi|geo|3d)|crosspoint|FreeInk|Hannie|Marlow)\b/i;
const DOWNLOAD_AND_RUN = [
  [/\b(curl|wget|fetch)\b[^\n]*(\||&&|;)\s*(sudo\s+)?(env\s+)?(ba|z|da|fi)?sh\b/i, "pipes a download into a shell"],
  [/\b(curl|wget)\b[^\n]*\|\s*(sudo\s+)?(python|node|perl|ruby|bun|deno)/i, "pipes a download into an interpreter"],
  [/\b(ba|z)?sh\b[^\n]*(<\(|\$\()\s*(curl|wget)/i, "runs a downloaded script"],
  [/\b(eval|source)\b[^\n]*\$?\(\s*(curl|wget)/i, "evaluates a download"],
  [/\bbase64\s+(-d|-D|--decode)\b/i, "decodes hidden content"],
  [/\b(npx|bunx|uvx|pipx)\s+\S/i, "fetches and runs a package"],
  [/\b(npm|pnpm|yarn|bun)\s+(i|install|add|dlx|exec|x|create)\b/i, "installs or runs a package"],
  [/\b(pip3?|uv|gem|cargo|brew|apt|apt-get|go)\s+(pip\s+)?(install|add|get)\b/i, "installs software"],
  [/\bgit\s+clone\b/i, "fetches outside code"],
  [/\bclaude\s+(plugin|mcp)\s+(marketplace\s+)?(add|install|i)\b/i, "installs a plugin or server"],
];

function walk(root, dir = root, out = []) {
  for (const name of readdirSync(dir)) {
    if (dir === root && name === ".git") continue;
    if (name === ".DS_Store") continue;
    const path = join(dir, name);
    const stat = lstatSync(path);
    if (stat.isDirectory()) walk(root, path, out);
    else out.push({ path: relative(root, path).split(sep).join("/"), stat });
  }
  return out;
}

function frontmatter(text) {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!match) return null;
  const fields = new Map();
  for (const line of match[1].split("\n")) {
    const field = /^([A-Za-z-]+):\s*(.*)$/.exec(line);
    if (!field) return null;
    fields.set(field[1], field[2].replace(/^"(.*)"$/, "$1"));
  }
  return fields;
}

export function check(root) {
  const problems = [];
  const report = (path, line, message) =>
    problems.push(`${path}${line ? `:${line}` : ""}  ${message}`);

  const files = walk(root);
  const paths = new Set(files.map((file) => file.path));

  for (const { path, stat } of files) {
    if (stat.isSymbolicLink()) {
      report(path, 0, "symbolic links are not allowed");
      continue;
    }
    if (!stat.isFile()) {
      report(path, 0, "only ordinary files are allowed");
      continue;
    }
    if (!ROOT_FILES.has(path) && !PLUGIN_FILE.test(path)) {
      report(path, 0, "unexpected file: the plugin may hold only skills, written in Markdown");
    }
    if (stat.mode & 0o111 && !EXECUTABLE.has(path)) report(path, 0, "must not be executable");

    const text = readFileSync(join(root, path), "utf8");
    // The checker and its tests have to spell out the patterns they look for.
    const isChecker = path === "scripts/check.mjs" || path === "scripts/check.test.mjs";

    text.split("\n").forEach((line, index) => {
      const at = index + 1;
      if (HIDDEN.test(line)) report(path, at, "hidden or control character");
      if (isChecker) return;
      for (const [pattern, why] of PERSONAL) if (pattern.test(line)) report(path, at, why);
      const ownInstall = path === "README.md" && OWN_INSTALL.has(line);
      for (const [pattern, why] of DOWNLOAD_AND_RUN) {
        if (!ownInstall && pattern.test(line)) report(path, at, why);
      }
      for (const [url] of line.matchAll(/\b[a-z][a-z0-9+.-]*:\/\/[^\s)"'`<>\]]+/gi)) {
        let host = "";
        try {
          host = new URL(url).hostname;
        } catch {}
        const known = LINK_HOSTS.has(host) || LINK_PREFIXES.some((prefix) => url.startsWith(prefix));
        if (!known) report(path, at, `link is not on the approved list: ${url}`);
      }
    });

    if (!path.startsWith(`${PLUGIN}/`) || !path.endsWith(".md")) continue;

    text.split("\n").forEach((line, index) => {
      const at = index + 1;
      // Claude Code runs these while it loads a skill, before anyone sees them.
      if (/!`/.test(line) || /^\s*(`{3,}|~{3,})\s*!/.test(line)) {
        report(path, at, "command that runs when the skill loads");
      }
      if (MAINTAINER.test(line) && !path.endsWith("THIRD_PARTY_LICENSES.md")) {
        report(path, at, "names the maintainer or one of their projects");
      }
      if (/<!--/.test(line)) report(path, at, "HTML comment, which is invisible once rendered");
      if (/\bCursor\b|\.cursor\b|Bugbot|poteto|pstack/.test(line) && !path.endsWith("THIRD_PARTY_LICENSES.md")) {
        report(path, at, "leftover name from pstack or Cursor");
      }
      for (const [, target] of line.matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("#")) continue;
        const full = resolve(root, dirname(path), target.split("#")[0]);
        const inPlugin = full.startsWith(resolve(root, PLUGIN) + sep);
        if (!inPlugin) report(path, at, `link leaves the plugin: ${target}`);
        else if (!existsSync(full)) report(path, at, `broken link: ${target}`);
      }
    });

    if (basename(path) === "SKILL.md") {
      const fields = frontmatter(text);
      if (!fields) {
        report(path, 1, "frontmatter is missing, or is not one simple field per line");
        continue;
      }
      for (const key of fields.keys()) {
        if (!FRONTMATTER_KEYS.has(key)) report(path, 1, `frontmatter field is not allowed: ${key}`);
      }
      if (fields.get("name") !== basename(dirname(path))) report(path, 1, "name must match the folder");
      const length = fields.get("description")?.length ?? 0;
      if (length < 20 || length > 400) report(path, 1, "description must be 20 to 400 characters");
    }
  }

  checkManifest(root, report);
  checkProvenance(root, paths, report);
  return problems;
}

function readJson(root, path, report) {
  try {
    return JSON.parse(readFileSync(join(root, path), "utf8"));
  } catch (error) {
    report(path, 0, `cannot be read: ${error.message}`);
    return null;
  }
}

function checkManifest(root, report) {
  const manifestPath = `${PLUGIN}/.claude-plugin/plugin.json`;
  const manifest = readJson(root, manifestPath, report);
  for (const key of Object.keys(manifest ?? {})) {
    if (!MANIFEST_KEYS.has(key)) report(manifestPath, 0, `field is not allowed: ${key}`);
  }
  const marketPath = ".claude-plugin/marketplace.json";
  const market = readJson(root, marketPath, report);
  if (!market) return;
  const [entry, ...others] = market.plugins ?? [];
  if (others.length || entry?.source !== `./${PLUGIN}`) {
    report(marketPath, 0, "must list only the plugin in this repo");
  }
  for (const key of Object.keys(entry ?? {})) {
    if (!["name", "source", "description"].includes(key)) {
      report(marketPath, 0, `plugin field is not allowed: ${key}`);
    }
  }
}

function checkProvenance(root, paths, report) {
  const file = "PROVENANCE.md";
  if (!paths.has(file)) return report(file, 0, "is missing");
  const listed = new Set();
  for (const [, path] of readFileSync(join(root, file), "utf8").matchAll(/^\| `([^`]+)` \|/gm)) {
    const full = `${PLUGIN}/skills/${path}`;
    if (listed.has(full)) report(file, 0, `listed twice: ${path}`);
    listed.add(full);
    if (!paths.has(full)) report(file, 0, `lists a file that does not exist: ${path}`);
  }
  for (const path of paths) {
    if (path.startsWith(`${PLUGIN}/skills/`) && !listed.has(path)) {
      report(path, 0, "is not listed in PROVENANCE.md");
    }
  }
}

// Compare real paths: on a Mac, /var is a link to /private/var.
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const root = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), ".."));
  const problems = check(root);
  if (problems.length) {
    console.error(problems.join("\n"));
    console.error(`\nFAILED: ${problems.length} problem(s)`);
    process.exit(1);
  }
  console.log("OK: no problems found");
}
