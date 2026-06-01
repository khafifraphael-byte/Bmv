name: PreToolUse
description: Validates tool inputs and routes to appropriate agent tier before execution

Matcher: Edit|Write|MultiEdit|Bash

Before any edit or bash execution:
1. Run pre-edit validation hook
2. Check against AI Defence for prompt injection
3. Log the action to the audit namespace

```bash
npx @claude-flow/cli@latest hooks pre-edit --file "$CLAUDE_TOOL_INPUT_PATH" 2>/dev/null || true
```
