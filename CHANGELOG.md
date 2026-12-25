# Changelog

## [Unreleased]

### Added

- Automate npm publication and GitHub Releases with changelog notes and the Antigravity ZIP for stable version tags.

## [1.0.5] - 2026-12-25

### Added

- Add a native Google Antigravity plugin with hosted OAuth sign-in, both Adios skills, and shared approval guidance.

- Document workflow drafts and diagnostics, app operation and replica checks, Git conflict paths, workspace history and test inventory, and owner-approved form publication and workflow connections.

- Document paid custom domains, approved secret entry and generation, and S3 object storage tools.

- Document hosted Forms tools for drafts, publishing, website integration, inbox review and owner-approved deletion.

### Changed

- Use `type: "http"` and `url` in the Gemini CLI extension to remove the `httpUrl` deprecation warning.

- Explain deployment approval in chat or Adios, and check the existing request instead of sending an approval flag.

- Set the Claude directory icon and privacy policy, add a plugin README, and use the hosted server's OAuth discovery for sign-in.

## [1.0.3] - 2026-11-02

### Fixed

- Correct the Codex install steps: install the plugin with
  `codex plugin add adios-mcp@adios` and sign in with `codex mcp login adios`.

## [1.0.2] - 2026-11-02

### Added

- Add shared Adios branding and support links to the marketplace plugin.

### Fixed

- Update locked bridge dependencies to clear npm audit findings in
  `body-parser`, `proxy-addr`, `qs`, and `undici`.
- Document all 67 hosted tools, including repository, pull request, app,
  workflow, and observability tools, and list pull request merge and close
  with the other approval-required actions.
- Describe OAuth team access accurately: the connection can reach every team
  the user belongs to, and each tool call names its team.
- Keep internal release material outside the public source and npm package.
- Update the tool reference and debugging workflows to use dedicated Git
  staging and test tools.
- Use the npm lockfile in the Glama Docker build and remove the nonexistent
  compilation step. Document Glama build settings and OAuth requirements.

### Changed

- Align the npm package, lockfile, portable plugin, Codex/Claude plugins,
  and Gemini/Kimi extensions at version `1.0.2` and check version alignment
  in the existing suite. The `--version` test reads `package.json`.
- Upgrade the npm bridge to `mcp-remote` 0.8.3 and require Node.js 20.18.1 or later.
  Existing users may need to sign in again because the bridge now uses a stable
  OAuth credential directory instead of a directory for each package version.
