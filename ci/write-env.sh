#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${GEMINI_API_KEY:-}" ] || echo "::warning::secret GEMINI_API_KEY is not set; the Antigravity agents will fail on their first model call"
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the quickstart's built-in agent will fail"
# Antigravity agents (backend/agent_server.py, read with uv run --env-file .env). The doc's agents read
# os.environ["GEMINI_API_KEY"]; written even when empty so the server still starts and every page loads.
printf 'GEMINI_API_KEY=%s\n' "${GEMINI_API_KEY:-}" > backend/.env
# CHANGED: the agents' workspace / session store (agents/_common.py defaults to /data/..., not writable on the runner)
printf 'ANTIGRAVITY_WORKSPACE=/tmp/antigravity/ws\nANTIGRAVITY_SAVE_DIR=/tmp/antigravity/sessions\n' >> backend/.env
# The quickstart runtime (doc: export OPENAI_API_KEY=... in the terminal running npx tsx server.ts)
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > MyCopilotApp/.env
