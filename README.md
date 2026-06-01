# Bmv

AI agent orchestration project powered by the [Ruflo](https://github.com/ruvnet/ruflo) plugin marketplace.

## Installed Plugins

| Plugin | Version | Description |
|--------|---------|-------------|
| [ruflo-core](plugins/ruflo-core/README.md) | 0.2.2 | Foundation MCP server (300+ tools), coder/researcher/reviewer agents |
| [ruflo-swarm](plugins/ruflo-swarm/README.md) | 0.2.0 | Multi-agent swarm coordination with 6 topologies |
| [ruflo-autopilot](plugins/ruflo-autopilot/README.md) | 0.2.0 | Autonomous loop-driven task completion with learning |
| [ruflo-federation](plugins/ruflo-federation/README.md) | 0.2.0 | Cross-installation federation with zero-trust security |

## Quick Start

### 1. Add Ruflo to Claude Code

```bash
claude mcp add ruflo -- npx ruflo@latest mcp start
```

Or via Claude Code's plugin system:
```
/plugin marketplace add ruvnet/ruflo
/plugin install ruflo-core@ruflo
/plugin install ruflo-swarm@ruflo
/plugin install ruflo-autopilot@ruflo
/plugin install ruflo-federation@ruflo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Verify the installation

```bash
npm run doctor
npm run smoke:all
```

### 4. Start the MCP server

```bash
npm run mcp:start
```

## Usage

### Run a multi-agent swarm

```bash
npx @claude-flow/cli@latest swarm init --topology hierarchical --agents 6 --consensus raft
npx @claude-flow/cli@latest swarm execute --task "YOUR_TASK" --stream
```

### Enable autopilot

```bash
npx @claude-flow/cli@latest autopilot enable --task "YOUR_TASK"
npx @claude-flow/cli@latest autopilot progress
```

### Initialize federation

```bash
npx @claude-flow/cli@latest federation init --generate-keypair
npx @claude-flow/cli@latest federation status
```

## Plugin Architecture

All plugins share:

- **Namespace convention** — `patterns`, `knowledge`, `review`, `audit` in AgentDB
- **3-gate security** — input validation → AI Defence scan → PII stripping
- **4-step learning pipeline** — RETRIEVE → JUDGE → DISTILL → CONSOLIDATE
- **`@claude-flow/cli` v3.6** compatibility pin

## Project Structure

```
plugins/
├── ruflo-core/          # Foundation: MCP server, 3 agents, 4 skills
├── ruflo-swarm/         # Swarm coordination: 12 MCP tools, 6 topologies
├── ruflo-autopilot/     # Autonomous loops: 10 MCP tools, cache-aware
└── ruflo-federation/    # Zero-trust federation: ed25519, PII pipeline
.claude/
└── settings.json        # MCP server registration + hooks
package.json             # Project config + smoke test scripts
```

## Smoke Tests

```bash
npm run smoke:core        # Verify ruflo-core structure
npm run smoke:swarm       # Verify ruflo-swarm structure
npm run smoke:autopilot   # Verify ruflo-autopilot structure
npm run smoke:federation  # Verify ruflo-federation structure
npm run smoke:all         # Run all smoke tests
```

## Source

- Ruflo marketplace: https://github.com/ruvnet/ruflo
- License: MIT
