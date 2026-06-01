name: swarm
description: Create, manage, and monitor agent swarms

Subcommands:
- `/swarm create [task]` — initialize swarm and decompose task
- `/swarm status` — show swarm health and active agents
- `/swarm shutdown` — gracefully terminate the swarm

Quick start:
```bash
npx @claude-flow/cli@latest swarm init --topology hierarchical --agents 6 --consensus raft
npx @claude-flow/cli@latest swarm execute --task "YOUR_TASK" --stream
```
