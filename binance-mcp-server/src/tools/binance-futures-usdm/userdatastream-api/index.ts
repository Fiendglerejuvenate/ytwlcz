// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/nirholas
 * @license MIT
 */
// src/tools/binance-futures-usdm/userdatastream-api/index.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerBinanceFuturesCreateListenKey } from "./createListenKey.js";
import { registerBinanceFuturesKeepAliveListenKey } from "./keepAliveListenKey.js";
import { registerBinanceFuturesCloseListenKey } from "./closeListenKey.js";

export function registerBinanceFuturesUserDataStreamApiTools(server: McpServer) {
    // User Data Stream (Listen Key) Management
    registerBinanceFuturesCreateListenKey(server);
    registerBinanceFuturesKeepAliveListenKey(server);
    registerBinanceFuturesCloseListenKey(server);
}
