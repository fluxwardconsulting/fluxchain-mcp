# Install the FluxChain MCP connection

The hosted service accepts Streamable HTTP at `https://fluxchain.fluxward.com/mcp`. The client name in the examples is `fluxchain`. Anonymous access is sufficient. Keep tool approval enabled and use synthetic data for your first request.

## Direct connection

Choose one option. Merge only the FluxChain entry into your existing settings.

| Client | Setup |
| --- | --- |
| Claude Desktop | In the connectors settings, add the hosted URL if your plan supports custom connectors. Otherwise see the local bridge below. |
| Claude Code | `claude mcp add --transport http fluxchain https://fluxchain.fluxward.com/mcp` |
| Cursor | [mcpServers with url](examples/cursor-mcp.json) |
| VS Code | [servers with type http](examples/vscode-mcp.json) |
| Codex | [TOML server entry](examples/codex-config.toml) |
| Windsurf | [mcpServers with serverUrl](examples/windsurf-mcp.json) |
| Antigravity | [mcpServers with serverUrl](examples/antigravity-mcp.json) |
| Cline or Roo Code | Choose the remote HTTP transport and enter the hosted URL. Leave automatic tool approval off. |

Client menus vary by version. If a client cannot connect directly, use the stdio bridge where available.

## Local bridge

Use a reviewed copy of this project and Node.js 20 or later. No package installation is necessary. Set the command to `node` and the single argument to the full path of `bin/cli.mjs` on your machine. Replace the sample path in the [Claude Desktop example](examples/claude-desktop.json) before use. If your application cannot find Node, set the command to the absolute path of the Node executable.

The bridge relays newline-delimited MCP requests to FluxChain over HTTPS. Calculation inputs leave the machine. The bridge does not accept credentials, run the calculation server locally or enable automatic approvals.

## Check the connection

1. Reload your MCP client and list tools. Expect `suche`, `hilfe`, `lesen` and `aktion` in the compact interface.
2. Ask `suche` for `{"bereich":"discovery","limit":50}` to list regular anonymous features. The default search shows up to eight matches.
3. Ask `hilfe` for `{"aktion":"global_freight_routing"}` and inspect the returned input schema.
4. Only after reviewing the data, try the [example route](README.md) with `lesen`.

For an optional local check, `node bin/cli.mjs --help` prints instructions offline. The `--check` and `--usage` flags make separate HTTP requests.

## OpenAI Responses

From this project, run either example with a model ID available to your account.

```sh
node examples/openai-responses-api.mjs MODEL_ID
python3 examples/openai-responses-api.py MODEL_ID
```

These examples print the same request body. They do not invoke an SDK, send data or approve anything. A separate application can submit the body and review each tool request as described in the [OpenAI MCP guide](https://developers.openai.com/api/docs/guides/tools-connectors-mcp). API use may incur charges.
