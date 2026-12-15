// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/nirholas
 * @license MIT
 */
// src/tools/binance-staking/index.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerBinanceETHStakingApiTools } from "./ETH-staking-api/index.js";
import { registerBinanceSOLStakingApiTools } from "./SOL-staking-api/index.js";

export function registerBinanceStakingTools(server: McpServer) {
    registerBinanceETHStakingApiTools(server);
    registerBinanceSOLStakingApiTools(server);
}
