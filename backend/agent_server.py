# ADDED: one agent server for every guide page that runs a Google Antigravity agent. No React Native
# page shows how to serve its agent; each page's agent is mounted at /<page-id> with the adapter's
# create_antigravity_app (as the Antigravity quickstart's main.py does). The per-page Copilot Runtime
# (MyCopilotApp/runtime/pages-server.ts, 8332) reaches it with an HttpAgent. Port 8333 (harness port).
# Start: uv run --env-file .env --with httpx uvicorn agent_server:app --port 8333
from ag_ui_antigravity import create_antigravity_app

from agents.app_context import app_context_agent  # Agent Read-Only Context (verbatim doc copy)
from agents.gen_ui_tool_based import gen_ui_tool_based_agent
from agents.quickstart_agent import quickstart_agent
from agents.rn_governed_actions import governed_actions_agent
from agents.rn_hitl import hitl_in_chat_agent
from agents.rn_hitl_headless import hitl_headless_agent
from agents.rn_shared_state import shared_state_read_write_agent
from agents.rn_shared_state_rendering import task_board_agent
from agents.rn_tool_rendering import tool_rendering_agent
from agents.subagents import subagents_agent

app = create_antigravity_app(
    {
        # Chat pages: no agent on the page, the quickstart agent
        "/prebuilt-components": quickstart_agent(),
        "/markdown": quickstart_agent(),
        "/headless-ui": quickstart_agent(),
        "/multimodal-attachments": quickstart_agent(),
        # Frontend Tools and Components as Tools both show gen_ui_tool_based.py
        "/frontend-tools": gen_ui_tool_based_agent(),
        "/tool-based": gen_ui_tool_based_agent(),
        "/tool-rendering": tool_rendering_agent(),
        "/shared-state": shared_state_read_write_agent(),
        "/shared-state-rendering": task_board_agent(),
        "/agent-readonly": app_context_agent(),
        "/hitl": hitl_in_chat_agent(),
        "/hitl-headless": hitl_headless_agent(),
        "/governed-actions": governed_actions_agent(),
        "/subagents": subagents_agent(),
    },
    path="/",
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}
