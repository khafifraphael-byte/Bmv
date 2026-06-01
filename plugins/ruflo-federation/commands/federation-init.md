name: federation-init
description: Generate keypair and initialize cross-installation agent federation

```bash
npx @claude-flow/cli@latest federation init --generate-keypair
```

After initialization, add peers:
```bash
npx @claude-flow/cli@latest federation peer add --endpoint "PEER_URL" --trust provisional
```
