name: federation-status
description: Display federation peers, sessions, trust levels, and health metrics
allowed-tools: Bash, Read

## Purpose
Show the current state of the federation: connected peers, trust tiers, active sessions, and circuit breaker status.

## Steps

1. Get overall status:
   ```bash
   npx @claude-flow/cli@latest federation status
   ```

2. List peers with trust levels:
   ```bash
   npx @claude-flow/cli@latest federation peer list --show-trust
   ```

3. Show active sessions:
   ```bash
   npx @claude-flow/cli@latest federation session list
   ```

4. Check circuit breaker state:
   ```bash
   npx @claude-flow/cli@latest federation budget status
   ```

5. View PII detection stats:
   ```bash
   npx @claude-flow/cli@latest federation pii-stats
   ```

## Output
A dashboard showing: peer count, trust distribution, active sessions, budget consumed vs. limits, and PII detections by type.
