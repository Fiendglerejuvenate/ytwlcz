// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { registerMulticallTools } from "./tools.js"
import { registerMulticallPrompts } from "./prompts.js"

export function registerMulticall(server: McpServer) {
  registerMulticallTools(server)
  registerMulticallPrompts(server)
}
