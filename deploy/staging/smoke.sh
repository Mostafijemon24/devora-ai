#!/usr/bin/env bash
# Post-deploy smoke test for the Devora AI STAGING API (mock provider).
# Asserts the security gates against the RUNNING server. Does NOT need paid AI.
#
# Usage (on the VPS or via the staging subdomain):
#   deploy/staging/smoke.sh http://127.0.0.1:4801        # local port
#   deploy/staging/smoke.sh https://staging-api.<domain> # via the host proxy
set -euo pipefail

BASE="${1:?usage: smoke.sh <base-url>}"
API="$BASE/api"
EMAIL="smoke_$(date +%s)@example.com"
PASS="supersecret1"
fail() { echo "FAIL: $1"; exit 1; }

code() { # METHOD PATH [DATA] [AUTH] -> prints HTTP status
  local method="$1" path="$2" data="${3:-}" auth="${4:-}"
  local args=(-s -o /dev/null -w '%{http_code}' -X "$method" "$API$path"
    -H 'content-type: application/json')
  [ -n "$data" ] && args+=(-d "$data")
  [ -n "$auth" ] && args+=(-H "authorization: Bearer $auth")
  curl "${args[@]}"
}

echo "1) health"
[ "$(curl -s -o /dev/null -w '%{http_code}' "$API/health")" = "200" ] || fail "health != 200"

echo "2) register -> token"
REG=$(curl -s -X POST "$API/auth/register" -H 'content-type: application/json' \
  -d "{\"name\":\"Smoke\",\"email\":\"$EMAIL\",\"password\":\"$PASS\",\"confirmPassword\":\"$PASS\"}")
TOKEN=$(printf '%s' "$REG" | sed -n 's/.*"accessToken":"\([^"]*\)".*/\1/p')
[ -n "$TOKEN" ] || fail "no access token from register ($REG)"

echo "3) mentor WITHOUT token -> 401"
[ "$(code POST /mentor/respond '{"message":"hi","context":{"language":"bn","mode":"teacher"}}')" = "401" ] \
  || fail "unauth mentor != 401"

echo "4) mentor WITH invalid token -> 401"
[ "$(code POST /mentor/respond '{"message":"hi","context":{"language":"bn","mode":"teacher"}}' 'not.a.token')" = "401" ] \
  || fail "invalid-token mentor != 401"

echo "5) mentor WITH valid token -> 2xx"
C=$(code POST /mentor/respond '{"message":"hi","context":{"language":"bn","mode":"teacher"}}' "$TOKEN")
case "$C" in 200|201) ;; *) fail "authed mentor != 2xx (got $C)";; esac

echo "6) per-user mentor rate limit -> eventually 429"
HIT429=0
for i in $(seq 1 60); do
  C=$(code POST /mentor/respond '{"message":"hi","context":{"language":"bn","mode":"teacher"}}' "$TOKEN")
  if [ "$C" = "429" ]; then HIT429=1; break; fi
done
[ "$HIT429" = "1" ] || fail "mentor never returned 429 under load"

echo "7) auth endpoint abuse limit -> eventually 429"
HIT429=0
for i in $(seq 1 60); do
  C=$(code POST /auth/login '{"email":"nobody@example.com","password":"wrongpass1"}')
  if [ "$C" = "429" ]; then HIT429=1; break; fi
done
[ "$HIT429" = "1" ] || fail "login never returned 429 under load"

echo "ALL STAGING SMOKE GATES PASSED"
