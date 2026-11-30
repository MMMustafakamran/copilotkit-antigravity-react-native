# Findings: CopilotKit docs, Google Antigravity + React Native

Open doc defects for https://docs.copilotkit.ai/react-native/google-antigravity, found by following each page verbatim in this harness (Android emulator; iOS is not tested). Statuses are not yet confirmed by a probe run on this repo's CI (`"probed": false` in `assignment.json`).

Stack: `@copilotkit/react-native` 1.90.2, `@copilotkit/runtime` 1.90.2, `@ag-ui/client` 1.0.5, React Native 0.88.1 (React Native CLI), React 19.3.0, Expo 58.0.26 (Expo modules), `react-native-streamdown` 0.3.0, `react-native-worklets` 0.14.0, `react-native-reanimated` 4.8.0, `@babel/core` 7.29.13 / `@babel/traverse` 7.29.14 (pinned) · `ag-ui-antigravity` 0.2.1, `google-antigravity` 0.1.24, `google-genai` 3.6.1, FastAPI 0.165.0 (backend/uv.lock) · Node 26.7.0, npm 12, Python 3.13 · Android emulator API 36 (x86_64) · Microsoft Windows 11 Pro · docs snapshot 2026-12-01.

## Dev blockers

### [React Native (Quickstart)](https://docs.copilotkit.ai/react-native/google-antigravity)

**#1** The Antigravity quickstart never gives an Antigravity agent server. The page sits under Google Antigravity, but its only runtime registers a built-in OpenAI agent, and no step shows how to serve the Antigravity agent or connect it to the runtime.
- **Doc:** `default: new BuiltInAgent({ model: "openai:gpt-6-luna", ... })` in `server.ts`; "The runtime from the quickstart hosts a `BuiltInAgent`".
- **Result:** following the page gives a working chat on OpenAI, not on Antigravity. The missing piece is the Antigravity agent server (`create_antigravity_app`) and its `HttpAgent` wiring, which the reader has to work out alone.
- **Confirmed by harness:** every guide page runs on `HttpAgent({ url: "http://localhost:8333/<page>" })` in an `ADDED:` runtime (`MyCopilotApp/runtime/pages-server.ts`) plus `backend/agent_server.py`.

### [HITL Overview](https://docs.copilotkit.ai/react-native/google-antigravity/human-in-the-loop)

**#10** Tapping a slot does nothing: no confirmation, the card stays open.
- **Doc:** "Tap a slot, and the agent confirms the time you picked."
- **Result:** the card "Pick a time for Launch" with "Tue 9 AM" / "Wed 2 PM" / "None of these work" appears; tapping a slot sends no follow-up request to the agent, the card never shows `Done:` and no assistant message appears. The same `useHumanInTheLoop` pattern resolves on Governed Action Approval UI, so the gap is in this page's sample on React Native.
- Minor: `agents._common` is never shown; the agent prompt says `book_call` while the frontend registers `schedule_meeting`.

### [Sub-agents](https://docs.copilotkit.ai/react-native/google-antigravity/multi-agent/subagents)

**#14** The delegation log frontend is React web code only, and the server needs an uninstalled package.
- **Doc:** "On the frontend, the delegation log is a reactive render of the `delegations` slot." (no React Native snippet follows); install step `pip install ag-ui-antigravity google-antigravity`.
- **Result:** the reader has to write the whole React Native UI; the agent module imports `httpx`, which the install step never names (`ModuleNotFoundError` without it).
- **Confirmed by harness:** with a harness log (`ADDED:` `DelegationLog` in `MyCopilotApp/pages/subagents/App.tsx`, `useAgent` + `agent.state.delegations`) and `httpx` added (`uv run --with httpx` in `start-all.sh`), the supervisor delegates (research, writing, critique) and the log fills.
- Minor: the text refers to "The LangGraph excerpt above" and "the Built-in Agent example", neither on the page.

## Minor notes

- **#15** Prebuilt Components / Markdown: a fresh install today resolves `@babel/core` / `@babel/traverse` 7.29.16, which makes every reply rendered with `@copilotkit/react-native/components` crash (`[Worklets] Tried to synchronously call a Remote Function`, from `remend`). Pinned in the harness to 7.29.13 / 7.29.14.
- **#3** Quickstart: `App.tsx` has no safe area; the first chat message renders under the Android status bar.
- **#2** Tool Call Rendering: the agent snippet uses `search_flights`, `get_stock_price`, `roll_d20`, `SYSTEM_PROMPT` and `build` but shows only `get_weather` (filled in from the showcase in `backend/agents/rn_tool_rendering.py`).
- **#4** Prebuilt Components (and Markdown, Frontend Tools, Components as Tools, Tool Call Rendering, Render agent state in your app): the `/components` chat needs `@gorhom/bottom-sheet`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-streamdown` (+ its peers `react-native-worklets`, `react-native-enriched-markdown`, `remend`); the page lists them in a table but gives no install command.
- **#5** Prebuilt Components / Markdown: `react-native-streamdown` needs its Worklets Bundle Mode setup (`babel.config.js` + `metro.config.js`); the page only says to follow the library's guide. Without it every reply crashes ("[Worklets] Tried to synchronously call a Remote Function"). Harness applies the library's README setup.
- **#6** Frontend Tools: the agent step copies the Components as Tools chart agent ("call `render_bar_chart` or `render_pie_chart`") and never mentions `filter_tasks`; the tool is still called because the adapter forwards frontend tools.
- **#7** Components as Tools: the agent prompt also tells the model to call `render_pie_chart`, which the frontend never registers.
- **#9** Multimodal Attachments: the quick start leaves `{/* Your message list goes here */}` with no list (harness reuses the quickstart FlatList); on `expo-file-system` 19+ the callout's legacy `onUpload` reader is needed.
- **#12** Headless Interrupts: `./src/ChatScreen` is imported but never shown.
- **#13** Governed Action Approval UI: the only agent shown is LangGraph (`interrupt()`, `deliver_email` undefined); the page is run with a quickstart-style Antigravity agent whose prompt names `approve_governed_action` (`backend/agents/rn_governed_actions.py`, HARNESS).
- Shared State, Agent Read-Only Context, Tool Call Rendering, HITL Overview, Render agent state in your app: `agents._common` (`build`) is imported or called and never published (harness copy from the CopilotKit showcase in `backend/agents/_common.py`).
- Dead links: `generative-ui/state-rendering` (from Generative UI) and `shared-state/streaming` (from Shared State, Render agent state in your app, Agent Read-Only Context, Sub-agents) return 404.
