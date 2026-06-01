name: federation-audit
description: Query compliance-filtered audit logs for HIPAA, SOC2, and GDPR requirements
allowed-tools: Bash, Read

## Purpose
Surface audit trail data from federation sessions, filtered by compliance framework and time range.

## Steps

1. Query audit log:
   ```bash
   npx @claude-flow/cli@latest federation audit --framework hipaa --since 24h
   ```

2. Export for compliance review:
   ```bash
   npx @claude-flow/cli@latest federation audit --export --format json --since 7d
   ```

3. Check PII detections:
   ```bash
   npx @claude-flow/cli@latest federation audit --filter pii --since 24h
   ```

4. View consensus events:
   ```bash
   npx @claude-flow/cli@latest federation audit --filter consensus --since 1h
   ```

## Compliance Frameworks Supported

- HIPAA — PHI detection and access logging
- SOC2 — availability and confidentiality controls
- GDPR — PII processing records and data flow logging

## PII Types Detected (14)

Names, emails, phone numbers, SSNs, credit cards, IP addresses, dates of birth, addresses, passport numbers, driver's license numbers, medical record numbers, bank accounts, API keys, passwords.
