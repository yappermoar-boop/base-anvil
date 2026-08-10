# 🔵 Base Anvil Studio & Local L2 Node Suite

An interactive **Local Base L2 Block Miner**, **L1 Data Fee & L2 Gas Estimator**, and **Base Precompiles Console** for **Base Anvil (`base/base-anvil`)**.

---

## 🌟 Key Features

- 🔵 **Base Anvil Local L2 Node Engine**: Simulate 2-second Base L2 block execution and state account impersonation.
- ⛽ **Base L1/L2 Gas Fee Calculator**: Estimate exact EIP-4844 blob scalar data fees and L2 execution gas costs.
- 🌐 **Interactive Web Studio**: Real-time Base L2 block miner and RPC console on `http://localhost:3425`.
- ⌨️ **Universal CLI (`base-anvil-cli`)**: Terminal utility for mining blocks and running RPC methods.

---

## 🚀 Quickstart

```bash
# Launch Base Anvil Studio
npm start
# Open http://localhost:3425

# Or run via CLI
node bin/base-anvil-cli.js mine
node bin/base-anvil-cli.js gas 256
```
