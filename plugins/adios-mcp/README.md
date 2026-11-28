# Adios.dev

Use Claude to build, preview, and deploy applications on Adios or to diagnose a failed build or deployment. Install the plugin in Claude Code with this command.

```text
/plugin install adios-mcp --marketplace adiosdotdev/mcp
```

Open `/mcp` and sign in to Adios through OAuth. Tell Claude which team and workspace you want to work on.

The plugin sends tool requests to the hosted Adios MCP server at `https://api.adios.dev/v1/mcp`. Those requests can read or update workspace files, run builds and tests, and retrieve status and logs. Ask Claude to preview a change or explain a build failure. The workflows ask for your approval before deploying, stopping a runtime, or deleting files.

[Adios MCP documentation](https://www.adios.dev/mcp) · [Privacy policy](https://www.adios.dev/privacy)
