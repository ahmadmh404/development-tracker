// V1
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp";

// V2
// import { McpServer } from "@modelcontextprotocol/server";

export const server = new McpServer(
  {
    name: "dev-tracker-app",
    version: "1.0.0",
  },
  {
    capabilities: { tools: {} },
  },
);
