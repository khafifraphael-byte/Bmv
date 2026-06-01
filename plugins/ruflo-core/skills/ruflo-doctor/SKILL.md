name: ruflo-doctor
description: Diagnose Ruflo MCP server health, plugin status, and agent connectivity
allowed-tools: Bash, Read

## Purpose
Run comprehensive diagnostics on the Ruflo installation — checks MCP server connectivity, plugin registration, memory namespaces, and agent availability.

## Steps

1. Run doctor:
   ```bash
   npx @claude-flow/cli@latest doctor
   ```

2. Show system status:
   ```bash
   npx @claude-flow/cli@latest status
   ```

3. Check installed plugins:
   ```bash
   npx @claude-flow/cli@latest plugin list
   ```

4. Verify memory namespaces are accessible:
   ```bash
   npx @claude-flow/cli@latest memory list --namespace patterns
   ```

5. If issues found, attempt auto-fix:
   ```bash
   npx @claude-flow/cli@latest doctor --fix
   ```

## Output
A health report with pass/fail for each diagnostic check, and recommended remediation steps for any failures.
