#!/usr/bin/env bash
# Explicitly opt in to four network requests against the anonymous endpoint.
set -euo pipefail
if [[ "$#" != 1 || "${1:-}" != --live ]]; then
  printf '%s\n' 'No request sent. Use bash examples/test-live.sh --live to contact FluxChain.'
  exit 0
fi
cd "$(dirname "$0")/.."
node bin/cli.mjs <<'REQUESTS' | node -e '
  const fs = require("node:fs");
  const assert = require("node:assert/strict");
  const replies = fs.readFileSync(0, "utf8").trim().split("\n").map(line => JSON.parse(line));
  assert.deepEqual(replies.map(r => r.id), [1, 2, 3]);
  assert.ok(replies.every(r => r.jsonrpc === "2.0" && r.result && !r.error && !r.result.isError));
  assert.equal(replies[0].result.serverInfo?.name, "fluxchain-mcp");
  const names = replies[1].result.tools.map(t => t.name);
  assert.ok(["suche", "hilfe", "lesen", "aktion"].every(name => names.includes(name)));
  const content = replies[2].result.content || [];
  assert.ok(content.some(c => c.type === "text" && c.text.includes("global_freight_routing")));
  console.log("Handshake, tool names and routing help verified.");
'
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"fluxchain-quicktest","version":"3.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"hilfe","arguments":{"aktion":"global_freight_routing"}}}
REQUESTS
