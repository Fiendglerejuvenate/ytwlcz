// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/nirholas
 * @license MIT
 */
//src/tools/binance-wallet/others-api/index.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerBinanceWalletSystemStatus } from "./systemStatus.js";
import { registerBinanceWalletGetSymbolsDelistScheduleForSpot } from "./getSymbolsDelistScheduleForSpot.js";

export function registerBinanceWalletOthersApiTools(server: McpServer) {
    registerBinanceWalletSystemStatus(server);
    registerBinanceWalletGetSymbolsDelistScheduleForSpot(server);
    
}