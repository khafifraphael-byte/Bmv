name: Stop
description: Consolidates learning and closes the session when Claude stops

On session end:
1. Mark the task complete in the hooks system
2. Trigger the DISTILL → CONSOLIDATE steps of the learning pipeline

```bash
npx @claude-flow/cli@latest hooks post-task --task-id "$CLAUDE_SESSION_ID" --success true 2>/dev/null || true
```
