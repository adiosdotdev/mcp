# Contributing

Keep this repository focused on public installation, MCP connection metadata, and reusable workflows. The hosted MCP implementation remains in the Adios platform repository.

Before opening a change:

1. Keep the endpoint and tool names aligned with the live `/config` and `/tools` responses.
2. Keep skills concise and preserve explicit approval before deploys, runtime stops, and deletion.
3. Keep the root portable/Antigravity/Gemini/Kimi skill copies byte-for-byte aligned with the shared plugin skills.
4. Run `npm run check`, `claude plugin validate . --strict`, `claude plugin validate plugins/adios-mcp --strict --profile directory`, and `gemini extensions validate .`.
5. Add the local marketplace with `codex plugin marketplace add .`, restart the ChatGPT desktop app, install the plugin, and test in a new task.
6. Test Claude with `claude plugin marketplace add .` and Gemini with `gemini extensions link .` before publishing.
7. Test the portable plugin in a compatible client and install the local Kimi plugin with `/plugins install <repository-path>`; inspect `/plugins info adios-mcp` before publishing.
8. Never add OAuth tokens, client secrets, workspace credentials, or production log data.

## Google Antigravity

Run `npm run pack:antigravity` with `zip` installed, then run
`agy plugin validate dist/adios-mcp-antigravity.zip --strict`. The archive
contains only native plugin files. When validating the repository root,
Antigravity reports that it ignores the portable `plugin.json` and `mcp.json`.
Keep those files for other clients.

Test a local install with `agy plugin install .` and check `agy plugin list --json`
for one server, one rule and both skills. Use `/plugin` to sign in, select a team
and list its workspaces. Test Remote Agents after the API accepts Google's
[separate remote OAuth callback](https://antigravity.google/docs/build-mcp-servers/).

For the Claude directory, select `adiosdotdev/mcp` and set the plugin path to `plugins/adios-mcp`. Check the listing icon before the first portal save or submission.

Use an imperative commit subject, such as `Update Adios tool reference`.

## Release a stable version

1. Update the package, lockfile, and client manifest versions together. Move
   the release notes from Unreleased to a section headed `## [X.Y.Z] - YYYY-MM-DD`.
2. Run `npm run check` and the client checks above, then land the release on
   `main`. Run **Actions → Release → Run workflow** on main for a dry run.
   A manual run builds the artifacts without publishing anything.
3. Tag the release commit with `git tag vX.Y.Z` and push that tag with
   `git push origin vX.Y.Z`. Only push a stable version newer than npm latest.

The Release workflow publishes the tested launcher to npm, verifies its
integrity, and creates a GitHub Release with that version's notes and the
Antigravity ZIP. If npm processing times out, rerun the failed jobs. The
workflow accepts an existing version only when its tarball matches.

The npm trusted publisher is scoped to `adiosdotdev/mcp`, workflow
`release.yml`, and the tag-only GitHub environment `npm`. Keep direct
publishing enabled for that publisher. No npm token is needed in GitHub.
