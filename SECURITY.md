# Security Policy

## Scope

This repository publishes open connector manifests (`server.json`, `smithery.yaml`, `llms-install.md`), client examples, and API documentation for the hosted **FluxChain MCP** endpoint (`https://fluxchain.fluxward.com/mcp`).

## Data Protection & Privacy

- **Zero API Key for Discovery:** All 8 discovery modules on `https://fluxchain.fluxward.com/mcp` operate without credentials and without persisting user input payloads.
- **EU Hosting:** The hosted FluxChain MCP service is operated by Fluxward GmbH in Germany (EU) over HTTPS (TLS 1.3 / HSTS).
- **Read-Only Discovery:** Free discovery tools (`suche`, `hilfe`, `lesen`) are read-only and cannot trigger payments, send emails, or modify external systems.
- **Pro Authentication Gate:** All 12 licensed Pro tools strictly require a Bearer token and reject unauthenticated requests with HTTP `401 Unauthorized`.

## Reporting a Vulnerability

If you discover a security vulnerability in the FluxChain MCP endpoint or this repository, please report it responsibly by emailing:

- **Email:** `hello@fluxward.com`
- **Subject:** `[Security] FluxChain MCP`

Please do not open public GitHub issues for undisclosed security vulnerabilities. We acknowledge reports within 48 hours and coordinate remediation before public disclosure.
