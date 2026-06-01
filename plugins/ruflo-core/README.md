# ruflo-core

Foundation plugin for the ruflo ecosystem. Registers the `ruflo` MCP server and provides the base agents, skills, and plugin catalog that all sibling plugins depend on.

Compatible with `@claude-flow/cli` v3.6.

## Installation

```
/plugin marketplace add ruvnet/ruflo
/plugin install ruflo-core@ruflo
```

## What's Included

### MCP Server (300+ tools)

The `ruflo` MCP server exposes tools across these families:

| Family | Tools | Description |
|--------|-------|-------------|
| `memory_*` | 20+ | Key-value and semantic memory |
| `agentdb_*` | 30+ | Vector DB with HNSW indexing |
| `embedding_*` | 10+ | Text embedding generation |
| `hooks_*` | 15+ | Pre/post task lifecycle |
| `aidefence_*` | 10+ | Prompt injection + PII detection |
| `neural_*` | 25+ | Pattern learning, model routing |
| `autopilot_*` | 10 | Autonomous loop control |
| `browser_*` | 40+ | Playwright web automation |
| `agent_*` | 8 | Agent spawn/execute/terminate |
| `swarm_*` | 4 | Swarm init and coordination |

### Agents

- **coder** — code implementation specialist (Sonnet)
- **researcher** — pathfinder knowledge graph traversal (Sonnet)
- **reviewer** — quality, security, and convention enforcement (Sonnet)

### Skills

- **init-project** — bootstrap project memory and scaffold
- **ruflo-doctor** — diagnose MCP server and plugin health
- **discover-plugins** — browse and recommend the 32-plugin catalog
- **witness** — passive audit observer for running sessions

### Commands

- `/ruflo-status` — system health, MCP status, and active agents

## Cross-Plugin Architecture

### Namespace convention

All plugins write to shared namespaces to avoid key collisions:

| Namespace | Purpose |
|-----------|---------|
| `patterns` | Reusable implementation patterns |
| `knowledge` | Research findings and domain knowledge |
| `review` | Code review findings |
| `audit` | Session and compliance records |

### 3-gate Security

Every tool call passes through three gates (3-gate model):
1. Input validation (Zod schemas)
2. AI Defence prompt-injection scan
3. Output PII stripping

### 4-step Learning Pipeline

ruflo-intelligence implements a 4-step pipeline — RETRIEVE → JUDGE → DISTILL → CONSOLIDATE — for continuous learning from agent outcomes.

## Verification

```bash
bash plugins/ruflo-core/scripts/smoke.sh
```

## Architecture Decisions

- [ADR-0001](docs/adrs/0001-core-contract.md) — Core plugin contract

## Source

- Homepage: https://github.com/ruvnet/ruflo
- Author: [ruvnet](https://github.com/ruvnet)
- License: MIT
