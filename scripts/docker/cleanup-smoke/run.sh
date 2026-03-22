#!/usr/bin/env bash
set -euo pipefail

cd /repo

export KAI_STATE_DIR="/tmp/kai-test"
export KAI_CONFIG_PATH="${KAI_STATE_DIR}/kai.json"

echo "==> Build"
pnpm build

echo "==> Seed state"
mkdir -p "${KAI_STATE_DIR}/credentials"
mkdir -p "${KAI_STATE_DIR}/agents/main/sessions"
echo '{}' >"${KAI_CONFIG_PATH}"
echo 'creds' >"${KAI_STATE_DIR}/credentials/marker.txt"
echo 'session' >"${KAI_STATE_DIR}/agents/main/sessions/sessions.json"

echo "==> Reset (config+creds+sessions)"
pnpm kai reset --scope config+creds+sessions --yes --non-interactive

test ! -f "${KAI_CONFIG_PATH}"
test ! -d "${KAI_STATE_DIR}/credentials"
test ! -d "${KAI_STATE_DIR}/agents/main/sessions"

echo "==> Recreate minimal config"
mkdir -p "${KAI_STATE_DIR}/credentials"
echo '{}' >"${KAI_CONFIG_PATH}"

echo "==> Uninstall (state only)"
pnpm kai uninstall --state --yes --non-interactive

test ! -d "${KAI_STATE_DIR}"

echo "OK"
