# HARNESS: Prebuilt Components, Markdown, Headless UI and Multimodal Attachments show no agent at all.
# Each serves the Antigravity quickstart agent (docs.copilotkit.ai/google-antigravity quickstart, main.py),
# one instance per page, mounted by agent_server.py.
import os

from ag_ui_antigravity import AntigravityAgent


def quickstart_agent() -> AntigravityAgent:
    return AntigravityAgent(
        model="gemini-2.5-flash-lite",  # CHANGED: cheapest Gemini for cost while building (doc uses gemini-2.5-flash)
        api_key=os.environ["GEMINI_API_KEY"],
        system_instructions="You are a helpful assistant embedded in a CopilotKit app.",
        workspaces=["/srv/agents/w1"],
    )
