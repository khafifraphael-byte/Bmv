name: federation-init
description: Generate an ed25519 keypair and initialize cross-installation agent federation
allowed-tools: Bash, Read, Write

## Purpose
Bootstrap federation by generating cryptographic identity, registering peers, and establishing the zero-trust trust chain.

## Steps

1. Generate keypair:
   ```bash
   npx @claude-flow/cli@latest federation init --generate-keypair
   ```

2. Register known peers:
   ```bash
   npx @claude-flow/cli@latest federation peer add \
     --endpoint "https://peer.example.com" \
     --trust provisional
   ```

3. Verify federation status:
   ```bash
   npx @claude-flow/cli@latest federation status
   ```

4. Run the PII pipeline smoke test:
   ```bash
   npx @claude-flow/cli@latest federation pii-test
   ```

## Security Model

- **mTLS** — all peer connections use mutual TLS
- **ed25519** — keypair authentication per installation
- **5-tier trust**: UNTRUSTED → PROVISIONAL → TRUSTED → VERIFIED → PRIVILEGED
- **Behavioral scoring** — trust tier adjusts based on peer behavior

## Output
A federation-ready installation with keypair generated, peers registered, and trust baseline established.
