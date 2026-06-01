# ruflo-federation

Cross-installation agent federation with zero-trust security, peer discovery, consensus-based task routing, and per-call budget circuit breaker.

Requires: `ruflo-core` · Compatible with `@claude-flow/cli` v3.6.

## Installation

```
/plugin marketplace add ruvnet/ruflo
/plugin install ruflo-federation@ruflo
```

## Security Model

| Layer | Mechanism |
|-------|-----------|
| Identity | ed25519 keypair per installation |
| Transport | mTLS peer connections |
| Messages | HMAC-signed envelopes |
| Inbound | AI Defence prompt-injection scan |
| PII | 14-type detection with BLOCK/REDACT/HASH/PASS policies |
| Outbound | PII stripping before forwarding |
| Consensus | Byzantine fault tolerance for state mutations |
| Budget | Per-call circuit breaker (hops, tokens, USD) |

## Trust Tiers

| Tier | Access |
|------|--------|
| UNTRUSTED | Rejected |
| PROVISIONAL | Read-only, limited tools |
| TRUSTED | Standard tool access |
| VERIFIED | Elevated access + audit |
| PRIVILEGED | Full federation control |

## Quick Start

```bash
# Initialize federation
npx @claude-flow/cli@latest federation init --generate-keypair

# Add a peer
npx @claude-flow/cli@latest federation peer add \
  --endpoint "https://peer.example.com" \
  --trust provisional

# Send a federated task (with budget controls)
npx @claude-flow/cli@latest federation send \
  --peer "peer-id" \
  --task "Analyze this codebase" \
  --maxHops 4 \
  --maxUsd 5.00

# Check status
npx @claude-flow/cli@latest federation status
```

## Budget Circuit Breaker

The `/federation send` command accepts spend controls:

| Parameter | Default | Max |
|-----------|---------|-----|
| `maxHops` | 8 | 64 |
| `maxTokens` | unlimited | 1B |
| `maxUsd` | unlimited | $1M |

The circuit trips immediately on any limit breach — no partial executions.

## Skills

- `/federation-init` — generate keypair and bootstrap
- `/federation-status` — peers, sessions, trust levels, health
- `/federation-audit` — compliance-filtered audit log query

## Compliance

Built-in audit trails for:
- **HIPAA** — PHI detection and access logging
- **SOC2** — availability and confidentiality controls
- **GDPR** — PII processing records and data flow logging

## Verification

```bash
bash plugins/ruflo-federation/scripts/smoke.sh
```

## Architecture

- [ADR-FED-0001](docs/adrs/0001-federation-contract.md) — Federation plugin contract

## Source

- Homepage: https://github.com/ruvnet/ruflo
- Author: [ruvnet](https://github.com/ruvnet)
- License: MIT
