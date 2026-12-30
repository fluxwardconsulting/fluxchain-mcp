# FluxChain MCP 3.0.0
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-fluxwardconsulting-fluxchain-mcp-4d03e322/badge.svg)](https://www.tensorblock.co/mcp/servers/github-fluxwardconsulting-fluxchain-mcp-4d03e322)


[Deutsch](README.de.md) · [Connect a client](llms-install.md) · [Tool reference](docs/API_REFERENCE.md) · [Try the freight calculator](https://fluxchain.fluxward.com/en/widget/)

How far does a container travel from Shanghai to Rotterdam if the ship bypasses the Suez Canal? FluxChain lets an MCP client compare both sea routes, then estimate the emissions of the trip with the same cargo weight.

Fluxward GmbH runs the service at **https://fluxchain.fluxward.com/mcp**. This repository contains connection settings, a local stdio bridge and examples for anonymous access. The calculations run on the hosted service.

## Connect

Choose Streamable HTTP in your MCP client and enter the endpoint above. No FluxChain account is needed for these examples. For clients that use an `mcpServers` object, merge the following entry into your existing configuration.

```json
{
  "mcpServers": {
    "fluxchain": {
      "url": "https://fluxchain.fluxward.com/mcp"
    }
  }
}
```

[Client-specific examples](llms-install.md) cover Claude, Cursor, VS Code, Codex, Windsurf and Antigravity. If your client accepts only stdio, run `node` with the absolute path to [bin/cli.mjs](bin/cli.mjs). The bridge requires Node.js 20 or later and uses only built-in modules.

## Compare two routes

> Compare the modeled sea route from Shanghai to Rotterdam for a 20-tonne shipment with and without access to the Suez Canal. Show the distance and transit-time difference. Label missing data and assumptions.

The client can find the action with `suche` and inspect its fields with `hilfe`. For the first route, call `lesen` with these arguments.

```json
{
  "aktion": "global_freight_routing",
  "eingabe": {
    "start_ort": "Shanghai",
    "ziel_ort": "Rotterdam",
    "modus": "see",
    "gewicht_tonnen": 20,
    "suez_umfahren": false
  }
}
```

For the second call, set `suez_umfahren` to `true`. Keep the weight and both ports unchanged. Read the actual path from `waypoints` and `chokepoints_crossed`. The switch excludes Suez. The route label alone can be misleading. These are route estimates. Check actual sailings and restrictions with your carrier.

## What you can check

| Question | Action for `lesen` |
| --- | --- |
| How do road, sea and air routes compare? | `global_freight_routing` |
| How much CO₂e does each leg contribute? | `co2_glec_scope3_rechner` |
| Where do costs and risk transfer under two Incoterms® rules? | `incoterms_2020_berater` |
| How do freight, currency and an assumed duty affect import costs? | `zoll_taric_landed_cost` |
| What do marine forecasts indicate near a port? | `hafen_wetter_stoerungs_check` |
| What information is missing from a supplier review? | `lieferanten_esg_risiko_scorecard` |

The [reference](docs/API_REFERENCE.md) also covers pallets, billable weight, driving time, public data, templates, terminology and a preliminary AI use case check. The public examples use three read tools. The server also advertises `aktion` for operations that may change state. None of the examples needs it.

## Interpret the results

- For weather, road routing and exchange rates, inspect the reported source, timestamp and fallback status. Results may use cached data.
- The import calculator uses a limited reference table with 18 entries in this version. A missing match can trigger an estimated duty rate. Verify the classification and rate before a customs declaration.
- Emissions depend on distance, mass and the chosen factors. Supplier scores flag questions for review. Neither result establishes certification or legal compliance.
- Anonymous use has shared limits. Check `node bin/cli.mjs --usage` for the current counters. Pause on HTTP 429 and respect the retry interval.

## Verify the client

```sh
node bin/cli.mjs --help
```

Help works offline. `node bin/cli.mjs --check` requests the public service status. `bash examples/test-live.sh --live` sends four messages to the hosted service to check initialization, the tool list and the routing schema. Use synthetic inputs. Avoid sending customer records, personal data or confidential routes.

The [JavaScript](examples/openai-responses-api.mjs) and [Python](examples/openai-responses-api.py) examples print an OpenAI Responses request body for a supplied model ID. Both require tool approval and make no API calls. See the [request flow](https://developers.openai.com/api/docs/guides/tools-connectors-mcp).

## Distribution

[server.json](server.json) describes the remote connection. [mcp.json](mcp.json) is a client configuration example. The local package is marked private to avoid accidental publication. No registry installation is required.

[Security](SECURITY.md) · [MIT license for these files](LICENSE) · [Privacy](https://fluxchain.fluxward.com/en/privacy/) · [Terms](https://fluxchain.fluxward.com/en/terms/) · [Imprint](https://fluxchain.fluxward.com/en/imprint/)
