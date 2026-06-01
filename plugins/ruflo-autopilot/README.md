# ruflo-autopilot

Autonomous loop-driven task completion with learning and prediction for Claude Code.

Requires: `ruflo-core` · Compatible with `@claude-flow/cli` v3.6.

## Installation

```
/plugin marketplace add ruvnet/ruflo
/plugin install ruflo-autopilot@ruflo
```

## MCP Tools (10 total)

| Tool | Description |
|------|-------------|
| `autopilot_status` | Get current autopilot state |
| `autopilot_enable` | Start autonomous loop for a task |
| `autopilot_disable` | Stop autopilot |
| `autopilot_config` | Configure interval, max iterations, targets |
| `autopilot_reset` | Reset autopilot state |
| `autopilot_log` | View autopilot event log |
| `autopilot_progress` | Get task progress metrics |
| `autopilot_learn` | Store a learned pattern |
| `autopilot_history` | View past autopilot runs |
| `autopilot_predict` | Predict next optimal actions |

## Quick Start

```bash
# Enable autopilot for a task
npx @claude-flow/cli@latest autopilot enable --task "Implement feature X"

# Check progress
npx @claude-flow/cli@latest autopilot progress

# Predict next actions
npx @claude-flow/cli@latest autopilot predict

# Disable when complete
npx @claude-flow/cli@latest autopilot disable
```

## Skills

- `/autopilot` — enable, configure, or disable autonomous completion
- `/autopilot-status` — show progress summary and predictions

## How It Works

1. **Enable** — Autopilot begins an iterative loop against your task
2. **Predict** — Uses patterns from `autopilot-patterns` namespace to determine optimal next action
3. **Execute** — Runs the action via Claude Code's native tools
4. **Learn** — Passes the outcome through RETRIEVE → JUDGE → DISTILL → CONSOLIDATE
5. **Repeat** — Wakes every 270s (cache-optimized) until task is complete

## Verification

```bash
bash plugins/ruflo-autopilot/scripts/smoke.sh
```

## Architecture

- [ADR-AP-0001](docs/adrs/0001-autopilot-contract.md) — Autopilot plugin contract

## Source

- Homepage: https://github.com/ruvnet/ruflo
- Author: [ruvnet](https://github.com/ruvnet)
- License: MIT
