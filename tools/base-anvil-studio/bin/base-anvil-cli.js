#!/usr/bin/env node

/**
 * Base Anvil CLI
 */

import { defaultBaseNode } from '../src/core/base-node.js';
import { defaultRpcEngine } from '../src/core/rpc-engine.js';

const args = process.argv.slice(2);
const command = args[0] || 'help';

async function main() {
  switch (command.toLowerCase()) {
    case 'mine': {
      console.log('\n⛏️  Mining Block on Local Base Anvil L2 Node...');
      const block = defaultBaseNode.mineBlock();
      console.log(`  Block Number: #${block.number}`);
      console.log(`  Block Hash:   ${block.hash}`);
      console.log(`  Transactions: ${block.txCount}`);
      console.log(`  L1 Data Fee:  ${block.l1DataFeeWei} wei\n`);
      break;
    }

    case 'gas': {
      const bytes = parseInt(args[1] || '256');
      console.log(`\n⛽ Calculating Base L1 Data Fee + L2 Gas for ${bytes} bytes calldata...`);
      const fees = defaultBaseNode.calculateGasFees({ calldataBytes: bytes });
      console.log(`  L1 Data Fee (Blob): ${fees.l1DataFeeEth}`);
      console.log(`  L2 Execution Fee:   ${fees.l2ExecutionFeeEth}`);
      console.log(`  Total Base Fee:     ${fees.totalFeeEth}`);
      console.log(`  Savings vs L1:      ${fees.savingsVsEthereum}\n`);
      break;
    }

    case 'studio': {
      console.log('\n🌐 Launching Base Anvil Studio on :3425...');
      await import('../src/server/app.js');
      break;
    }

    default: {
      console.log(`
╔══════════════════════════════════════════════════════════════════╗
║               🔵 BASE ANVIL LOCAL L2 NODE CLI                    ║
║    Foundry Anvil Fork & Base Precompile Simulation Suite         ║
╚══════════════════════════════════════════════════════════════════╝

Commands:
  base-anvil-cli mine                   Mine a new block on local Base Anvil L2 node
  base-anvil-cli gas [calldataBytes]    Calculate Base L1 Data Fee + L2 gas costs
  base-anvil-cli studio                 Launch Interactive Web Studio on :3425
      `);
      break;
    }
  }
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
