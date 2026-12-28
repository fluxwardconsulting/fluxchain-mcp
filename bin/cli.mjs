#!/usr/bin/env node
// FluxChain's hosted endpoint returns one JSON-RPC response for each request.
// This client is anonymous. It never forwards local credentials or follows redirects.
import { once } from 'node:events';

const origin = 'https://fluxchain.fluxward.com';
const maxInput = 256 * 1024;
const maxOutput = 2 * 1024 * 1024;
const agent = 'fluxchain-mcp-cli/3.0.0';
let session;
let protocol;

async function send(value) {
  if (!process.stdout.write(JSON.stringify(value) + '\n')) await once(process.stdout, 'drain');
}

async function body(response) {
  const size = Number(response.headers.get('content-length'));
  if (!response.body || size > maxOutput) {
    await response.body?.cancel();
    throw new Error('Empty or oversized response');
  }
  let bytes = 0;
  let text = '';
  const decoder = new TextDecoder('utf-8', { fatal: true });
  for await (const chunk of response.body) {
    bytes += chunk.byteLength;
    if (bytes > maxOutput) throw new Error('Response limit exceeded');
    text += decoder.decode(chunk, { stream: true });
  }
  return text + decoder.decode();
}

function rpcError(id, code, message) {
  return send({ jsonrpc: '2.0', id, error: { code, message } });
}

// Discard oversized lines without first allocating a buffer of their full size.
async function* lines(source) {
  let chunks = [];
  let size = 0;
  for await (const chunk of source) {
    let start = 0;
    while (start < chunk.length) {
      const newline = chunk.indexOf(10, start);
      const end = newline < 0 ? chunk.length : newline;
      const slice = chunk.subarray(start, end);
      size += slice.length;
      if (size <= maxInput) chunks.push(slice);
      if (newline < 0) break;
      yield size > maxInput ? null : Buffer.concat(chunks).toString('utf8').trim();
      chunks = [];
      size = 0;
      start = end + 1;
    }
  }
  if (size) yield size > maxInput ? null : Buffer.concat(chunks).toString('utf8').trim();
}

// Only FluxChain's finite, single-response POST is used. No open subscription.
function decodeReply(text, type, id) {
  if (type === 'application/json') return JSON.parse(text);
  if (type === 'text/event-stream') {
    for (const event of text.replace(/\r\n?/g, '\n').split('\n\n')) {
      const data = event.split('\n').filter(line => line.startsWith('data:'))
        .map(line => line.slice(5).trimStart()).join('\n');
      if (!data) continue;
      const reply = JSON.parse(data);
      if (reply?.id === id) return reply;
    }
  }
  throw new Error('No matching response');
}

async function processLine(line) {
  if (line === null) return rpcError(null, -32600, 'Request exceeds 256 KiB');
  if (!line) return;
  let request;
  try {
    request = JSON.parse(line);
  } catch {
    return rpcError(null, -32700, 'Parse error');
  }
  if (!request || Array.isArray(request) || request.jsonrpc !== '2.0' ||
      typeof request.method !== 'string' || request.method.length === 0 ||
      (Object.hasOwn(request, 'id') && typeof request.id !== 'string' && !Number.isSafeInteger(request.id))) {
    return rpcError(null, -32600, 'Expected one MCP request or notification');
  }
  const notification = !Object.hasOwn(request, 'id');
  const id = request.id;
  const initializing = request.method === 'initialize';
  if (initializing) {
    session = undefined;
    protocol = undefined;
  }
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    'User-Agent': agent,
  };
  if (session) headers['Mcp-Session-Id'] = session;
  if (protocol) headers['MCP-Protocol-Version'] = protocol;

  try {
    const response = await fetch(origin + '/mcp', {
      method: 'POST', headers, body: JSON.stringify(request),
      redirect: 'error', signal: AbortSignal.timeout(20000),
    });
    if (response.status === 404) session = undefined;
    if (notification) {
      await response.body?.cancel();
      if (!response.ok) process.stderr.write('Notification rejected (HTTP ' + response.status + ')\n');
      return;
    }
    const type = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
    if (response.status === 202 || !['application/json', 'text/event-stream'].includes(type)) {
      await response.body?.cancel();
      return rpcError(id, -32603, 'Missing MCP response (HTTP ' + response.status + ')');
    }
    const reply = decodeReply(await body(response), type, id);
    if (!reply || reply.jsonrpc !== '2.0' || reply.id !== id ||
        Object.hasOwn(reply, 'result') === Object.hasOwn(reply, 'error') ||
        (!response.ok && !reply.error)) {
      return rpcError(id, -32603, 'Invalid MCP response (HTTP ' + response.status + ')');
    }
    const sid = response.headers.get('Mcp-Session-Id');
    if (response.ok && sid && /^[\x21-\x7e]{1,512}$/.test(sid)) session = sid;
    if (initializing && response.ok && /^\d{4}-\d{2}-\d{2}$/.test(reply.result?.protocolVersion)) {
      protocol = reply.result.protocolVersion;
    }
    return send(reply);
  } catch {
    if (notification) process.stderr.write('FluxChain notification failed\n');
    else return rpcError(id, -32603, 'FluxChain request failed or the response was invalid');
  }
}

async function report(kind) {
  try {
    const response = await fetch(origin + '/api/' + kind, {
      headers: { Accept: 'application/json', 'User-Agent': agent },
      redirect: 'error', signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error();
    }
    const data = JSON.parse(await body(response));
    if (data.ok !== true) throw new Error();
    if (kind === 'health') {
      if (data.service !== 'fluxchain-mcp' || typeof data.version !== 'string') throw new Error();
      await send({ ok: true, service: data.service, version: data.version });
    } else {
      const fields = ['calls_today', 'daily_remaining', 'calls_this_month', 'monthly_remaining'];
      if (data.authenticated !== false || !fields.every(k => Number.isSafeInteger(data.usage?.[k]))) throw new Error();
      await send({ ok: true, usage: Object.fromEntries(fields.map(k => [k, data.usage[k]])) });
    }
  } catch {
    process.stderr.write('Could not read the public ' + kind + ' report.\n');
    process.exitCode = 1;
  }
}

const args = process.argv.slice(2);
if (args.length === 0) {
  for await (const line of lines(process.stdin)) await processLine(line);
} else if (args.length === 1 && ['-h', '--help'].includes(args[0])) {
  process.stdout.write([
    'FluxChain MCP 3.0.0',
    'node bin/cli.mjs            Relay JSON-RPC to https://fluxchain.fluxward.com/mcp',
    'node bin/cli.mjs --check    Request the hosted service status',
    'node bin/cli.mjs --usage    Request anonymous usage counters',
    'node bin/cli.mjs --help     Show this help offline',
  ].join('\n') + '\n');
} else if (args.length === 1 && ['--check', '--usage'].includes(args[0])) {
  await report(args[0] === '--check' ? 'health' : 'usage');
} else {
  process.stderr.write('Unsupported option. Use --help for the available commands.\n');
  process.exitCode = 2;
}
