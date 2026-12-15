// free signals: https://194-242-56-10.sslip.io/m/gh
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"

import { registerTokenPrompts } from "./prompts.js"
import { registerTokenTools } from "./tools.js"

export function registerTokens(server: McpServer) {
  registerTokenTools(server)
  registerTokenPrompts(server)
}
