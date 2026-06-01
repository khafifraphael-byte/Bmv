name: discover-plugins
description: Discover and recommend ruflo plugins based on your workflow, installed MCP tools, and current task
allowed-tools: Bash, Read, WebFetch

## Purpose
Help users find the right ruflo plugins for their needs from the 32-plugin marketplace.

## Plugin Catalog

### Core & Coordination
- **ruflo-core** — Foundation MCP server, 300+ tools, coder/researcher/reviewer agents
- **ruflo-swarm** — Agent teams, swarm topologies, monitor streams, worktree isolation
- **ruflo-autopilot** — Autonomous loop-driven task completion with learning and prediction
- **ruflo-loop-workers** — 12 background workers via loops or cron
- **ruflo-workflows** — Workflow templates with parallel execution
- **ruflo-federation** — Cross-installation agent federation with zero-trust security

### Memory & Intelligence
- **ruflo-agentdb** — Vector search with HNSW acceleration
- **ruflo-rag-memory** — State-of-the-art RAG with hybrid search
- **ruflo-rvf** — Portable memory format and session persistence
- **ruflo-ruvector** — Advanced vector operations and Graph RAG (103 tools)
- **ruflo-knowledge-graph** — Entity extraction and relation mapping
- **ruflo-intelligence** — Neural patterns and model routing (RETRIEVE→JUDGE→DISTILL→CONSOLIDATE)
- **ruflo-daa** — Dynamic Agentic Architecture patterns

### Architecture & Methodology
- **ruflo-adr** — Architecture Decision Record lifecycle management
- **ruflo-ddd** — Domain-Driven Design scaffolding
- **ruflo-sparc** — SPARC methodology with quality gates

### Quality & Security
- **ruflo-security-audit** — CVE and vulnerability scanning
- **ruflo-aidefence** — Prompt injection and PII detection
- **ruflo-testgen** — Test gap detection and TDD workflows
- **ruflo-browser** — Playwright automation and testing

### Development Tools
- **ruflo-jujutsu** — Diff analysis and risk scoring
- **ruflo-docs** — Documentation generation and drift detection
- **ruflo-ruvllm** — Local LLM inference capabilities
- **ruflo-agent** — WASM agent sandboxing
- **ruflo-plugin-creator** — Plugin scaffolding tools
- **ruflo-migrations** — Database schema management
- **ruflo-observability** — Logging, tracing, and metrics
- **ruflo-cost-tracker** — Token usage and budget tracking

### Domain-Specific
- **ruflo-goals** — GOAP planning and research (goal.ruv.io)
- **ruflo-iot-cognitum** — IoT trust scoring and fleet management
- **ruflo-neural-trader** — Trading systems with LSTM/Transformer models
- **ruflo-market-data** — Market data ingestion and pattern matching

## Decision Guide

| Need | Recommended Plugins |
|------|---------------------|
| Multi-agent teams | ruflo-swarm + ruflo-core |
| Autonomous tasks | ruflo-autopilot + ruflo-swarm |
| Distributed AI | ruflo-federation + ruflo-swarm |
| Semantic memory | ruflo-agentdb + ruflo-rag-memory |
| Security auditing | ruflo-security-audit + ruflo-aidefence |
| Testing automation | ruflo-testgen + ruflo-browser |
| Architecture docs | ruflo-adr + ruflo-ddd + ruflo-sparc |
| Domain-specific AI | ruflo-neural-trader + ruflo-market-data |

## Installation
```
/plugin marketplace add ruvnet/ruflo
/plugin install <plugin-name>@ruflo
```
