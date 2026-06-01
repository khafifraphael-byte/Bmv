---
id: ADR-FED-0001
title: ruflo-federation Plugin Contract
status: Accepted
date: 2026-05-04
depends-on: ADR-0001 (ruflo-core)
reference: ADR-097
---

# ADR-FED-0001: ruflo-federation Plugin Contract

## Context

ruflo-federation enables Claude Code installations to collaborate as peers across organizational boundaries, with cryptographic identity, zero-trust security, and compliance-grade audit trails.

## Decisions

### 1. Cryptographic Identity

Each installation generates an ed25519 keypair. All inter-peer messages are signed with HMAC envelopes. Peer connections use mTLS.

### 2. 5-Tier Trust Model

| Tier | Level | Access |
|------|-------|--------|
| UNTRUSTED | 0 | Rejected |
| PROVISIONAL | 1 | Read-only, limited tools |
| TRUSTED | 2 | Standard tool access |
| VERIFIED | 3 | Elevated access + audit |
| PRIVILEGED | 4 | Full federation control |

Trust tiers adjust automatically via behavioral scoring.

### 3. PII Detection Pipeline

14 PII types detected with configurable policies per trust tier:
- BLOCK — reject the message
- REDACT — strip the PII before forwarding
- HASH — replace with a one-way hash
- PASS — allow through (only for PRIVILEGED tier)

### 4. Byzantine Fault Tolerance

State mutations across untrusted peers require Byzantine consensus — a majority of peers must agree before committing.

### 5. Budget Circuit Breaker

Per `/federation send` call:
- `maxHops`: default 8, max 64
- `maxTokens`: unbounded by default, max 1B
- `maxUsd`: unbounded by default, max $1M

Circuit trips immediately on limit breach.

### 6. Compliance Audit Trail

All federation events are logged with: peer ID, trust tier, tool called, PII detections, tokens consumed, USD cost, timestamp. Filterable by HIPAA, SOC2, GDPR frameworks.

### 7. Dual AI Defence Gates

Every inbound and outbound message passes through two AI Defence scans:
1. Inbound: prompt injection + PII detection
2. Outbound: PII stripping before sending to peer

## Verification

```bash
bash plugins/ruflo-federation/scripts/smoke.sh
```
