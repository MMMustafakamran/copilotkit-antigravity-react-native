// ADDED: harness page table, id -> the page's own App (verbatim from the doc, or a marked stand-in),
// required lazily so a page whose code throws on import breaks only its own screen.
import type { ComponentType } from "react";

export const PAGE_APPS: Record<string, () => ComponentType> = {
  "quickstart": () => require("./quickstart/App").default,
  "prebuilt-components": () => require("./prebuilt-components/App").default,
  "markdown": () => require("./markdown/App").default,
  "headless-ui": () => require("./headless-ui/App").default,
  "multimodal-attachments": () => require("./multimodal-attachments/App").default,
  "frontend-tools": () => require("./frontend-tools/App").default,
  "tool-based": () => require("./tool-based/App").default,
  "tool-rendering": () => require("./tool-rendering/App").default,
  "shared-state": () => require("./shared-state/App").default,
  "shared-state-rendering": () => require("./shared-state-rendering/App").default,
  "agent-readonly": () => require("./agent-readonly/App").default,
  "hitl": () => require("./hitl/App").default,
  "hitl-headless": () => require("./hitl-headless/App").default,
  "governed-actions": () => require("./governed-actions/App").default,
  "subagents": () => require("./subagents/App").default,
};
