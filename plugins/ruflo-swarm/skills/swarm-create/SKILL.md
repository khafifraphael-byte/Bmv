name: swarm-create
description: Create and launch a coordinated agent swarm with a chosen topology
allowed-tools: Bash, Read

## Purpose
Spin up a multi-agent swarm with the specified topology, consensus strategy, and role assignments.

## Usage

```
/swarm-create [task] [--topology hierarchical|mesh|ring|star|adaptive] [--agents 4-16] [--consensus raft|byzantine|gossip]
```

## Steps

1. Initialize the swarm:
   ```bash
   npx @claude-flow/cli@latest swarm init \
     --topology hierarchical \
     --agents 6 \
     --consensus raft
   ```

2. Spawn specialist agents:
   ```bash
   npx @claude-flow/cli@latest agent spawn --role coder --worktree isolated
   npx @claude-flow/cli@latest agent spawn --role researcher --worktree isolated
   npx @claude-flow/cli@latest agent spawn --role reviewer --worktree isolated
   ```

3. Submit the task to the swarm:
   ```bash
   npx @claude-flow/cli@latest swarm execute --task "TASK_DESCRIPTION" --stream
   ```

4. Monitor progress:
   ```bash
   npx @claude-flow/cli@latest swarm status --stream
   ```

## Topologies

| Topology | Best For | Drift Risk |
|----------|----------|-----------|
| hierarchical | Complex coordinated work | Low |
| mesh | Exploratory research | Medium |
| ring | Sequential pipelines | Low |
| star | Hub-and-spoke reporting | Low |
| adaptive | Unknown task structure | Variable |

## Anti-Drift Defaults
- Topology: hierarchical
- Team size: 6-8 agents
- Consensus: Raft
- Memory: hybrid (AgentDB + session)
