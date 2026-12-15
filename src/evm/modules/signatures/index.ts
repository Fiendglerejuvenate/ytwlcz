// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { registerSignaturesTools } from "./tools.js"
import { registerSignaturesPrompts } from "./prompts.js"

export function registerSignatures(server: McpServer) {
  registerSignaturesTools(server)
  registerSignaturesPrompts(server)
}
