# Installing FluxChain MCP (Agent Instructions)

FluxChain MCP is a hosted remote MCP server using Streamable HTTP. No local installation, cloning, build step, or API key is required for the 8 free Discovery tools.

## Connection Details

- **Server Name:** `fluxchain`
- **Transport:** Streamable HTTP (`streamable-http` / `http`)
- **URL:** `https://fluxchain.fluxward.com/mcp`
- **Authentication:** None required for all 8 Discovery tools. Optional `Authorization: Bearer <token>` header for 12 licensed Pro tools.

## Cline / Roo Code Configuration

Add the following entry to the user's `cline_mcp_settings.json` (Cline) or `mcp_settings.json` / `.roo/mcp.json` (Roo Code):

```json
{
  "mcpServers": {
    "fluxchain": {
      "type": "streamableHttp",
      "url": "https://fluxchain.fluxward.com/mcp",
      "disabled": false,
      "autoApprove": ["suche", "hilfe", "lesen"]
    }
  }
}
```

## Cursor / VS Code / Antigravity / Windsurf / Claude Code

- **Claude Code CLI:** `claude mcp add --transport http fluxchain https://fluxchain.fluxward.com/mcp`
- **Cursor (`.cursor/mcp.json`):** `{"mcpServers": {"fluxchain": {"url": "https://fluxchain.fluxward.com/mcp"}}}`
- **VS Code (`.vscode/mcp.json`):** `{"servers": {"fluxchain": {"type": "http", "url": "https://fluxchain.fluxward.com/mcp"}}}`
- **Antigravity / Windsurf:** `{"mcpServers": {"fluxchain": {"serverUrl": "https://fluxchain.fluxward.com/mcp"}}}`

## Verification Step

After saving the configuration, verify connectivity by calling:

1. `suche` with `{}` to list all 8 free Discovery actions.
2. `lesen` with `{"aktion": "live_logistik_daten_pruefen", "eingabe": {"modul": "feed_status"}}` to confirm all live feeds are reachable.
