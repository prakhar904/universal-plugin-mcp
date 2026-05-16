import { definePlugin } from "@opencalw/plugin-sdk";

export const mcpPlugin = definePlugin({
  id: "mcp",
  name: "MCP Gateway",
  version: "0.1.0",
  scopes: ["mcp.registry", "mcp.tools.invoke"],
  tools: [
    {
      name: "listServers",
      description: "List mock MCP servers",
      async run() {
        return [
          { id: "filesystem", status: "connected" },
          { id: "github", status: "disconnected" }
        ];
      }
    }
  ]
});
