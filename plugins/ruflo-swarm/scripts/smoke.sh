#!/usr/bin/env bash
# Structural smoke test for ruflo-swarm v0.2.0
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PASS=0
FAIL=0

step() { printf "→ %s ... " "$1"; }
ok()   { printf "PASS\n"; PASS=$((PASS+1)); }
bad()  { printf "FAIL: %s\n" "$1"; FAIL=$((FAIL+1)); }

step "1. plugin.json declares ruflo-swarm"
grep -q '"name".*ruflo-swarm' "$ROOT/.claude-plugin/plugin.json" && ok || bad "name mismatch"

step "2. queen agent present"
[[ -f "$ROOT/agents/queen.md" ]] && ok || bad "queen.md missing"

step "3. swarm-create skill has required frontmatter"
F="$ROOT/skills/swarm-create/SKILL.md"
[[ -f "$F" ]] && grep -q '^name:' "$F" && grep -q '^description:' "$F" && ok || bad "swarm-create SKILL.md invalid"

step "4. swarm-monitor skill has required frontmatter"
F="$ROOT/skills/swarm-monitor/SKILL.md"
[[ -f "$F" ]] && grep -q '^name:' "$F" && grep -q '^description:' "$F" && ok || bad "swarm-monitor SKILL.md invalid"

step "5. swarm command present"
[[ -f "$ROOT/commands/swarm.md" ]] && ok || bad "swarm.md command missing"

step "6. ADR present with Accepted status"
ADR="$ROOT/docs/adrs/0001-swarm-contract.md"
[[ -f "$ADR" ]] && grep -qE "^status:[[:space:]]*Accepted" "$ADR" && ok || bad "ADR missing or not Accepted"

printf "\n%s passed, %s failed\n" "$PASS" "$FAIL"
[[ $FAIL -eq 0 ]] || exit 1
