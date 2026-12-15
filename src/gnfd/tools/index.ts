// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * @author nich
 * @website x.com/nichxbt
 * @github github.com/nirholas
 * @license Apache-2.0
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"

import { registerAccountTools } from "./account.js"
import { registerPaymentTools } from "./payment.js"
import { registerStorageTools } from "./storage.js"

export * from "./common.js"

/**
 * Register all Greenfield-related tools
 */
export function registerGnfdTools(server: McpServer) {
  registerAccountTools(server)
  registerStorageTools(server)
  registerPaymentTools(server)
}
