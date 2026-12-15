// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { registerLendingTools } from "./tools.js"
import { registerLendingPrompts } from "./prompts.js"

export function registerLending(server: McpServer) {
  registerLendingTools(server)
  registerLendingPrompts(server)
}
