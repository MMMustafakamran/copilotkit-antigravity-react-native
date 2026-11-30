/**
 * One entry per tested page of https://docs.copilotkit.ai/react-native/google-antigravity, in sidebar
 * order. docUrl, demoUrl and the filename are derived from project.config.ts.
 * The route is the mirror's query (`?page=<id>`): actions/android.actions.ts opens that page's screen
 * on the emulator (copilotqa://page/<id>) and the demo window (actions/android-mirror.ts) shows it.
 * Prompts, send labels and extra steps come from tools/probe-prompts.json at take time.
 * Not registered (no screen): Generative UI overview (no code), Pausing the Agent for Input
 * ("Not available for Google Antigravity yet"), WebMCP (a no-op on React Native), Inspector (Backend).
 */
import { definePages } from '../core/types';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {};

export const PAGES = definePages([
  {
    id: 'quickstart', name: "Quickstart (React Native)", videoName: 'Quickstart',
    docPath: '', route: '?page=quickstart',
    ideFile: 'MyCopilotApp/package.json', startLine: 1, endLine: 68,
    extraTabs: [
      { filePath: 'MyCopilotApp/index.js', startLine: 1, endLine: 8 },
      { filePath: 'MyCopilotApp/server.ts', startLine: 1, endLine: 26 },
      { filePath: 'MyCopilotApp/pages/quickstart/App.tsx', startLine: 1, endLine: 16 },
      { filePath: 'MyCopilotApp/pages/quickstart/src/ChatScreen.tsx', startLine: 1, endLine: 82 },
    ],
    prompt: "Say hello in one short sentence",
  },
  {
    id: 'prebuilt-components', name: "Prebuilt Components", videoName: 'PrebuiltComponents',
    docPath: 'prebuilt-components', route: '?page=prebuilt-components',
    ideFile: 'MyCopilotApp/pages/prebuilt-components/DropInApp.tsx', startLine: 1, endLine: 21,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/prebuilt-components/PropsApp.tsx', startLine: 1, endLine: 19 },
      { filePath: 'MyCopilotApp/pages/prebuilt-components/BottomSheetApp.tsx', startLine: 1, endLine: 30 },
      { filePath: 'MyCopilotApp/pages/prebuilt-components/PopupApp.tsx', startLine: 1, endLine: 17 },
      { filePath: 'MyCopilotApp/pages/prebuilt-components/src/AssistantPopup.tsx', startLine: 1, endLine: 47 },
    ],
    prompt: "What can you do?",
  },
  {
    id: 'markdown', name: "Markdown Rendering", videoName: 'MarkdownRendering',
    docPath: 'custom-look-and-feel/markdown', route: '?page=markdown',
    ideFile: 'MyCopilotApp/pages/markdown/src/AssistantBubble.tsx', startLine: 1, endLine: 19,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/markdown/src/ChatScreen.tsx', startLine: 1, endLine: 69 },
      { filePath: 'MyCopilotApp/pages/markdown/App.tsx', startLine: 1, endLine: 13 },
    ],
    prompt: "Reply with a heading, a bulleted list, bold text and a link",
  },
  {
    id: 'headless-ui', name: "Headless UI", videoName: 'HeadlessUi',
    docPath: 'custom-look-and-feel/headless-ui', route: '?page=headless-ui',
    ideFile: 'MyCopilotApp/pages/headless-ui/src/ChatScreen.tsx', startLine: 1, endLine: 130,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/headless-ui/App.tsx', startLine: 1, endLine: 26 },
    ],
    prompt: "What can you help me with? Answer in two sentences.",
  },
  {
    id: 'multimodal-attachments', name: "Multimodal Attachments", videoName: 'MultimodalAttachments',
    docPath: 'multimodal-attachments', route: '?page=multimodal-attachments',
    ideFile: 'MyCopilotApp/pages/multimodal-attachments/src/ChatScreen.tsx', startLine: 1, endLine: 105,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/multimodal-attachments/App.tsx', startLine: 1, endLine: 14 },
    ],
    prompt: "what is in this image?",
  },
  {
    id: 'frontend-tools', name: "Frontend Tools", videoName: 'FrontendTools',
    docPath: 'frontend-tools', route: '?page=frontend-tools',
    ideFile: 'MyCopilotApp/pages/frontend-tools/src/TaskScreen.tsx', startLine: 1, endLine: 26,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/frontend-tools/App.tsx', startLine: 1, endLine: 19 },
      { filePath: 'backend/agents/gen_ui_tool_based.py', startLine: 1, endLine: 23 },
    ],
    prompt: "show only open tasks",
  },
  {
    id: 'tool-based', name: "Components as Tools", videoName: 'ComponentsAsTools',
    docPath: 'generative-ui/tool-based', route: '?page=tool-based',
    ideFile: 'MyCopilotApp/pages/tool-based/src/BarChart.tsx', startLine: 1, endLine: 39,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/tool-based/src/ChatScreen.tsx', startLine: 1, endLine: 14 },
      { filePath: 'backend/agents/gen_ui_tool_based.py', startLine: 1, endLine: 23 },
    ],
    prompt: "show me a bar chart of quarterly sales",
  },
  {
    id: 'tool-rendering', name: "Tool Call Rendering", videoName: 'ToolCallRendering',
    docPath: 'generative-ui/tool-rendering', route: '?page=tool-rendering',
    ideFile: 'MyCopilotApp/pages/tool-rendering/src/WeatherCard.tsx', startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/tool-rendering/src/ToolCallCard.tsx', startLine: 1, endLine: 20 },
      { filePath: 'backend/agents/rn_tool_rendering.py', startLine: 1, endLine: 92 },
    ],
    prompt: "what is the weather in San Francisco",
  },
  {
    id: 'shared-state', name: "Shared State", videoName: 'SharedState',
    docPath: 'shared-state', route: '?page=shared-state',
    ideFile: 'MyCopilotApp/pages/shared-state/src/NotesCard.tsx', startLine: 1, endLine: 36,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/shared-state/src/LanguageButton.tsx', startLine: 1, endLine: 26 },
      { filePath: 'backend/agents/rn_shared_state.py', startLine: 1, endLine: 39 },
    ],
    prompt: "Remember that I love hiking",
  },
  {
    id: 'shared-state-rendering', name: "Render agent state in your app", videoName: 'RenderAgentStateInYourApp',
    docPath: 'shared-state/rendering-in-app', route: '?page=shared-state-rendering',
    ideFile: 'MyCopilotApp/pages/shared-state-rendering/src/TaskBoard.tsx', startLine: 1, endLine: 60,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/shared-state-rendering/App.tsx', startLine: 1, endLine: 26 },
    ],
    prompt: "Add a task called Write the launch post",
  },
  {
    id: 'agent-readonly', name: "Agent Read-Only Context", videoName: 'AgentReadOnlyContext',
    docPath: 'shared-state/agent-readonly', route: '?page=agent-readonly',
    ideFile: 'MyCopilotApp/pages/agent-readonly/src/ProfileScreen.tsx', startLine: 1, endLine: 29,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/agent-readonly/App.tsx', startLine: 1, endLine: 32 },
      { filePath: 'backend/agents/app_context.py', startLine: 1, endLine: 17 },
    ],
    prompt: "What is my name?",
  },
  {
    id: 'hitl', name: "HITL Overview", videoName: 'HitlOverview',
    docPath: 'human-in-the-loop', route: '?page=hitl',
    ideFile: 'MyCopilotApp/pages/hitl/src/MeetingApproval.tsx', startLine: 1, endLine: 44,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/hitl/App.tsx', startLine: 1, endLine: 23 },
      { filePath: 'backend/agents/rn_hitl.py', startLine: 1, endLine: 17 },
    ],
    prompt: "Book a meeting with Alex about the launch.",
  },
  {
    id: 'hitl-headless', name: "Headless Interrupts", videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: '?page=hitl-headless',
    ideFile: 'MyCopilotApp/pages/hitl-headless/src/MeetingRequestPanel.tsx', startLine: 1, endLine: 50,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/hitl-headless/App.tsx', startLine: 1, endLine: 18 },
    ],
    prompt: "Book a call about onboarding.",
  },
  {
    id: 'governed-actions', name: "Governed Action Approval UI", videoName: 'GovernedActionApprovalUi',
    docPath: 'human-in-the-loop/governed-actions', route: '?page=governed-actions',
    ideFile: 'MyCopilotApp/pages/governed-actions/src/GovernedActionTool.tsx', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/governed-actions/src/GovernedActionCard.tsx', startLine: 1, endLine: 56 },
      { filePath: 'MyCopilotApp/pages/governed-actions/src/GovernedActionApproval.tsx', startLine: 1, endLine: 40 },
      { filePath: 'backend/agents/rn_governed_actions.py', startLine: 1, endLine: 60 },
    ],
    prompt: "Send an email to alex at example.com saying the launch is Friday.",
  },
  {
    id: 'subagents', name: "Sub-agents", videoName: 'SubAgents',
    docPath: 'multi-agent/subagents', route: '?page=subagents',
    ideFile: 'backend/agents/subagents.py', startLine: 1, endLine: 111,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/subagents/App.tsx', startLine: 1, endLine: 34 },
    ],
    prompt: "Write a short paragraph about solar energy",
  },
]);
