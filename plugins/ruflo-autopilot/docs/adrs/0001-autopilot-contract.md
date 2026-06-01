---
id: ADR-AP-0001
title: ruflo-autopilot Plugin Contract
status: Accepted
date: 2026-05-04
depends-on: ADR-0001 (ruflo-core)
---

# ADR-AP-0001: ruflo-autopilot Plugin Contract

## Context

ruflo-autopilot enables autonomous task completion by combining Ruflo's MCP tools with Claude Code's native `/loop` and `ScheduleWakeup` capabilities.

## Decisions

### 1. MCP Tools (10 total)

`autopilot_status`, `autopilot_enable`, `autopilot_disable`, `autopilot_config`, `autopilot_reset`, `autopilot_log`, `autopilot_progress`, `autopilot_learn`, `autopilot_history`, `autopilot_predict`

### 2. Cache-Aware Loop Interval

Default wake interval: 270 seconds — chosen to sit within the prompt cache window, minimizing token costs during long-running loops.

### 3. Pattern Namespace

All learned patterns are stored in AgentDB namespace `autopilot-patterns` to isolate autopilot learning from other plugins.

### 4. Intelligence Integration

Autopilot uses ruflo-intelligence's 4-step pipeline (RETRIEVE → JUDGE → DISTILL → CONSOLIDATE) for pattern learning after each successful iteration.

### 5. Progress Tracking Targets

Autopilot can monitor: team-tasks, swarm-tasks, and file checklists as structured progress metrics.

## Verification

```bash
bash plugins/ruflo-autopilot/scripts/smoke.sh
```
