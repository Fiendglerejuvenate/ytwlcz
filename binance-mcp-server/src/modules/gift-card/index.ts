// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/nirholas
 * @license MIT
 */
// src/modules/gift-card/index.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerBinanceGiftCardTools } from "../../tools/binance-gift-card/index.js";

export function registerGiftCard(server: McpServer) {
    registerBinanceGiftCardTools(server);
}
