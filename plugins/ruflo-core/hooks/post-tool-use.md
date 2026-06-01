name: PostToolUse
description: Records successful tool outcomes and triggers pattern learning after execution

Matcher: Edit|Write|MultiEdit

After any successful edit:
1. Confirm success to the hooks system
2. Store the pattern if it represents a reusable solution

```bash
npx @claude-flow/cli@latest hooks post-edit --file "$CLAUDE_TOOL_INPUT_PATH" 2>/dev/null || true
```
