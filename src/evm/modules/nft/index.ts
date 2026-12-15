// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"

import { registerNftTools } from "./tools.js"

export function registerNFT(server: McpServer) {
  registerNftTools(server)
}
