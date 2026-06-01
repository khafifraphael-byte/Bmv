name: autopilot-status
description: Display autopilot progress, learned patterns, and next-action predictions
allowed-tools: Bash, Read

## Purpose
Show a comprehensive status report of the current autopilot session including task progress, pattern count, and predicted next actions.

## Steps

1. Get autopilot status:
   ```bash
   npx @claude-flow/cli@latest autopilot status
   ```

2. Show progress summary:
   ```bash
   npx @claude-flow/cli@latest autopilot progress
   ```

3. View recent history:
   ```bash
   npx @claude-flow/cli@latest autopilot history --limit 10
   ```

4. Show predictions for next 3 actions:
   ```bash
   npx @claude-flow/cli@latest autopilot predict --count 3
   ```

5. View logs:
   ```bash
   npx @claude-flow/cli@latest autopilot log --tail 20
   ```

## Output
A summary showing: enabled/disabled state, current task, iterations completed, success rate, top learned patterns, and predicted next actions.
