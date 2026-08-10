/**
 * Base Anvil Node & L2 Precompiles Configuration
 */

export const BASE_ANVIL_CONFIG = {
  node: {
    name: 'Base Anvil Local L2 Node',
    upstream: 'Foundry Anvil (Base L2 Engine)',
    chainId: 8453, // Base Mainnet Chain ID
    forkUrl: 'https://mainnet.base.org',
    blockTimeSec: 2,
  },
  basePrecompiles: [
    {
      address: '0x4200000000000000000000000000000000000015',
      name: 'L1Block Precompile',
      description: 'Provides L1 block hash, sequence number, and L1 blob base fee to Base L2 contracts.',
    },
    {
      address: '0x4200000000000000000000000000000000000011',
      name: 'OptimismMintableERC20Factory',
      description: 'Standard L2 token factory for bridging ERC20s between Ethereum L1 and Base L2.',
    },
    {
      address: '0x4200000000000000000000000000000000000020',
      name: 'B20Factory Precompile',
      description: 'Base-native account abstraction and permission registry precompile.',
    },
  ],
  anvilMethods: [
    'eth_blockNumber',
    'eth_sendTransaction',
    'eth_estimateGas',
    'anvil_impersonateAccount',
    'anvil_setBalance',
    'anvil_mine',
    'base_getL1GasFee',
  ],
};
