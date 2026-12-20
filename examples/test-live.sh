#!/usr/bin/env bash
set -euo pipefail

# FluxChain MCP v2.4.0 Live Verification Script (zero API key required)
# Requires: curl (optional: jq or python3 for pretty output)

ENDPOINT="${FLUXCHAIN_MCP_URL:-https://fluxchain.fluxward.com/mcp}"

call_mcp() {
  local title="$1"
  local payload="$2"
  echo ""
  echo "=== ${title} ==="
  local response
  response="$(curl -fsS -X POST "${ENDPOINT}" \
    -H "Content-Type: application/json" \
    -H "Accept: application/json, text/event-stream" \
    -d "${payload}")"

  if command -v python3 >/dev/null 2>&1; then
    printf '%s' "${response}" | python3 -c '
import sys, json
raw = sys.stdin.read().strip()
if raw.startswith("event:") or raw.startswith("data:"):
    lines = [l[5:].strip() for l in raw.splitlines() if l.startswith("data:")]
    raw = lines[-1] if lines else raw
data = json.loads(raw)
print(json.dumps(data, ensure_ascii=False, indent=2)[:1200])
'
  else
    printf '%s\n' "${response}" | head -c 1000
    echo ""
  fi
}

echo "Testing FluxChain MCP endpoint: ${ENDPOINT}"

call_mcp "1. MCP Initialize Handshake" \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"fluxchain-quicktest","version":"1.0.0"}}}'

call_mcp "2. Facade tools/list" \
  '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}'

call_mcp "3. Live API: German Autobahn A3 (Autobahn GmbH DE)" \
  '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"lesen","arguments":{"aktion":"live_logistik_daten_pruefen","eingabe":{"modul":"autobahn","autobahn":"A3","max_eintraege":2}}}}'

call_mcp "4. Live API: ECB Reference Rates (1,000 CHF -> EUR + CMR SDR)" \
  '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"lesen","arguments":{"aktion":"live_logistik_daten_pruefen","eingabe":{"modul":"wechselkurs","waehrung":"CHF","betrag":1000,"richtung":"fremd_zu_eur"}}}}'

call_mcp "5. Live API: Open-Meteo Route Weather (Hamburg)" \
  '{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"lesen","arguments":{"aktion":"live_logistik_daten_pruefen","eingabe":{"modul":"wetter","ort":"Hamburg"}}}}'

call_mcp "6. Deterministic Engine: ICC Incoterms 2020 (Container FOB Trap)" \
  '{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"lesen","arguments":{"aktion":"incoterms_2020_berater","eingabe":{"modus":"empfehlen","transportart":"see_container","versicherung_gewuenscht":true,"gewaehlter_incoterm":"FOB"}}}}'

echo ""
echo "All FluxChain MCP live checks succeeded."
