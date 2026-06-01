---
id: ADR-0001
title: ruflo-core Plugin Contract
status: Accepted
date: 2026-05-04
updated: 2026-05-09
version: 0.2.2
---

# ADR-0001: ruflo-core Plugin Contract

## Context

ruflo-core is the foundation dependency for 30+ plugins in the ruflo ecosystem. Its contract defines what every dependent plugin can assume is present in the Claude Code environment.

## Decisions

### 1. MCP Server Registration via .mcp.json

ruflo-core registers a `ruflo` MCP server using `.mcp.json`. This exposes 300+ tools across these families:

- `memory_*` — key-value and semantic memory operations
- `agentdb_*` — vector database with HNSW indexing
- `embedding_*` — text embedding generation
- `hooks_*` — pre/post task lifecycle hooks
- `aidefence_*` — prompt injection and PII detection
- `neural_*` — pattern learning and model routing
- `autopilot_*` — autonomous loop control
- `browser_*` — Playwright-based web automation
- `agent_*` — agent spawn, execute, terminate
- `swarm_*` — swarm initialization and coordination

### 2. Three Generalist Agents

ruflo-core provides: `coder`, `researcher`, `reviewer`. Sibling plugins add specialized agents on top.

### 3. Three Setup Skills

- `init-project` — bootstrap project memory and scaffold
- `ruflo-doctor` — diagnose MCP server and plugin health
- `discover-plugins` — browse and recommend the 32-plugin catalog

### 4. Namespace Convention

All plugins share a common namespace convention:
- `patterns` — successful implementation patterns
- `knowledge` — research findings and domain knowledge
- `review` — code review findings
- `audit` — session and compliance records

### 5. 3-Gate Security Model

Every tool call passes through three gates:
1. Input validation (Zod schemas)
2. AI Defence prompt-injection scan
3. Output PII stripping

### 6. 4-Step Learning Pipeline (RETRIEVE → JUDGE → DISTILL → CONSOLIDATE)

ruflo-intelligence implements a 4-step pipeline for continuous learning from agent outcomes, usable by all plugins via `memory_*` tools.

### 7. Compatibility Pin

All plugins pin to `@claude-flow/cli` v3.6 for stability. Breaking changes require a new major ADR.

## Verification

```bash
bash plugins/ruflo-core/scripts/smoke.sh
```

## Consequences

- Every ruflo-* plugin can assume ruflo-core is installed first
- The 3 agents and 3 skills are always available to sibling plugins
- The namespace convention prevents key collisions across plugins
