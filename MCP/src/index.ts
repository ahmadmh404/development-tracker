// V2
// import { StdioServerTransport } from "@modelcontextprotocol/server";

// V1
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio";

import { server } from "./server.js";
import "./tools/index.js";

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Projects Tracker MCP Server running on stdio");
}

main().catch((e) => {
  console.error("Fatal error in main: ", e);
  return;
});
