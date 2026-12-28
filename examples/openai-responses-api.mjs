// Prints a request body only. No SDK call or network connection.
import { pathToFileURL } from 'node:url';

export function makeRequest(model) {
  if (typeof model !== 'string' || !model.trim()) throw new TypeError('Provide a model ID');
  return {
    model: model.trim(),
    tools: [{
      type: 'mcp',
      server_label: 'fluxchain',
      server_url: 'https://fluxchain.fluxward.com/mcp',
      allowed_tools: ['suche', 'hilfe'],
      require_approval: 'always',
    }],
    input: 'Use suche to find the schema for sea freight routing. Review global_freight_routing with hilfe. Do not calculate a shipment.',
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.length !== 3 || !process.argv[2].trim()) {
    process.stderr.write('Usage: node examples/openai-responses-api.mjs MODEL_ID\n');
    process.exitCode = 2;
  } else console.log(JSON.stringify(makeRequest(process.argv[2]), null, 2));
}
