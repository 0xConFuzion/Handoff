# Playwright (MCP tool source)

Gives the local agent loop browser automation: navigate, click, type,
screenshots, and page snapshots.

## Setup

1. Install the server globally: `npm install -g @playwright/mcp`
   (the Docker image already does this). If you prefer a one-off install,
   set **Server command** to `npx` and arguments to `@playwright/mcp@latest`.
2. Enable the plugin in **Settings → Plugins**.
3. Leave **Headless browser** on for unattended handoffs; turn it off to watch
   the browser while debugging. **Browser** picks chromium, firefox, or webkit
   (empty uses the server default).

On a 16 GB machine, close the browser between long local-model runs: Chromium
and a 24B model compete for the same RAM. Browser actions are treated as
mutating, so they prompt for approval unless your approval mode allows them.
