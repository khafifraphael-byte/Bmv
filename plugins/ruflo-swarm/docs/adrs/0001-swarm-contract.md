---
id: ADR-SW-0001
title: ruflo-swarm Plugin Contract
status: Accepted
date: 2026-05-04
depends-on: ADR-0001 (ruflo-core)
---

# ADR-SW-0001: ruflo-swarm Plugin Contract

## Context

ruflo-swarm extends ruflo-core with coordinated multi-agent execution, worktree isolation, and streaming monitoring.

## Decisions

### 1. MCP Tools (12 total)

**swarm_*** (4 tools): `swarm_init`, `swarm_status`, `swarm_shutdown`, `swarm_health`
**agent_*** (8 tools): `agent_spawn`, `agent_execute`, `agent_terminate`, `agent_status`, `agent_list`, `agent_pool`, `agent_health`, `agent_update`

### 2. Worktree Isolation

Each agent operates in a separate git worktree to prevent file conflicts during parallel execution.

### 3. Consensus Strategies

Available: Byzantine, Raft, Gossip, CRDT, Quorum. Default: Raft for hierarchical topologies.

### 4. Anti-Drift Defaults

Hierarchical topology + 6-8 agents + Raft consensus = minimum drift configuration.

### 5. Monitor Integration

Swarm streams integrate with Claude Code's native `Monitor` tool for real-time observation without blocking.

## Verification

```bash
bash plugins/ruflo-swarm/scripts/smoke.sh
```
