import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../scripts/prepare-release.js", import.meta.url));
const heading = "## [1.2.3] - 2026-01-01\n";

function prepare(t, tag, changelog, version = "1.2.3", name = "@adiosdotdev/mcp") {
  const cwd = mkdtempSync(join(tmpdir(), "adios-release-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  writeFileSync(join(cwd, "package.json"), JSON.stringify({ name, version }));
  writeFileSync(join(cwd, "CHANGELOG.md"), changelog);
  const result = spawnSync(process.execPath, [script, tag], { cwd, encoding: "utf8" });
  return { ...result, cwd };
}

test("release notes include only the tagged version and retain subheadings", (t) => {
  const changes = "### Added\n\n- A new plugin.";
  const result = prepare(t, "v1.2.3", `## [Unreleased]\nNext\n${heading}\n${changes}\n\n## [1.2.2]\nOld`);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(readFileSync(join(result.cwd, "dist/notes.md"), "utf8"), changes + "\n");
});

test("reject a mismatched tag, prerelease, or different package", (t) => {
  for (const [tag, version, name] of [
    ["v1.2.4", "1.2.3"],
    ["v1.2.3-rc.1", "1.2.3-rc.1"],
    ["v1.2.3", "1.2.3", "other-package"],
  ]) {
    const result = prepare(t, tag, heading + "Changes", version, name);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Expected a stable tag/);
  }
});

test("reject missing, empty, and duplicate changelog entries", (t) => {
  for (const changelog of ["## [Unreleased]", heading, heading + "One\n" + heading + "Two"]) {
    const result = prepare(t, "v1.2.3", changelog);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Expected one nonempty changelog entry/);
  }
});
