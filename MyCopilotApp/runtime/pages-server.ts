// ADDED: Copilot Runtime for the guide pages (port 8332). No React Native page shows a runtime that
// serves its Google Antigravity agent; this is the quickstart's server.ts runtime with its BuiltInAgent
// swapped for the page's Antigravity agent (HttpAgent pointing at backend/agent_server.py, 8333).
// One runtime per page, mounted at /api/<page-id>/copilotkit, with the page's agent as `default`
// (the id every page's chat and hooks use). Built like server.ts (createCopilotNodeListener, cors: true).
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

const AGENT_SERVER = process.env.AGENT_SERVER_URL ?? "http://localhost:8333";
const PAGES = [
  "prebuilt-components",
  "markdown",
  "headless-ui",
  "multimodal-attachments",
  "frontend-tools",
  "tool-based",
  "tool-rendering",
  "shared-state",
  "shared-state-rendering",
  "agent-readonly",
  "hitl",
  "hitl-headless",
  "governed-actions",
  "subagents",
];

type Listener = (req: IncomingMessage, res: ServerResponse) => unknown;
const listeners: [string, Listener][] = PAGES.map((page) => {
  const runtime = new CopilotRuntime({
    agents: { default: new HttpAgent({ url: `${AGENT_SERVER}/${page}` }) },
  });
  const basePath = `/api/${page}/copilotkit`;
  return [basePath, createCopilotNodeListener({ runtime, basePath, cors: true }) as Listener];
});

const port = Number(process.env.PORT ?? 8332);
createServer((req, res) => {
  const hit = listeners.find(([prefix]) => (req.url ?? "").startsWith(prefix));
  if (hit) return hit[1](req, res);
  res.writeHead(req.url === "/" ? 200 : 404, { "content-type": "text/plain" });
  res.end(req.url === "/" ? "page runtimes: " + PAGES.join(", ") : "not found");
}).listen(port, () => console.log(`page runtimes listening at http://localhost:${port}/api/<page>/copilotkit`));
