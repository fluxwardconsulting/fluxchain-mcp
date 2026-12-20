# FluxChain MCP

[![MCP Protocol](https://img.shields.io/badge/MCP-2025--03--26-1263FF)](https://modelcontextprotocol.io/)
[![Transport](https://img.shields.io/badge/Transport-Streamable%20HTTP-0e9f6e)](https://fluxchain.fluxward.com/mcp)
[![Auth](https://img.shields.io/badge/Discovery%20Tier-Zero%20API%20Key-0e9f6e)](#free-modules-zero-api-key)
[![Version](https://img.shields.io/badge/Server-v2.4.0-1263FF)](https://fluxchain.fluxward.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-475467.svg)](LICENSE)

**Free DACH & EU Supply Chain and Logistics MCP Server** operated by [Fluxward GmbH](https://fluxward.com) in Germany (EU).

Connect any MCP-compatible AI agent to **deterministic EU/DACH logistics calculators** and **6 real, zero-key live government & open APIs** in 30 seconds. No installation, no local runtime, and **no API key required** for all 8 discovery modules.

> **Live Streamable HTTP Endpoint:** `https://fluxchain.fluxward.com/mcp`
> **Documentation & Web Info:** `https://fluxchain.fluxward.com`

---

## Why FluxChain?

General-purpose LLMs are great at drafting emails, yet unreliable at exact pallet layouts, EU driving-time break-split rules, Incoterms 2020 clauses, or real-time highway closures.

FluxChain gives your AI agent:

- **Deterministic Server-Side Calculations:** Identical inputs always produce identical, auditable results with rule citations (ICC Incoterms 2020, DIN EN 13698-1, ISO 668, Regulation (EC) No 561/2006, GLEC v3 / ISO 14083, GS1 Modulo-10, EU AI Act).
- **6 Real Key-Free Live APIs:** German Autobahn closures/roadworks, Open-Meteo route weather, daily ECB FX rates & IMF SDR liability, EU public holidays & truck driving bans, OSRM road routing, and opt-in EU VIES VAT validation.
- **Minimal-Context 4-Tool Facade:** Exposes only 4 compact MCP tools (`suche`, `hilfe`, `lesen`, `aktion`) instead of bloating your agent's context window with dozens of tool schemas.
- **Zero Data Retention & EU Hosting:** Discovery calls are stateless and inputs are not persisted. Operated in Germany (EU).

---

## 30-Second Quickstart

### Claude Code

```bash
claude mcp add --transport http fluxchain https://fluxchain.fluxward.com/mcp
```

### Claude Desktop

**Option A (Built-in Remote Connector, recommended):**
Open **Settings → Connectors → Add custom connector** and enter:
`https://fluxchain.fluxward.com/mcp`

**Option B (`claude_desktop_config.json` via `mcp-remote`):**
See [`examples/claude-desktop.json`](examples/claude-desktop.json):

```json
{
  "mcpServers": {
    "fluxchain": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://fluxchain.fluxward.com/mcp"]
    }
  }
}
```

### Cursor

Add to `.cursor/mcp.json` or `~/.cursor/mcp.json` (see [`examples/cursor-mcp.json`](examples/cursor-mcp.json)):

```json
{
  "mcpServers": {
    "fluxchain": {
      "url": "https://fluxchain.fluxward.com/mcp"
    }
  }
}
```

### Antigravity

Add to your `mcp_config.json` (see [`examples/antigravity-mcp.json`](examples/antigravity-mcp.json)):

```json
{
  "mcpServers": {
    "fluxchain": {
      "serverUrl": "https://fluxchain.fluxward.com/mcp"
    }
  }
}
```

### OpenAI Codex CLI

```bash
codex mcp add fluxchain --url https://fluxchain.fluxward.com/mcp
```

Or add to `~/.codex/config.toml` (see [`examples/codex-config.toml`](examples/codex-config.toml)):

```toml
[mcp_servers.fluxchain]
url = "https://fluxchain.fluxward.com/mcp"
```

### Windsurf

Add to `~/.codeium/windsurf/mcp_config.json` (see [`examples/windsurf-mcp.json`](examples/windsurf-mcp.json)):

```json
{
  "mcpServers": {
    "fluxchain": {
      "serverUrl": "https://fluxchain.fluxward.com/mcp"
    }
  }
}
```

### VS Code (GitHub Copilot)

Add to `.vscode/mcp.json` (see [`examples/vscode-mcp.json`](examples/vscode-mcp.json)):

```json
{
  "servers": {
    "fluxchain": {
      "type": "http",
      "url": "https://fluxchain.fluxward.com/mcp"
    }
  }
}
```

### Quick Live Test (curl)

Run [`examples/test-live.sh`](examples/test-live.sh) or test directly with `curl`:

```bash
curl -s -X POST https://fluxchain.fluxward.com/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"lesen","arguments":{"aktion":"incoterms_2020_berater","eingabe":{"modus":"empfehlen","transportart":"see_container","versicherung_gewuenscht":true,"gewaehlter_incoterm":"FOB"}}}}'
```

---

## Free Modules (Zero API Key)

All 8 discovery modules are callable via the read-only facade tool `lesen(aktion="<module>", eingabe={...})`. Inspect exact schemas anytime via `hilfe(aktion="<module>")` or search with `suche()`.

| # | Action (`aktion`) | Type | Capabilities |
|---|---|---|---|
| 1 | `live_logistik_daten_pruefen` | 6 Live APIs + 4 Engines | 10 sub-modules: Autobahn DE, Open-Meteo weather, EU holidays & driving bans (§ 30 StVO + FerReiseV), ECB FX + IMF SDR, OSRM routing, opt-in EU VIES VAT check, GLEC v3 / ISO 14083 CO2e, UN/LOCODE (81 gateways), combined corridor check, feed status |
| 2 | `incoterms_2020_berater` | Deterministic | All 11 ICC Incoterms 2020 (EXW to DDP, FAS to CIF): recommendation, side-by-side comparison, cost/risk transfer, CIP Clause A (110%) vs. CIF Clause C, FOB/CIF container-trap warnings, EXW/DDP pitfalls |
| 3 | `paletten_lademeter_rechner` | Deterministic | 2D pallet, loading meter (LDM) & container optimizer (DIN EN 13698-1, ISO 668): EPAL, industrial, half pallet, Gitterbox, US pallet, custom sizes across 8 truck & container types (13.6m semi, megatrailer, 12t, 7.5t, 3.5t van, 20ft, 40ft, 40ft HC) |
| 4 | `lenk_und_ruhezeiten_rechner` | Deterministic | Regulation (EC) No 561/2006 driving, break & rest compliance incl. EU Mobility Package (> 2.5t cross-border from 01.07.2026), 15+30 break-split order check, 56h/90h fortnight limits, multi-leg ETA |
| 5 | `frachtgewicht_und_einheiten_rechner` | Deterministic | Parallel chargeable & volumetric weight for Road LTL (333 kg/m³ / 1,750 kg/LDM), Air IATA (1:6), Express (1:5), Sea LCL W/M (1:1), GS1 Modulo-10 check digits (SSCC-18/NVE, GTIN-8/13/14), logistics unit conversion |
| 6 | `eu_ai_act_quick_check` | Deterministic | Instant logistics AI risk classification under Regulation (EU) 2024/1689 as amended by (EU) 2026/1744 (Art. 4 AI literacy, Art. 5 prohibited practices, Annex III high-risk) |
| 7 | `list_logistics_templates` | Curated Catalog | Search 24 DACH logistics agent skills, 12 SOPs, 8 daily workflows, and 6 cockpit templates across 5 operational areas |
| 8 | `supply_chain_glossary` | Curated Catalog | 19 DACH logistics terms with exact formulas (z × Sigma safety stock, EOQ, OTIF, 60-min tipping point, ADR, VDA 4913) plus 6 process bottleneck diagnostics |

---

## Live Key-Free APIs (`live_logistik_daten_pruefen`)

FluxChain connects directly to **6 free, zero-key public & government data sources** with a 5-second timeout guard, SQLite response caching, and automatic stale fallback for high resilience:

| Live Feed | Sub-Module (`modul`) | Upstream Source | Cache TTL | Stale Fallback |
|---|---|---|---|---|
| **German Autobahn Traffic** | `autobahn` | Die Autobahn GmbH des Bundes (`verkehr.autobahn.de`) | 10 min (600s) | 24h |
| **Route & Hub Weather** | `wetter` | Open-Meteo / DWD ICON & ECMWF (`api.open-meteo.com`) | 15 min (900s) | 12h |
| **EU Holidays & Truck Bans** | `feiertage_fahrverbot` | Nager.Date / OpenHolidaysAPI + Gauss fallback (§ 30 StVO, FerReiseV A1-A995, EU) | 24h (86,400s) | 30d |
| **ECB FX & IMF SDR Liability** | `wechselkurs` | European Central Bank daily XML (`ecb.europa.eu`) + CMR/HGB 8.33 SDR/kg | 6h (21,600s) | 7d |
| **Road Distance & Truck ETA** | `route` | OpenStreetMap / OSRM (`router.project-osrm.org`) + Haversine fallback | 24h (86,400s) | 7d |
| **EU VAT ID Validation (Opt-in)** | `vies_ust_id` | European Commission VIES REST (`ec.europa.eu`) | 24h (86,400s) | 7d |

Plus 4 built-in sub-modules: `co2_glec` (GLEC v3 / ISO 14083 across 9 transport modes), `unlocode` (81 DACH/ARA/EU/global hubs), `korridor_check` (combined route + Autobahn + weather + driving-ban traffic light), and `feed_status` (real-time health & latency of all 6 feeds).

---

## Example Prompts

Try these directly in Claude, Cursor, Antigravity, Codex, Windsurf, or VS Code once connected:

1. **Incoterms 2020 Container Trap:**
   > "Use FluxChain to check whether FOB is appropriate for our 40ft ocean container shipment from Hamburg to Chicago with all-risk insurance, and recommend the right Incoterm 2020."
2. **Live Corridor Check (Germany):**
   > "Run a FluxChain live corridor check from Hamburg to Munich for tomorrow, including Autobahn A7 closures, weather warnings, and EC 561/2006 driving-time limits."
3. **2D Pallet & Container Loading:**
   > "Calculate with FluxChain how 11 Euro pallets (650 kg each) fit into a 20ft container vs. a 13.6m semi-trailer, including loading meters (LDM)."
4. **Chargeable Weight & GS1 Check Digit:**
   > "Use FluxChain to compute chargeable weight across road LTL, IATA air freight, express, and sea LCL for 4 pallets (120×80×100 cm, 180 kg each), and verify SSCC-18 check digit for `34012345678901234`."
5. **ECB Currency & CMR Liability:**
   > "Convert 1,000 CHF to EUR via FluxChain using today's ECB reference rate and tell me the current CMR 8.33 SDR/kg liability limit in EUR."
6. **EU AI Act Logistics Quick Check:**
   > "Check with FluxChain how an AI tool for automated delivery-note quantity reconciliation is classified under the EU AI Act."

More evaluation prompts and expected JSON calls are in [`examples/eval-prompts.json`](examples/eval-prompts.json).

---

## Rate Limits, Privacy & Licensing

- **Free Discovery Tier (0 EUR, no API key):** 30 requests/hour per IP (300 requests/hour for shared Claude/Gemini connector IPs, 1,500 requests/hour global).
- **Zero Data Retention:** Free discovery tools process your parameters in memory and do not store your shipment inputs or personal data. Hosted in Germany (EU) by Fluxward GmbH.
- **Optional Enterprise / Pro Tier (12 additional tools):** Authenticated via `Authorization: Bearer <token>` (returns HTTP 401 without key). Covers full skill library, delivery-note variance checks, safety stock, 8D damage SOPs, supplier scorecards, toll/customs/ADR checks, KPI benchmarks, team sync, and SHA-256 EU AI Act audit export. Plans start at 19 EUR/month net (B2B). Details at [fluxchain.fluxward.com](https://fluxchain.fluxward.com) or `hello@fluxward.com`.
- **Repository Scope:** This public repository provides the open connector manifests (`server.json`, `smithery.yaml`, `llms-install.md`), client configurations, API documentation, and live verification scripts for the hosted FluxChain MCP service. It contains no secrets and no proprietary backend credentials.

---

## Kurzüberblick auf Deutsch

**FluxChain MCP** ist der kostenlose Supply-Chain- und Logistik-MCP-Server der [Fluxward GmbH](https://fluxward.com) aus Deutschland. Sie binden ihn in 30 Sekunden per Streamable HTTP an Claude, Cursor, Antigravity, Codex, Windsurf oder VS Code an. Für alle 8 Discovery-Module brauchen Sie keinen API-Schlüssel.

**Was Sie kostenlos ohne Schlüssel nutzen:**

- **Echte kostenlose Live-APIs (`live_logistik_daten_pruefen`):** Autobahn GmbH Deutschland (Sperrungen, Baustellen, Warnungen), Open-Meteo Wetter, EZB-Tageskurse inklusive CMR-Haftung (8,33 SZR/kg), EU-Feiertage und Lkw-Fahrverbote (§ 30 StVO und Ferienreiseverordnung), OSRM-Straßenrouting sowie optionale EU-VIES-USt-IdNr.-Prüfung. Dazu kommen GLEC-v3-/ISO-14083-CO2-Berechnung, UN/LOCODE und ein kombinierter Korridor-Check.
- **Exakte Logistik-Rechner statt KI-Raten:** Alle 11 ICC Incoterms 2020 (inklusive Warnung bei FOB/CIF im Container), 2D-Paletten- und Lademeter-Optimierung für 8 Lkw- und Containertypen, Lenk- und Ruhezeiten nach VO (EG) Nr. 561/2006 (inklusive EU-Mobilitätspaket über 2,5 t), Frachtgewicht parallel für Lkw/Luft/Express/See plus GS1-Prüfziffern sowie der EU-AI-Act-Schnellcheck.
- **Datenschutz aus Deutschland:** Ihre Eingaben in den kostenlosen Werkzeugen werden nicht gespeichert. Der Betrieb liegt auf Servern in Deutschland bei der [Fluxward GmbH](https://fluxward.com).

**Direkt testen:**

```bash
claude mcp add --transport http fluxchain https://fluxchain.fluxward.com/mcp
```

Alle Details stehen in [`docs/API_REFERENCE.md`](docs/API_REFERENCE.md), auf [fluxchain.fluxward.com](https://fluxchain.fluxward.com) und auf [fluxward.com](https://fluxward.com). Kontakt für Pro-Zugänge oder Rückfragen: `hello@fluxward.com`.

---

## Links

- **Live MCP Endpoint:** `https://fluxchain.fluxward.com/mcp`
- **Product Page:** [fluxchain.fluxward.com](https://fluxchain.fluxward.com)
- **Fluxward GmbH:** [fluxward.com](https://fluxward.com)
- **API Reference:** [`docs/API_REFERENCE.md`](docs/API_REFERENCE.md)
- **Security Policy:** [`SECURITY.md`](SECURITY.md)
- **License:** [MIT](LICENSE)
