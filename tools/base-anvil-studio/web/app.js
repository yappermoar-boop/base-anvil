/**
 * Base Anvil Studio Client Logic
 */

let isAutoMining = false;
let autoInterval = null;

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  loadConfig();
  initListeners();
});

function initTabs() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p.id === `tab-${tab.dataset.tab}`));
    });
  });
}

async function loadConfig() {
  try {
    const res = await fetch('/api/config');
    const data = await res.json();

    const grid = document.getElementById('precompiles-container');
    grid.innerHTML = '';

    data.precompiles.forEach(p => {
      const card = document.createElement('div');
      card.className = 'precompile-card';
      card.innerHTML = `
        <div class="precompile-title">${p.name}</div>
        <div class="precompile-addr mono">${p.address}</div>
        <div class="text-muted" style="font-size: 0.85rem;">${p.description}</div>
      `;
      grid.appendChild(card);
    });
  } catch (e) {
    console.error(e);
  }
}

function initListeners() {
  document.getElementById('btn-mine-block').addEventListener('click', mineBlock);

  const autoBtn = document.getElementById('btn-toggle-auto');
  autoBtn.addEventListener('click', () => {
    if (isAutoMining) {
      clearInterval(autoInterval);
      isAutoMining = false;
      autoBtn.textContent = '▶️ Start Auto-Block Mining (1 block/sec)';
      autoBtn.className = 'btn btn-gradient btn-lg';
    } else {
      isAutoMining = true;
      autoBtn.textContent = '⏸️ Pause Base L2 Block Mining';
      autoBtn.className = 'btn btn-secondary btn-lg';
      mineBlock();
      autoInterval = setInterval(mineBlock, 1000);
    }
  });

  document.getElementById('gas-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const gasLimit = parseInt(document.getElementById('gas-limit').value);
    const calldataBytes = parseInt(document.getElementById('calldata-bytes').value);
    const box = document.getElementById('gas-json-box');

    try {
      const res = await fetch('/api/gas/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gasLimit, calldataBytes }),
      });
      const data = await res.json();
      box.textContent = JSON.stringify(data, null, 2);
    } catch (err) {
      box.textContent = `Error: ${err.message}`;
    }
  });
}

async function mineBlock() {
  try {
    const res = await fetch('/api/node/mine', { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      appendBlockRow(data.block);
    }
  } catch (e) {
    console.warn(e);
  }
}

function appendBlockRow(block) {
  const container = document.getElementById('blocks-container');
  const empty = container.querySelector('.empty-state');
  if (empty) container.innerHTML = '';

  const row = document.createElement('div');
  row.className = 'ledger-row';
  row.innerHTML = `
    <div>
      <div style="font-weight: 700; color: #fff;">Base L2 Block #${block.number.toLocaleString()}</div>
      <div class="mono text-muted" style="font-size: 0.72rem;">Hash: ${block.hash.slice(0, 16)}...</div>
    </div>
    <div style="text-align: right;">
      <div style="color: #0052ff; font-weight: 700; font-family: var(--font-mono);">${block.txCount} Txs Mined</div>
      <div class="mono text-muted" style="font-size: 0.72rem;">L1 Data Fee: ${block.l1DataFeeWei} wei</div>
    </div>
  `;
  container.insertBefore(row, container.firstChild);
}
