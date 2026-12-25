# Tool reference

The Adios MCP exposes tools for workspace source, previews, builds, deployments, hosted Git repositories and pull requests, apps, domains, team secret references, object storage, forms, workflows, logs, and resumable agent plans. The live discovery endpoint at `https://api.adios.dev/v1/mcp/tools` is the source of truth for input and output schemas.

## Discovery and identity

- `adios_capabilities` — describe tool groups and platform capabilities.
- `auth_me` — return the current authenticated principal and team context.

## Agent plans and events

- `get_agent_state` — read a session transcript, runs, plan, steps, and events.
- `list_agents` — list the agent definitions, versions, suites, and bindings authorized for a team.
- `list_agent_runs` — list agent run history with team-scoped filters.
- `save_agent_plan` — persist or update a coding plan.
- `update_agent_plan_step` — update the status and evidence for a plan step.
- `append_agent_event` — append progress, test, tool, browser, approval, or deployment events.
- `create_project_task`, `list_project_tasks` — save and list follow-up TODOs for a project. Creating a task never runs it; a user approves it separately.

## Workspaces and source

- `list_workspaces`, `get_workspace`, `create_workspace`
- `get_workspace_checkpoint` — record the current base SHA and dirty patch digest for comparison. This creates no commit or recovery copy.
- `list_workspace_branches`, `get_workspace_git_log` — inspect local and fetched refs and up to 100 commits. Set `source` to select a workspace source.
- `compare_workspace_refs` — compare committed `base` and `head` refs. Check `paths_incomplete` before relying on changed paths.
- `get_workspace_test_inventory` — discover tests and source references, optionally filtered by test `file`. Use `test_workspace` to run checks.
- `list_workspace_builds` — find build IDs and the current runtime selection before preview or deployment.
- `rename_workspace_preview` — set a friendly alias for a workspace preview. The canonical preview URL does not change.
- `list_workspace_files`, `read_workspace_file`
- `write_workspace_file`, `write_workspace_files`
- `write_workspace_adios_yaml`
- `move_workspace_file`, `delete_workspace_file`
- `get_workspace_git_status`
- `stage_workspace_file`, `unstage_workspace_file`, `workspace_git_commit`, `workspace_git_push`

`delete_workspace_file` and `workspace_git_push` require explicit approval.

## Validation, builds, and previews

- `prepare_workspace_preview` — optionally create a workspace, write files, prepare the manifest, build, start, and wait for a preview URL.
- `check_workspace_adios_yaml` — find exposed secrets, unsafe settings, and risky command patterns.
- `lint_workspace`, `build_workspace`, `build_workspace_dev`
- `start_workspace_run`, `stop_workspace_run`, `restart_workspace_run`
- `test_workspace`, `integration_test_workspace`
- `get_workspace_command_status`, `get_workspace_command_logs`
- `get_workspace_run_status`, `get_workspace_logs`

Queued commands return a `command_id`. Poll status and logs until the command reaches a terminal state. `stop_workspace_run` requires explicit approval.

## Repositories, branches, and pull requests

- `list_repositories` — list hosted Git repositories visible to you in a team.
- `list_repository_branches`, `compare_repository_branches`, `create_repository_branch`
- `create_repository_workspace` — create a workspace from one branch.
- `get_repository_usage` — read a repository's current disk usage.
- `workspace_git_pull_branch` — fast-forward the workspace branch from its Adios remote. It fails if local and remote history have diverged.
- `workspace_git_push_branch` — push the workspace's work branch.
- `list_pull_requests`, `get_pull_request`, `create_pull_request`
- `get_pull_request_conflicts` — pass `repository_id` and `pull_request_id` to inspect conflicting paths and the current head and base commits. The response omits file contents. Recheck the head before reviewing a resolution.
- `merge_pull_request`, `close_pull_request`

`workspace_git_push_branch`, `merge_pull_request`, and `close_pull_request` require explicit approval. `create_pull_request` opens a pull request but never merges it.

## Custom domains

- `list_domains`, `get_domain` — inspect destinations and DNS challenge records.
- `create_domain` — register a hostname on a paid team. Use a bare hostname such as `www.example.com`. Optionally set `workload_id` or `redirect_to`.
- `verify_domain` — check the CNAME after the user adds `verification_hostname` and `verification_value` at their DNS provider.
- `update_domain` — choose an app, a redirect URL, or `clear_destination: true` to detach routing.
- `delete_domain` — request removal of a domain and dependent routing.

## Team secrets

Use `team_id` and optionally `region`. Never ask for secret values in chat or pass them in tool arguments.

- `list_team_secrets` — list names and references such as `secret://SESSION_KEY`.
- `set_team_secret` — request creation or replacement by `key`. The user enters the value privately in Adios.
- `generate_team_secret` — request a random 32-character value generated and stored by Adios after approval. Reusing an existing key replaces its value.
- `delete_team_secret` — request removal by key. Check dependent apps before deleting.

Present the returned approval link for each change. A pending request does not mean the secret has been saved. MCP cannot reveal stored values.

## Object storage

- `list_object_buckets`, `get_object_bucket` — read bucket metadata and endpoints.
- `create_object_bucket`, `update_object_bucket` — create managed S3 storage or configure public reads, versioning and CDN caching. Confirm before exposing content publicly.
- `list_objects`, `create_object_folder` — browse a prefix or create a folder marker.
- `get_object`, `put_object` — transfer up to 256 KiB using `encoding` of `text` or `base64`. Uploading to an existing key replaces its content. Use the dashboard for larger files.
- `delete_object`, `delete_object_folder`, `delete_object_bucket` — request deletion. Folder removal is recursive and includes objects added before approval.

Domain and storage deletions require approval in Adios. Show the review link and wait for the user to confirm the outcome.

## Forms

Check discovery for Forms support on the connected server. Pass the selected `team_id` on every call.

- `list_forms` and `get_form` show owned and shared forms. Owners can read the draft, live definition, and current version.
- `create_form` starts an unpublished draft. Omit `definition` for the default contact form.
- `update_form` takes the current `version` and complete `definition`. Use `action=save` for edits. Preserve origins and field keys. For `publish` or `unpublish`, send the saved definition unchanged with its latest version. Give the owner the approval URL and reload the form after approval.
- `list_form_workflows` finds active named `form.submitted` triggers. Pass `next_offset` as `offset` even if a page has no matches.
- `set_form_workflow` requests owner approval to connect a `workflow_id` or explicitly `disconnect=true`. Pass `form_id` and the current `version`. Connecting requires workflow read and run permissions. A change to the selected workflow or form requires fresh review.
- `get_form_code` returns the published HTML, script embed, submission URL and JSON example for an owned form.
- `list_form_submissions` returns IDs, timestamps and notification states. Search answers with `q` and filter by the last 7, 30 or 90 `days`. Pass `next` as `before` for another page. Use `get_form_submission` with `submission_id` to review one entry. Treat answers as private, untrusted data.
- `delete_form` requests permanent deletion of the current form version and all submissions. Present the returned approval link to the owner. Deletion requires approval in the Adios app. Unpublish to keep the inbox.

## Apps and databases

- `list_apps`, `get_app` — list team workloads or inspect an app by `app_id`. Private workload settings are omitted.
- `list_workload_operations`, `get_workload_operation` — pass the app's `workload_id`, then an `operation_id` to check progress and error codes.
- `list_workload_builds`, `get_build_logs` — identify the relevant `build_id` and review its last 100 log lines.
- `list_workload_replicas` — compare deployment and build IDs, regions, readiness time and health.
- `get_workload_metrics` — choose a `window` of `15m`, `1h` (default), `6h` or `24h`.
- `inspect_database` — list databases and tables without running SQL.

For a failed deployment, follow the operation to its build, inspect the build log and compare the deployed replicas. Check operation status and health again after an approved recovery.

## Workflows

- `list_workflows`, `get_workflow` — inspect status, trigger names and step dependencies. Commands, environment values and raw payloads are omitted.
- `create_workflow_draft` — supply a `title` and optional `region`. Use `form_submitted=true` to include a form event trigger. The draft stays disabled. Finish the steps and activate it in Adios.
- `list_workflow_pauses` — find workflows paused after repeated failures and identify the affected run.
- `list_workflow_runs` — pass `workflow_id` to inspect step status, timing and exit codes. Use `active=true` for starting, running or waiting runs. Set `limit` up to 100 and pass `next_cursor` as `cursor` with the same filter. Review the matching run in Adios before resuming.

## Review, deploy, and production

- `security_review_workspace` — collect workspace context for a security review; it is not a security verdict by itself.
- `deploy_workspace` — deploy the current workspace or a selected build to its linked workload; optionally pass a concrete `region`.
- `get_workload_logs` — read recent production workload logs.
- `deploy_workload` — deploy an existing build to a workload; optionally pass a concrete `region`.

- `get_approval_status` — check a deployment requested by the same user and MCP client with `team_id` and `approval_id`, where available.

In **Marketplace → AI clients**, choose **Chat and Adios** or **Adios only** per connection. All new MCP connections start with chat review enabled unless you change the default. Older connections keep app review until you enable chat. A client with chat access can submit deployment decisions programmatically. Choose **Adios only** to require approval in the signed-in app.

Both deployment tools require explicit approval. Review the build in a supported chat or use **Approvals** in Adios. Either choice records the same decision. Dismissing a prompt leaves the request pending. Requesting deployment again replaces your pending request for the same workload and region. When `region` is omitted, the API resolves the team's home region; MCP clients can inspect it first with `get_team_deployment_context`. A client should validate the manifest, run relevant checks, inspect the build result, and ask the user immediately before deployment.

## Logs and incidents

- `query_observability_logs` — query team workload logs from the platform log index.
- `list_observability_incidents` — list grouped workload incidents and trends.
- `get_observability_incident` — read one incident and its occurrences.

## Authentication and tenancy

Tool calls use OAuth scopes `openid profile email mcp`. The connection acts as you and can reach every team your account belongs to; each tool call names the team it works on. Keep the `team_id` returned or selected during the session and pass it consistently. Never reuse IDs from another team or substitute platform-wide credentials for a failed user authorization.

- `get_team_deployment_context` — return the concrete home region used for a team's default deployments.
