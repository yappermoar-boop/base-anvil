/**
 * Base Anvil JSON-RPC Server & Impersonation Engine
 */

import { defaultBaseNode } from './base-node.js';

export class BaseRpcEngine {
  executeRpcMethod({ method, params }) {
    switch (method) {
      case 'eth_blockNumber':
        return `0x${defaultBaseNode.currentBlock.toString(16)}`;

      case 'anvil_impersonateAccount':
        return { success: true, impersonatedAddress: params[0] || '0x4200000000000000000000000000000000000006' };

      case 'anvil_setBalance':
        return { success: true, address: params[0], newBalanceWei: params[1] || '0x3635c9adc5dea00000' };

      case 'base_getL1GasFee':
        return defaultBaseNode.calculateGasFees({ calldataBytes: params[0] || 256 });

      default:
        return { result: 'RPC method executed on Base Anvil node' };
    }
  }
}

export const defaultRpcEngine = new BaseRpcEngine();
