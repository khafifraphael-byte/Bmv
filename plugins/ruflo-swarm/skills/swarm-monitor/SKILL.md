name: swarm-monitor
description: Stream real-time status from a running swarm — agent health, task progress, and consensus state
allowed-tools: Bash, Read

## Purpose
Attach a live Monitor stream to a running swarm to observe agent activity, task progress, and health metrics.

## Steps

1. Check swarm status:
   ```bash
   npx @claude-flow/cli@latest swarm status
   ```

2. Stream live events:
   ```bash
   npx @claude-flow/cli@latest swarm status --stream
   ```

3. List active agents:
   ```bash
   npx @claude-flow/cli@latest agent list
   ```

4. Check agent health:
   ```bash
   npx @claude-flow/cli@latest agent health --all
   ```

5. View swarm health:
   ```bash
   npx @claude-flow/cli@latest swarm health
   ```

## Output
A real-time dashboard of swarm activity including per-agent task status, consensus round state, and resource utilization.
