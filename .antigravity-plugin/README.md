# Adios.dev for Google Antigravity

Connect your Adios account to inspect workspaces, run builds, preview apps, and diagnose failures. The plugin uses the hosted server at `https://api.adios.dev/v1/mcp`. No local bridge or API key is required.

Open **Plugins → Installed** in the app or `/plugin` in the CLI. Select **adios-mcp**, choose **Sign in**, and authorize Adios in your browser. Tell the agent which team and workspace to use.

- Use `/adios-build-deploy` to validate a project, build it, and start a preview.
- Use `/adios-operate-debug` to inspect the logs for a failed build or deployment.

Review the exact build before approving a production deployment. You can also use the review link to decide in Adios.

[Adios MCP documentation](https://www.adios.dev/mcp) · [Privacy policy](https://www.adios.dev/privacy)
