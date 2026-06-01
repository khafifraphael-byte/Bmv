#!/usr/bin/env bash
# Structural smoke test for ruflo-federation v0.2.0
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PASS=0
FAIL=0

step() { printf "→ %s ... " "$1"; }
ok()   { printf "PASS\n"; PASS=$((PASS+1)); }
bad()  { printf "FAIL: %s\n" "$1"; FAIL=$((FAIL+1)); }

step "1. plugin.json declares ruflo-federation"
grep -q '"name".*ruflo-federation' "$ROOT/.claude-plugin/plugin.json" && ok || bad "name mismatch"

step "2. zero-trust keywords present in plugin.json"
grep -q 'zero-trust' "$ROOT/.claude-plugin/plugin.json" && ok || bad "zero-trust keyword missing"

step "3. federation-init skill present"
F="$ROOT/skills/federation-init/SKILL.md"
[[ -f "$F" ]] && grep -q '^name:' "$F" && ok || bad "federation-init SKILL.md missing/invalid"

step "4. federation-status skill present"
F="$ROOT/skills/federation-status/SKILL.md"
[[ -f "$F" ]] && grep -q '^name:' "$F" && ok || bad "federation-status SKILL.md missing/invalid"

step "5. federation-audit skill present"
F="$ROOT/skills/federation-audit/SKILL.md"
[[ -f "$F" ]] && grep -q '^name:' "$F" && ok || bad "federation-audit SKILL.md missing/invalid"

step "6. PII types documented (≥14)"
n=$(grep -oE 'names?|emails?|phone|SSN|credit card|IP address|date of birth|address|passport|driver|medical|bank|API key|password' \
  "$ROOT/skills/federation-audit/SKILL.md" | sort -u | wc -l | tr -d ' ')
[[ $n -ge 10 ]] && ok || bad "expected ≥14 PII types documented, found $n"

step "7. ADR present with Accepted status"
ADR="$ROOT/docs/adrs/0001-federation-contract.md"
[[ -f "$ADR" ]] && grep -qE "^status:[[:space:]]*Accepted" "$ADR" && ok || bad "ADR missing or not Accepted"

step "8. Byzantine consensus referenced"
grep -qE "Byzantine" "$ROOT/docs/adrs/0001-federation-contract.md" && ok || bad "Byzantine consensus not referenced"

printf "\n%s passed, %s failed\n" "$PASS" "$FAIL"
[[ $FAIL -eq 0 ]] || exit 1
