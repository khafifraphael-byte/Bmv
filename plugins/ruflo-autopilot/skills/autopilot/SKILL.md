name: autopilot
description: Enable autonomous loop-driven task completion with integrated learning and prediction
allowed-tools: Bash, Read, Write, Edit

## Purpose
Activate autopilot mode to let Ruflo drive iterative task completion autonomously, using learned patterns to predict and execute optimal next steps.

## Usage

```
/autopilot [enable|disable|config] [--task "TASK_DESCRIPTION"]
```

## Steps

1. Enable autopilot:
   ```bash
   npx @claude-flow/cli@latest autopilot enable --task "TASK_DESCRIPTION"
   ```

2. Configure loop interval (270s default for cache optimization):
   ```bash
   npx @claude-flow/cli@latest autopilot config --interval 270 --max-iterations 20
   ```

3. Check progress:
   ```bash
   npx @claude-flow/cli@latest autopilot progress
   ```

4. View learned patterns:
   ```bash
   npx @claude-flow/cli@latest autopilot history
   ```

5. Get next-action prediction:
   ```bash
   npx @claude-flow/cli@latest autopilot predict
   ```

6. Disable when complete:
   ```bash
   npx @claude-flow/cli@latest autopilot disable
   ```

## Learning Integration

Autopilot stores patterns in AgentDB namespace `autopilot-patterns`:
```bash
npx @claude-flow/cli@latest memory search --query "TOPIC" --namespace autopilot-patterns
```

Uses the 4-step pipeline: RETRIEVE → JUDGE → DISTILL → CONSOLIDATE
