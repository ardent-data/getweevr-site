#!/usr/bin/env bash
# One-time setup after the dev container is created.
set -euo pipefail

workspace="$(cd "$(dirname "$0")/.." && pwd)"
cd "$workspace"

sudo chown node:node "$HOME/.config/gh" "$HOME/.claude" "$workspace/node_modules"
git config --global --add safe.directory "$workspace"

# Saved to a file first so a failed download stops the script.
installer="$(mktemp)"
curl -fsSL -o "$installer" https://claude.ai/install.sh
bash "$installer"
rm -f "$installer"

npm ci
