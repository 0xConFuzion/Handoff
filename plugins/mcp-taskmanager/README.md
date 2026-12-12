# Taskmanager (MCP tool source)

Gives the local agent loop a Taskmanager MCP server's planning and task tools.

## Setup

1. Enable the plugin in **Settings → Plugins**.
2. The default **Server command** is `mcp-shrimp-task-manager`, which the
   Docker image includes. Set a different executable (for example
   `taskmanager-mcp`) if you run another Taskmanager MCP server, plus any
   arguments and environment variables it needs.

The server runs as a stdio child process with a scrubbed environment: only
`PATH`, `HOME`, locale/XDG variables, proxies, and the variables you enter in
the plugin settings are visible to it. Its tools appear as
`mcp__mcp-taskmanager__<tool>` and go through the normal approval flow.
