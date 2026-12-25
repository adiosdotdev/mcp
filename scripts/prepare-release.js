import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const tag = process.argv[2];
const { name, version } = JSON.parse(readFileSync("package.json", "utf8"));
if (name !== "@adiosdotdev/mcp" || !/^v(0|[1-9]\d*)(\.(0|[1-9]\d*)){2}$/.test(tag) || tag !== `v${version}`) {
  throw new Error(`Expected a stable tag matching @adiosdotdev/mcp, got ${tag} for ${name}@${version}`);
}

const sections = readFileSync("CHANGELOG.md", "utf8").split(/^## /m);
const entries = sections.filter((section) => section.startsWith(`[${version}] - `));
const notes = entries[0]?.split("\n").slice(1).join("\n").trim();
if (entries.length !== 1 || !notes) {
  throw new Error(`Expected one nonempty changelog entry for ${tag}`);
}

mkdirSync("dist", { recursive: true });
writeFileSync("dist/notes.md", notes + "\n");
