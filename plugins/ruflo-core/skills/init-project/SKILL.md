name: init-project
description: Initialize a new project with Ruflo agent orchestration scaffolding
allowed-tools: Read, Write, Edit, Bash, WebFetch

## Purpose
Bootstrap a project with Ruflo configuration: MCP server registration, agent definitions, memory namespaces, and architectural scaffolding.

## Steps

1. Verify `@claude-flow/cli@latest` is available:
   ```bash
   npx @claude-flow/cli@latest --version
   ```

2. Initialize project memory namespaces:
   ```bash
   npx @claude-flow/cli@latest memory init --namespace patterns
   npx @claude-flow/cli@latest memory init --namespace knowledge
   npx @claude-flow/cli@latest memory init --namespace review
   ```

3. Run the Ruflo doctor to confirm MCP server health:
   ```bash
   npx @claude-flow/cli@latest doctor
   ```

4. Create `docs/SPEC.md` if it doesn't exist — the coder agent uses this as binding scope.

5. Create `docs/adr/` directory for Architecture Decision Records.

6. Report the initialized state to the user.

## Output
A project ready for Ruflo agent orchestration with memory initialized and MCP server confirmed healthy.
