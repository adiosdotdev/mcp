import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, renameSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

// Keep the portable plugin and its stdio bridge out of the native bundle.
const files = [
  "LICENSE",
  "mcp_config.json",
  "plugins/adios-mcp/assets/adios-logo.png",
  "rules/GEMINI.md",
  "skills/adios-build-deploy/SKILL.md",
  "skills/adios-operate-debug/SKILL.md",
];
const output = resolve("dist", "adios-mcp-antigravity.zip");
mkdirSync(dirname(output), { recursive: true });
const staging = mkdtempSync(join(dirname(output), "antigravity-"));
try {
  copyFileSync(".antigravity-plugin/plugin.json", join(staging, "plugin.json"));
  copyFileSync(".antigravity-plugin/README.md", join(staging, "README.md"));
  for (const file of files) {
    const target = join(staging, file);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(file, target);
  }
  execFileSync("zip", ["-Xq", "plugin.zip", "plugin.json", "README.md", ...files], { cwd: staging });
  renameSync(join(staging, "plugin.zip"), output);
  console.log(output);
} finally {
  rmSync(staging, { recursive: true, force: true });
}
