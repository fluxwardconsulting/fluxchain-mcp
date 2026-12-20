# FluxChain MCP v2.4.0 Open API Reference

**Endpoint:** `https://fluxchain.fluxward.com/mcp`
**Transport:** MCP Streamable HTTP (`POST`, JSON-RPC 2.0, `Accept: application/json, text/event-stream`)
**Protocol Version:** `2025-03-26`
**Health Check:** `GET https://fluxchain.fluxward.com/health`
**Live Feed Status:** `GET https://fluxchain.fluxward.com/api/live/status`

---

## 4-Tool Minimal-Context Facade

Instead of registering 20 separate top-level tools, FluxChain exposes 4 compact facade tools to keep LLM token overhead minimal:

| Tool | Read-Only | Purpose | Arguments |
|---|---|---|---|
| `suche` | Yes | Discover available actions by keyword or domain | `q` (string), `bereich` (string), `limit` (1-50) |
| `hilfe` | Yes | Return full JSON Schema, parameters, and example for an action | `aktion` (string, required) |
| `lesen` | Yes | Execute any read-only Discovery or Pro action | `aktion` (string, required), `eingabe` (object) |
| `aktion` | No (Pro) | Execute setup, team sync, or audit export (requires Bearer key) | `aktion` (string, required), `eingabe` (object), `vorgang` (string) |

---

## Free Zero-Key Discovery Actions (8 Modules)

All 8 actions below execute through `lesen` with zero authentication:

### 1. `live_logistik_daten_pruefen`

Combines **6 live key-free external APIs** (5s timeout, SQLite cache, automatic stale fallback) and **4 deterministic/composite engines**.

**`modul` values:**

| `modul` | Source | Key Parameters |
|---|---|---|
| `autobahn` | Die Autobahn GmbH des Bundes (`verkehr.autobahn.de`) | `autobahn` (e.g. `"A3"`), `autobahnen` (max 5), `mit_lkw_parkplaetzen`, `max_eintraege` |
| `wetter` | Open-Meteo / DWD ICON & ECMWF (`api.open-meteo.com`) | `ort` (city or UN/LOCODE), `start_ort`, `ziel_ort`, `lat`, `lon` |
| `feiertage_fahrverbot` | Nager.Date / OpenHolidaysAPI + Gauss fallback | `land_iso` (`DE`, `AT`, `CH`, `FR`, `IT`, `NL`, `PL`, `CZ`), `bundesland` (`DE-NW`, `DE-BY`), `datum` (`YYYY-MM-DD`), `horizont_tage`, `zgg_tonnen`, `mit_anhaenger` |
| `wechselkurs` | European Central Bank daily XML (`ecb.europa.eu`) + IMF SDR | `waehrung` (`CHF`, `USD`, `GBP`, `PLN`, etc.), `betrag`, `richtung` (`fremd_zu_eur` / `eur_zu_fremd`) |
| `route` | OpenStreetMap / OSRM (`router.project-osrm.org`) + Haversine fallback | `start_ort`, `ziel_ort`, `durchschnittsgeschwindigkeit_lkw_kmh` |
| `vies_ust_id` | European Commission VIES REST (`ec.europa.eu`, opt-in) | `ust_idnr` (e.g. `"DE123456789"`) |
| `co2_glec` | GLEC Framework v3 / ISO 14083:2023 (local deterministic) | `tonnen`, `distanz_km`, `verkehrstraeger` (9 modes), `leerfahrt_anteil_prozent`, `co2_preis_eur_je_tonne`, `alle_modi_vergleichen` |
| `unlocode` | UN/ECE UN/LOCODE curated directory (81 major hubs, local) | `suche`, `code` (`DEHAM`, `NLRTM`, `FRA`), `funktion`, `limit` |
| `korridor_check` | Composite: OSRM + Autobahn + Open-Meteo + Driving Bans + EC 561 | `start_ort`, `ziel_ort`, `datum`, `zgg_tonnen` |
| `feed_status` | Live health, latency, TTL & cache state of all 6 feeds | *(no parameters required)* |

### 2. `incoterms_2020_berater`

Deterministic advisor for all 11 ICC Incoterms 2020 (`EXW`, `FCA`, `CPT`, `CIP`, `DAP`, `DPU`, `DDP`, `FAS`, `FOB`, `CFR`, `CIF`).

- **Parameters:** `modus` (`empfehlen`, `erklaeren`, `vergleichen`, `uebersicht`), `incoterm`, `vergleich_incoterm`, `transportart` (`lkw`, `bahn`, `luft`, `see_container`, `see_massengut`, `multimodal`), `rolle` (`verkaeufer`, `kaeufer`), `zoll_verantwortung`, `versicherung_gewuenscht`, `entladung_am_ziel`, `drittland_export`, `gewaehlter_incoterm`.

### 3. `paletten_lademeter_rechner`

Deterministic 2D pallet, loading meter (LDM), and container optimizer (DIN EN 13698-1, ISO 668).

- **Parameters:** `laderaum` (`sattelzug_13_6m`, `megatrailer_13_6m`, `lkw_12t`, `lkw_7_5t`, `sprinter_3_5t`, `container_20ft`, `container_40ft`, `container_40ft_hc`), `palettentyp` (`europalette`, `industriepalette`, `halbpalette`, `gitterbox`, `einwegpalette_us`, `sondermass`), `anzahl`, `gewicht_je_einheit_kg`, `laenge_mm`, `breite_mm`, `hoehe_mm`, `stapelbar`, `stapelfaktor`, `vergleich_alle`, `positionen` (mixed loads).

### 4. `lenk_und_ruhezeiten_rechner`

Deterministic Regulation (EC) No 561/2006 checker including the EU Mobility Package (> 2.5t cross-border from 01.07.2026).

- **Parameters:** `geplante_lenkzeit_heute_std`, `bisherige_lenkzeit_heute_std`, `lenkzeit_ohne_pause_std`, `pausen_bloecke_min` (validates 15+30 vs. invalid 30+15 split order), `zehner_tage_diese_woche`, `wochenlenkzeit_bisher_std`, `vorwochenlenkzeit_std`, `reduzierte_ruhezeiten_seit_wochenruhe`, `fahrzeug_zgg_tonnen`, `grenzueberschreitend`, `strecke_km`, `durchschnittsgeschwindigkeit_kmh`, `abfahrt_iso`.

### 5. `frachtgewicht_und_einheiten_rechner`

Parallel chargeable weight calculator, GS1 check-digit validator, and unit converter.

- **Parameters:** `funktion` (`frachtgewicht`, `gs1_pruefziffer`, `einheiten_umrechnen`), `anzahl`, `laenge_cm`, `breite_cm`, `hoehe_cm`, `bruttogewicht_kg`, `lademeter`, `paletten_anzahl`, `paletten_mindestgewicht_kg`, `packstuecke`, `gs1_code`, `wert`, `von_einheit`, `nach_einheit`.

### 6. `eu_ai_act_quick_check`

Deterministic logistics AI risk check under Regulation (EU) 2024/1689 as amended by (EU) 2026/1744.

- **Parameters:** `anwendungsfall`, `bereich` (`lager`, `dispo`, `fracht_zoll`, `personal`, `e_rechnung`, `alle`), `bewertet_einzelpersonen`, `erkennt_gefuehle`, `erkennt_koerpermerkmale`, `verarbeitet_personenbezogene_daten`, `drittland_oder_gefahrgut`.

### 7. `list_logistics_templates`

Searchable catalog of 24 skills, 12 SOPs, 8 workflows, and 6 cockpit templates.

- **Parameters:** `bereich`, `typ` (`alle`, `skills`, `sops`, `workflows`, `cockpits`), `betriebstyp` (`spedition`, `kontraktlager`, `werklogistik`, `versandhandel`), `suche`.

### 8. `supply_chain_glossary`

19 DACH logistics terms with formulas plus 6 process bottleneck diagnostics.

- **Parameters:** `begriff`, `engpass_symptom` (`lieferschein_chaos`, `fehlbestand`, `rampe_stau`, `fracht_abweichung`, `retouren_rueckstau`, `zoll_fehler`), `kategorie`.

---

## Rate Limits & Error Handling

- **Discovery Tier (no key):** 30 req/hour per IP, 300 req/hour per shared Claude/Gemini connector IP, 1,500 req/hour global.
- **Pro Actions without Key:** Return HTTP `401 Unauthorized`.
- **Timeout & Fallback:** External live APIs use a 5-second timeout and automatically serve cached stale data if an upstream government API is temporarily unavailable.
