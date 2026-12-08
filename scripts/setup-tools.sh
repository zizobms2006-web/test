#!/usr/bin/env bash
# Installs the CLI tools behind the project skills: Agent Reach and Strix.
# Safe to re-run. Usage: bash scripts/setup-tools.sh
set -uo pipefail
export PATH="$HOME/.local/bin:$PATH"

if ! command -v uv >/dev/null 2>&1; then
  echo "[setup] installing uv"
  curl -LsSf https://astral.sh/uv/install.sh | sh
  export PATH="$HOME/.local/bin:$PATH"
fi

# Agent Reach — NOT the PyPI package of the same name; install from GitHub only.
if ! command -v agent-reach >/dev/null 2>&1; then
  echo "[setup] installing Agent Reach"
  uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip
fi
agent-reach setup >/dev/null 2>&1 && echo "[setup] Agent Reach ready" || echo "[setup] agent-reach setup failed"

# Strix CLI (needs Docker running + STRIX_LLM / LLM_API_KEY at scan time).
if ! command -v strix >/dev/null 2>&1; then
  echo "[setup] installing Strix"
  uv tool install strix-agent || curl -sSL https://strix.ai/install | bash
fi
command -v strix >/dev/null 2>&1 && echo "[setup] $(strix --version)"

docker info >/dev/null 2>&1 || echo "[setup] note: Docker is not running; Strix local scans need it (or use 'strix cloud')."
