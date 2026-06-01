#!/usr/bin/env bash
# Structural smoke test for ruflo-autopilot v0.2.0
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PASS=0
FAIL=0

step() { printf "→ %s ... " "$1"; }
ok()   { printf "PASS\n"; PASS=$((PASS+1)); }
bad()  { printf "FAIL: %s\n" "$1"; FAIL=$((FAIL+1)); }

step "1. plugin.json declares ruflo-autopilot"
grep -q '"name".*ruflo-autopilot' "$ROOT/.claude-plugin/plugin.json" && ok || bad "name mismatch"

step "2. autopilot skill present with frontmatter"
F="$ROOT/skills/autopilot/SKILL.md"
[[ -f "$F" ]] && grep -q '^name:' "$F" && grep -q '^description:' "$F" && ok || bad "autopilot SKILL.md invalid"

step "3. autopilot-status skill present with frontmatter"
F="$ROOT/skills/autopilot-status/SKILL.md"
[[ -f "$F" ]] && grep -q '^name:' "$F" && grep -q '^description:' "$F" && ok || bad "autopilot-status SKILL.md invalid"

step "4. autopilot command present"
[[ -f "$ROOT/commands/autopilot.md" ]] && ok || bad "autopilot.md command missing"

step "5. ADR present with Accepted status"
ADR="$ROOT/docs/adrs/0001-autopilot-contract.md"
[[ -f "$ADR" ]] && grep -qE "^status:[[:space:]]*Accepted" "$ADR" && ok || bad "ADR missing or not Accepted"

step "6. 4-step pipeline referenced"
grep -qE "RETRIEVE|JUDGE|DISTILL|CONSOLIDATE" "$ROOT/docs/adrs/0001-autopilot-contract.md" && ok || bad "4-step pipeline not referenced"

printf "\n%s passed, %s failed\n" "$PASS" "$FAIL"
[[ $FAIL -eq 0 ]] || exit 1
