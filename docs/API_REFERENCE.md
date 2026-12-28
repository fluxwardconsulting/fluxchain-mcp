# FluxChain MCP 3.0.0 tool reference

[Install a client](../llms-install.md) · [17 synthetic evaluation cases](../examples/eval-prompts.json) · [Security](../SECURITY.md)

Send individual JSON-RPC 2.0 messages to `https://fluxchain.fluxward.com/mcp` over Streamable HTTP. An MCP client handles the session and protocol negotiation. The [transport specification](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) describes the HTTP headers. The local bridge expects one request per line.

## Find a function

The compact interface has four tools. This reference covers the thirteen regular anonymous functions that can be used via `lesen`. Each appears as an action within a tool. Access and results can vary with the deployment and current quota.

| Tool | Purpose | Arguments |
| --- | --- | --- |
| `suche` | Find matching actions | Optional `q`, `bereich` and `limit` from 1 to 50. Default limit 8. |
| `hilfe` | Get a schema and example | Required string `aktion`. |
| `lesen` | Look up data or calculate | Required string `aktion` and an `eingabe` object for that action. |
| `aktion` | Perform operations that may change state | Outside the scope of the free examples. |

After initialization, list the regular features with this request.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"suche","arguments":{"bereich":"discovery","limit":50}}}
```

Ask for a specific input schema next.

```json
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"hilfe","arguments":{"aktion":"global_freight_routing"}}}
```

To run the example after approval, wrap the action and its inputs in `params.arguments`.

```json
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"lesen","arguments":{"aktion":"global_freight_routing","eingabe":{"start_ort":"Shanghai","ziel_ort":"Rotterdam","modus":"see","gewicht_tonnen":20,"suez_umfahren":false}}}}
```

## Input examples

Each JSON block below is the `arguments` object for `lesen`. Field and function names stay in German in both languages.

### Freight routes

Compare modeled road, sea and air distances. For a second sea scenario, change only `suez_umfahren` to `true`. This excludes the Suez Canal. Check the returned `waypoints` and `chokepoints_crossed`. The `route_variant` label and the suggested detour name can differ from the route actually calculated. The output is a planning estimate. Confirm actual sailings with the carrier.

```json
{
  "aktion": "global_freight_routing",
  "eingabe": {
    "start_ort": "Shanghai",
    "ziel_ort": "Rotterdam",
    "modus": "see",
    "suez_umfahren": false,
    "gewicht_tonnen": 20
  }
}
```

### Emissions per leg

Estimate transport and transshipment emissions using GLEC and ISO 14083 assumptions. The result can include CSV text. Check the load, distances and emission factors before reporting.

```json
{
  "aktion": "co2_glec_scope3_rechner",
  "eingabe": {
    "sendungs_id": "SHP-2026-88",
    "scope3_kategorie": "cat_4_upstream",
    "legs": [
      {
        "leg_name": "Shanghai -> Rotterdam",
        "verkehrstraeger": "seeschiff_container",
        "distanz_km": 19600,
        "tonnen": 20,
        "hub_umschlaege": 1
      },
      {
        "leg_name": "Rotterdam -> Duisburg",
        "verkehrstraeger": "lkw_40t_diesel",
        "distanz_km": 225,
        "tonnen": 20
      }
    ]
  }
}
```

### Delivery terms

Compare two Incoterms® 2020 rules. Specify the mode and named handover location when reviewing a contract. The example compares two rules for container transport.

```json
{
  "aktion": "incoterms_2020_berater",
  "eingabe": {
    "modus": "vergleichen",
    "incoterm": "FCA",
    "vergleich_incoterm": "FOB",
    "transportart": "see_container"
  }
}
```

### Import cost estimate

Combine declared value, freight and currency conversion. This version has an 18-entry reference table. It may fall back to an indicative rate when no code matches. Verify the duty, origin, exchange rate and classification with the relevant authority.

```json
{
  "aktion": "zoll_taric_landed_cost",
  "eingabe": {
    "hs_code": "85076000",
    "ursprungsland_iso": "CN",
    "zielland_eu_iso": "DE",
    "warenwert": 50000,
    "waehrung": "USD",
    "incoterm": "FOB",
    "frachtkosten_eur": 3200
  }
}
```

### Port weather and risk indicators

Check marine weather near two ports. Inspect the timestamp. A risk indicator does not confirm a port closure or a shipping delay.

```json
{
  "aktion": "hafen_wetter_stoerungs_check",
  "eingabe": {
    "hafen": "Hamburg",
    "ziel_hafen": "Rotterdam"
  }
}
```

### Supplier questions

Flag missing information in a fictional supplier record. Review the data and assumptions before drawing conclusions. A score does not establish regulatory compliance.

```json
{
  "aktion": "lieferanten_esg_risiko_scorecard",
  "eingabe": {
    "lieferant_name": "Example Supplier",
    "land_iso": "BR",
    "rohstoffe_oder_warengruppen": [
      "holz"
    ],
    "otif_prozent": 88,
    "single_source": true,
    "geolokalisierung_vorhanden": false
  }
}
```

### Public logistics information

Look up supported data such as road works, weather or exchange rates. Inspect the source and fallback status for each result. The example requests up to five road entries.

```json
{
  "aktion": "live_logistik_daten_pruefen",
  "eingabe": {
    "modul": "autobahn",
    "autobahn": "A3",
    "max_eintraege": 5
  }
}
```

### Pallet planning

Estimate space requirements for Euro pallets. Confirm packaging, weight distribution and loading constraints with the carrier.

```json
{
  "aktion": "paletten_lademeter_rechner",
  "eingabe": {
    "laderaum": "container_20ft",
    "palettentyp": "europalette",
    "anzahl": 11,
    "gewicht_je_einheit_kg": 650,
    "vergleich_alle": true
  }
}
```

### Driving time

Model a route and previous driving hours. Treat the result as an initial planning check.

```json
{
  "aktion": "lenk_und_ruhezeiten_rechner",
  "eingabe": {
    "strecke_km": 680,
    "bisherige_lenkzeit_heute_std": 2,
    "wochenlenkzeit_bisher_std": 24,
    "vorwochenlenkzeit_std": 42
  }
}
```

### Freight weight

Compare gross and volumetric weight. The actual billable weight depends on the applicable carrier tariff.

```json
{
  "aktion": "frachtgewicht_und_einheiten_rechner",
  "eingabe": {
    "funktion": "frachtgewicht",
    "anzahl": 4,
    "laenge_cm": 120,
    "breite_cm": 80,
    "hoehe_cm": 100,
    "bruttogewicht_kg": 180
  }
}
```

### Logistics templates

Find available freight and customs templates.

```json
{
  "aktion": "list_logistics_templates",
  "eingabe": {
    "bereich": "Fracht & Zoll",
    "typ": "skills"
  }
}
```

### Glossary

Look up a logistics term.

```json
{
  "aktion": "supply_chain_glossary",
  "eingabe": {
    "begriff": "ADR"
  }
}
```

### AI use case screening

Identify follow-up questions about an example workflow. Have a qualified reviewer evaluate the actual use case.

```json
{
  "aktion": "eu_ai_act_quick_check",
  "eingabe": {
    "anwendungsfall": "Automated delivery-note quantity reconciliation",
    "bewertet_einzelpersonen": false,
    "erkennt_gefuehle": false,
    "erkennt_koerpermerkmale": false
  }
}
```

## Handling responses

Read the HTTP status, the JSON-RPC `error` field and the tool's `isError` flag. For successful results, inspect `result.content` and any structured content supplied by the server.

- A request rejected for invalid arguments should be checked against the action schema from `hilfe`.
- On an access error, check the selected action. These examples only need anonymous access.
- On HTTP 429, wait for the stated retry interval. Quotas may be shared across a network.
- On a feed error, keep missing values marked as unavailable. Review any use of cached or fallback data.

The command `node bin/cli.mjs --usage` shows anonymous counters. `node bin/cli.mjs --check` requests the service version. Both contact the hosted endpoint. Use `--help` for offline usage information.
