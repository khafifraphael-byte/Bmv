name: witness
description: Observe and record agent actions, tool calls, and outcomes for audit and learning
allowed-tools: Bash, Read

## Purpose
Passively monitor a running task or swarm session, recording key events into the AgentDB audit trail without interfering with execution.

## Steps

1. Attach to the current session:
   ```bash
   npx @claude-flow/cli@latest hooks observe --session "$CLAUDE_SESSION_ID"
   ```

2. Stream live events:
   ```bash
   npx @claude-flow/cli@latest monitor --session "$CLAUDE_SESSION_ID"
   ```

3. Store observations:
   ```bash
   npx @claude-flow/cli@latest memory store \
     --key "witness-$CLAUDE_SESSION_ID" \
     --value "OBSERVATIONS" \
     --namespace audit
   ```

## Output
An audit record of all observed events, stored in the `audit` namespace for compliance and learning purposes.
