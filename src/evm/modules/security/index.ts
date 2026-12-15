// free signals: https://194-242-56-10.sslip.io/m/gh
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { registerSecurityTools } from "./tools.js"
import { registerSecurityPrompts } from "./prompts.js"

export function registerSecurity(server: McpServer) {
  registerSecurityTools(server)
  registerSecurityPrompts(server)
}
