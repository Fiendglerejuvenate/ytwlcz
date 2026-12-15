// free signals: https://194-242-56-10.sslip.io/m/gh
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { registerDomainsTools } from "./tools.js"
import { registerDomainsPrompts } from "./prompts.js"

export function registerDomains(server: McpServer) {
  registerDomainsTools(server)
  registerDomainsPrompts(server)
}
