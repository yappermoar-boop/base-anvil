/**
 * Base Anvil Node & Gas Unit Tests
 */

import { defaultBaseNode } from '../src/core/base-node.js';
import { defaultRpcEngine } from '../src/core/rpc-engine.js';

async function runBaseAnvilTests() {
  console.log('Testing Coinbase Base Anvil Local L2 Node Engine...');

  // 1. Mine Block
  const block = defaultBaseNode.mineBlock();
  if (!block.hash || !block.number) {
    throw new Error('Base Anvil block mining failed');
  }

  // 2. Calculate Gas Fees
  const fees = defaultBaseNode.calculateGasFees({ gasLimit: 100000, calldataBytes: 128 });
  if (!fees.totalFeeEth) {
    throw new Error('Base L1/L2 gas calculation failed');
  }

  // 3. RPC Execution
  const rpcRes = defaultRpcEngine.executeRpcMethod({ method: 'eth_blockNumber' });
  if (!rpcRes) {
    throw new Error('Base Anvil JSON-RPC execution failed');
  }

  console.log(`✅ Base Anvil Local L2 Block #${block.number} & Gas Calculator Verified!`);
}

runBaseAnvilTests().catch(e => {
  console.error('❌ Base Anvil Test Failed:', e);
  process.exit(1);
});
