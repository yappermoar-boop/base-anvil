/**
 * Base Anvil Web Studio Server
 */

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { BASE_ANVIL_CONFIG } from '../config.js';
import { defaultBaseNode } from '../core/base-node.js';
import { defaultRpcEngine } from '../core/rpc-engine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_ROOT = path.join(__dirname, '../../web');

const app = express();
const PORT = process.env.PORT || 3425;

app.use(cors());
app.use(express.json());
app.use(express.static(WEB_ROOT));

// 1. Config & Precompiles
app.get('/api/config', (req, res) => {
  res.json({
    node: BASE_ANVIL_CONFIG.node,
    precompiles: BASE_ANVIL_CONFIG.basePrecompiles,
    rpcMethods: BASE_ANVIL_CONFIG.anvilMethods,
  });
});

// 2. Mine Base Block
app.post('/api/node/mine', (req, res) => {
  const block = defaultBaseNode.mineBlock(req.body);
  res.json({ success: true, block });
});

// 3. Mined Blocks History
app.get('/api/node/blocks', (req, res) => {
  res.json(defaultBaseNode.getMinedBlocks());
});

// 4. Calculate Base Gas Fees
app.post('/api/gas/calculate', (req, res) => {
  const fees = defaultBaseNode.calculateGasFees(req.body);
  res.json(fees);
});

// 5. JSON-RPC Console Endpoint
app.post('/api/rpc', (req, res) => {
  const { method, params } = req.body;
  const result = defaultRpcEngine.executeRpcMethod({ method, params });
  res.json({ jsonrpc: '2.0', id: 1, result });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🔵 Base Anvil Local L2 Node Studio Running!`);
    console.log(`🌐 Web Dashboard: http://localhost:${PORT}`);
    console.log(`⚡ Node Engine: Coinbase Base Anvil Fork (Chain ID 8453)`);
    console.log(`======================================================\n`);
  });
}

export default app;
