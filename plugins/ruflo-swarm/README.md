# ruflo-swarm

Agent teams, swarm coordination, Monitor streams, and worktree isolation for Claude Code.

Requires: `ruflo-core` · Compatible with `@claude-flow/cli` v3.6.

## Installation

```
/plugin marketplace add ruvnet/ruflo
/plugin install ruflo-swarm@ruflo
```

## MCP Tools (12 total)

| Tool | Description |
|------|-------------|
| `swarm_init` | Initialize a swarm with topology and consensus |
| `swarm_status` | Get swarm health and active task list |
| `swarm_shutdown` | Gracefully terminate all agents |
| `swarm_health` | Per-agent health metrics |
| `agent_spawn` | Create a new specialized agent |
| `agent_execute` | Submit a task to an agent |
| `agent_terminate` | Stop a running agent |
| `agent_status` | Get agent task and resource status |
| `agent_list` | List all active agents |
| `agent_pool` | Manage the agent pool |
| `agent_health` | Check agent health |
| `agent_update` | Update agent configuration |

## Topologies

| Topology | Consensus | Best For |
|----------|-----------|----------|
| hierarchical | Raft | Complex coordinated work (default) |
| mesh | Gossip | Exploratory research |
| hierarchical-mesh | Byzantine | Hybrid large teams |
| ring | CRDT | Sequential pipelines |
| star | Quorum | Reporting hierarchies |
| adaptive | Auto | Unknown task structure |

## Quick Start

```bash
# Initialize a 6-agent hierarchical swarm
npx @claude-flow/cli@latest swarm init --topology hierarchical --agents 6 --consensus raft

# Execute a task
npx @claude-flow/cli@latest swarm execute --task "Implement feature X" --stream

# Monitor
npx @claude-flow/cli@latest swarm status --stream
```

## Skills

- `/swarm-create` — create and launch a swarm
- `/swarm-monitor` — stream real-time swarm status

## Verification

```bash
bash plugins/ruflo-swarm/scripts/smoke.sh
```

## Architecture

- [ADR-SW-0001](docs/adrs/0001-swarm-contract.md) — Swarm plugin contract

## Source

- Homepage: https://github.com/ruvnet/ruflo
- Author: [ruvnet](https://github.com/ruvnet)
- License: MIT
