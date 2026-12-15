// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/nirholas
 * @license MIT
 */
// src/tools/binance-dual-investment/market-api/index.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerBinanceGetDualInvestmentProductList } from "./getDualInvestmentProductList.js";

export function registerBinanceDualInvestmentMarketApiTools(server: McpServer) {
    registerBinanceGetDualInvestmentProductList(server);
}
