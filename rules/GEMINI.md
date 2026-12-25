# Adios MCP

For Adios tasks, use the authenticated Adios MCP server for workspace source,
previews, builds, deployments, and production diagnostics.

Use the `adios-build-deploy` skill for workspace creation, source updates,
validation, previews, builds, and approved deployments. Use the
`adios-operate-debug` skill for read-first diagnosis of workspace, runtime,
command, build, and workload failures.

Establish the authenticated Adios user and `team_id` before resolving resources.
Keep all returned resource IDs scoped to that team, poll queued operations to a
terminal state, and verify results with status and logs. Require explicit human
approval for deployments, runtime stops, file deletion, and remote Git pushes.
Show the returned review link. Check deployment requests with
`get_approval_status` instead of resubmitting them. Never place OAuth tokens
or other credentials in project source.
