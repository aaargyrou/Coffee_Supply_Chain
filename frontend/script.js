const API_BASE = "https://vigilant-space-waffle-45jj6vpj5j93qpx9-8000.app.github.dev";

let selectedBatchId = null;
let isLoading = false;
let currentAccount = null;

function byId(id) {
  return document.getElementById(id);
}

function displayData(data) {
  const output = byId("output");
  if (output) {
    output.textContent = JSON.stringify(data, null, 2);
  }
}

function setLoadingState(title = "Loading data...") {
  isLoading = true;

  const resultTitle = byId("resultTitle");
  const insightCards = byId("insightCards");
  const prettyOutput = byId("prettyOutput");
  const output = byId("output");

  if (resultTitle) {
    resultTitle.textContent = title;
  }

  if (insightCards) {
    insightCards.innerHTML = `
      <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
        <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Status</p>
        <p class="text-xl font-semibold text-[#fff4ea] mt-2">Loading</p>
      </div>
      <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
        <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Request</p>
        <p class="text-xl font-semibold text-[#fff4ea] mt-2">In Progress</p>
      </div>
      <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
        <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">View</p>
        <p class="text-xl font-semibold text-[#fff4ea] mt-2">Updating</p>
      </div>
    `;
  }

  if (prettyOutput) {
    prettyOutput.innerHTML = `
      <div class="flex items-center gap-3 mb-4">
        <span class="text-2xl animate-pulse">☕</span>
        <h3 class="text-xl font-semibold">Brewing your dashboard data</h3>
      </div>
      <div class="space-y-3">
        <div class="h-4 rounded-full bg-[#d9b99a]/40 animate-pulse"></div>
        <div class="h-4 rounded-full bg-[#d9b99a]/30 animate-pulse w-11/12"></div>
        <div class="h-4 rounded-full bg-[#d9b99a]/20 animate-pulse w-10/12"></div>
      </div>
    `;
  }

  if (output) {
    output.textContent = "Loading...";
  }
}

function clearLoadingState() {
  isLoading = false;
}

function setSelectedBatch(batchId) {
  selectedBatchId = batchId;

  const selectedBatchLabel = byId("selectedBatchLabel");
  if (selectedBatchLabel) {
    selectedBatchLabel.textContent = `Batch ${batchId}`;
  }

  const cards = document.querySelectorAll(".batch-card");
  cards.forEach((card) => {
    if (card.dataset.batchId === String(batchId)) {
      card.classList.add("ring-2", "ring-[#8c6144]", "scale-[1.01]");
    } else {
      card.classList.remove("ring-2", "ring-[#8c6144]", "scale-[1.01]");
    }
  });
}

function displayError(message) {
  clearLoadingState();

  const resultTitle = byId("resultTitle");
  const insightCards = byId("insightCards");
  const prettyOutput = byId("prettyOutput");
  const output = byId("output");

  if (resultTitle) {
    resultTitle.textContent = "Request Error";
  }

  if (insightCards) {
    insightCards.innerHTML = `
      <div class="rounded-3xl bg-red-500/10 border border-red-300/20 p-5">
        <p class="text-xs uppercase tracking-[0.2em] text-red-200/70">Status</p>
        <p class="text-xl font-semibold text-white mt-2">Failed</p>
      </div>
      <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
        <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Cause</p>
        <p class="text-xl font-semibold text-[#fff4ea] mt-2">Fetch Error</p>
      </div>
      <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
        <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Action</p>
        <p class="text-xl font-semibold text-[#fff4ea] mt-2">Check API</p>
      </div>
    `;
  }

  if (prettyOutput) {
    prettyOutput.innerHTML = `
      <div class="flex items-center gap-3 mb-3">
        <span class="text-2xl">⚠️</span>
        <h3 class="text-xl font-semibold">Something went wrong</h3>
      </div>
      <p class="leading-relaxed text-[#5a3a2a]">${message}</p>
    `;
  }

  if (output) {
    output.textContent = "Error: " + message;
  }
}

function renderBatches(data) {
  clearLoadingState();

  const batches = Array.isArray(data) ? data : (data.batches || []);
  byId("resultTitle").textContent = "Coffee Batches";
  byId("insightCards").innerHTML = `
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Total Batches</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">${batches.length}</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Category</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Traceability</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Interaction</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Selectable</p>
    </div>
  `;

  if (!batches.length) {
    byId("prettyOutput").innerHTML = `
      <div class="flex items-center gap-3 mb-3">
        <span class="text-2xl">📦</span>
        <h3 class="text-xl font-semibold">No batch data found</h3>
      </div>
      <p class="leading-relaxed text-[#5a3a2a]">The API returned no batches.</p>
    `;
    return;
  }

  byId("prettyOutput").innerHTML = `
    <div class="flex items-center gap-3 mb-5">
      <span class="text-2xl">📦</span>
      <h3 class="text-xl font-semibold">Tracked Coffee Batches</h3>
    </div>
    <div class="grid gap-4">
      ${batches.map((batch, index) => `
        <button
          onclick="setSelectedBatch(${batch.batch_id})"
          data-batch-id="${batch.batch_id}"
          class="batch-card text-left rounded-2xl bg-white/60 border border-[#d9b99a]/40 p-4 transition hover:bg-white/80 hover:-translate-y-0.5"
        >
          <div class="flex items-center justify-between gap-4">
            <div>
              <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">Batch ${index + 1}</p>
              <p class="font-semibold text-lg mt-2">ID: ${batch.batch_id}</p>
              <p class="mt-2 text-sm text-[#6b4632]">Owner: ${batch.owner ?? "Unknown"}</p>
              <p class="mt-1 text-sm text-[#6b4632]">Value: ${batch.value ?? "N/A"}</p>
            </div>
            <span class="text-3xl">🫘</span>
          </div>
        </button>
      `).join("")}
    </div>
  `;

  if (batches[0]?.batch_id !== undefined) {
    setSelectedBatch(batches[0].batch_id);
  }
}

function renderAccounts(data) {
  clearLoadingState();

  const accounts = data.accounts || [];
  byId("resultTitle").textContent = "Blockchain Accounts";
  byId("insightCards").innerHTML = `
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Accounts</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">${accounts.length}</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Layer</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Blockchain</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Status</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Connected</p>
    </div>
  `;

  byId("prettyOutput").innerHTML = `
    <div class="flex items-center gap-3 mb-5">
      <span class="text-2xl">🔗</span>
      <h3 class="text-xl font-semibold">Available Blockchain Wallets</h3>
    </div>
    <div class="grid gap-3">
      ${accounts.map((account, index) => `
        <div class="rounded-2xl bg-white/60 border border-[#d9b99a]/40 p-4">
          <div class="flex items-center justify-between gap-3">
            <div>
              <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">Account ${index + 1}</p>
              <p class="font-medium break-all mt-2">${account}</p>
            </div>
            <span class="text-2xl">🫘</span>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderBlockchainStatus(data) {
  clearLoadingState();

  const entries = Object.entries(data || {});
  byId("resultTitle").textContent = "Blockchain Status";
  byId("insightCards").innerHTML = `
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Endpoint</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Status</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Fields</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">${entries.length}</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Layer</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Chain Health</p>
    </div>
  `;

  byId("prettyOutput").innerHTML = `
    <div class="flex items-center gap-3 mb-5">
      <span class="text-2xl">⚙️</span>
      <h3 class="text-xl font-semibold">Blockchain Connection Overview</h3>
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
      ${entries.map(([key, value]) => `
        <div class="rounded-2xl bg-white/60 border border-[#d9b99a]/40 p-4">
          <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">${key.replace(/_/g, " ")}</p>
          <p class="font-semibold text-lg mt-2 break-words">${typeof value === "object" ? JSON.stringify(value) : value}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function renderSummary(data) {
  clearLoadingState();

  const entries = Object.entries(data || {});
  byId("resultTitle").textContent = "Supply Chain Summary";
  byId("insightCards").innerHTML = `
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Metrics</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">${entries.length}</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Perspective</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Operational</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Output</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Summary View</p>
    </div>
  `;

  byId("prettyOutput").innerHTML = `
    <div class="flex items-center gap-3 mb-5">
      <span class="text-2xl">☕</span>
      <h3 class="text-xl font-semibold">Coffee Supply Chain Overview</h3>
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
      ${entries.map(([key, value]) => `
        <div class="rounded-2xl bg-white/60 border border-[#d9b99a]/40 p-4">
          <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">${key.replace(/_/g, " ")}</p>
          <p class="font-semibold text-lg mt-2 break-words">${typeof value === "object" ? JSON.stringify(value) : value}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function renderBatchRoute(data) {
  clearLoadingState();

  const route = data.route || [];
  byId("resultTitle").textContent = `Batch ${selectedBatchId} Route`;
  byId("insightCards").innerHTML = `
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Selected Batch</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">${selectedBatchId}</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Stops</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">${route.length}</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">View</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Journey Map</p>
    </div>
  `;

  byId("prettyOutput").innerHTML = `
    <div class="flex items-center gap-3 mb-5">
      <span class="text-2xl">🚚</span>
      <h3 class="text-xl font-semibold">Batch Route Journey</h3>
    </div>
    <div class="space-y-4">
      ${route.map((stop, index) => `
        <div class="flex items-start gap-4">
          <div class="flex flex-col items-center">
            <div class="h-12 w-12 rounded-full bg-[#7f5539] text-white flex items-center justify-center shadow-lg font-semibold">${index + 1}</div>
            ${index < route.length - 1 ? '<div class="w-1 h-10 bg-[#c69c72]/60 rounded-full mt-2"></div>' : ''}
          </div>
          <div class="flex-1 rounded-2xl bg-white/60 border border-[#d9b99a]/40 p-4">
            <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">Node</p>
            <p class="font-semibold text-lg mt-1">${stop.node ?? "Unknown"}</p>
            <p class="mt-2 text-sm text-[#6b4632]">Location: ${stop.location ?? "Unknown"}</p>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderBatchTrace(data) {
  clearLoadingState();

  const history = data.history || [];
  byId("resultTitle").textContent = `Batch ${selectedBatchId} Trace`;
  byId("insightCards").innerHTML = `
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Selected Batch</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">${selectedBatchId}</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Events</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">${history.length}</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Format</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Timeline</p>
    </div>
  `;

  byId("prettyOutput").innerHTML = `
    <div class="flex items-center gap-3 mb-5">
      <span class="text-2xl">🧭</span>
      <h3 class="text-xl font-semibold">Full Batch Timeline</h3>
    </div>
    <div class="space-y-5">
      ${history.map((item, index) => `
        <div class="flex items-start gap-4">
          <div class="flex flex-col items-center">
            <div class="h-12 w-12 rounded-full bg-[#a06f47] text-white flex items-center justify-center shadow-lg text-lg">☕</div>
            ${index < history.length - 1 ? '<div class="w-1 h-16 bg-[#c69c72]/60 rounded-full mt-2"></div>' : ''}
          </div>

          <div class="flex-1 rounded-2xl bg-white/60 border border-[#d9b99a]/40 p-5">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">Stage</p>
                <p class="font-semibold text-xl mt-1">${item.stage ?? "Unknown"}</p>
              </div>
              <div class="rounded-full bg-[#5c3926] text-[#fff4ea] px-4 py-2 text-sm font-medium w-fit">
                ${item.timestamp ?? "No date"}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div class="rounded-xl bg-[#fff8f1]/70 p-4 border border-[#d9b99a]/30">
                <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">Location</p>
                <p class="font-medium mt-2 text-[#3a261b]">${item.location ?? "Unknown"}</p>
              </div>
              <div class="rounded-xl bg-[#fff8f1]/70 p-4 border border-[#d9b99a]/30">
                <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">Actor</p>
                <p class="font-medium mt-2 text-[#3a261b]">${item.actor ?? "Unknown"}</p>
              </div>
            </div>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderTransactionResult(txHash) {
  clearLoadingState();

  byId("resultTitle").textContent = "MetaMask Transaction";
  byId("insightCards").innerHTML = `
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Wallet</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Connected</p>
    </div>
    <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Network</p>
      <p class="text-xl font-semibold text-[#fff4ea] mt-2">Ganache</p>
    </div>
    <div class="rounded-3xl bg-green-500/10 border border-green-300/20 p-5">
      <p class="text-xs uppercase tracking-[0.2em] text-green-200/70">Status</p>
      <p class="text-xl font-semibold text-white mt-2">Confirmed</p>
    </div>
  `;

  byId("prettyOutput").innerHTML = `
    <div class="flex items-center gap-3 mb-5">
      <span class="text-2xl">💸</span>
      <h3 class="text-xl font-semibold">Test Transaction Sent Successfully</h3>
    </div>

    <div class="grid gap-4">
      <div class="rounded-2xl bg-white/60 border border-[#d9b99a]/40 p-4">
        <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">Connected Account</p>
        <p class="font-semibold text-lg mt-2 break-all">${currentAccount ?? "Unknown"}</p>
      </div>

      <div class="rounded-2xl bg-white/60 border border-[#d9b99a]/40 p-4">
        <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">Transaction Hash</p>
        <p class="font-semibold text-lg mt-2 break-all">${txHash}</p>
      </div>

      <div class="rounded-2xl bg-white/60 border border-[#d9b99a]/40 p-4">
        <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">Transaction Type</p>
        <p class="font-semibold text-lg mt-2">MetaMask Ganache Test Transfer</p>
      </div>
    </div>
  `;

  displayData({
    status: "confirmed",
    network: "Ganache",
    account: currentAccount,
    transaction_hash: txHash,
    type: "MetaMask test transaction"
  });
}

async function fetchJson(url, loadingTitle) {
  setLoadingState(loadingTitle);

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} - ${res.statusText}`);
  }
  return await res.json();
}

async function loadBatches() {
  try {
    const data = await fetchJson(`${API_BASE}/batches`, "Loading batches...");
    displayData(data);
    renderBatches(data);
  } catch (error) {
    displayError(error.message);
  }
}

async function loadAccounts() {
  try {
    const data = await fetchJson(`${API_BASE}/blockchain/accounts`, "Loading blockchain accounts...");
    displayData(data);
    renderAccounts(data);
  } catch (error) {
    displayError(error.message);
  }
}

async function loadBlockchainStatus() {
  try {
    const data = await fetchJson(`${API_BASE}/blockchain/status`, "Checking blockchain status...");
    displayData(data);
    renderBlockchainStatus(data);
  } catch (error) {
    displayError(error.message);
  }
}

async function loadSummary() {
  try {
    const data = await fetchJson(`${API_BASE}/supplychain/summary`, "Loading supply chain summary...");
    displayData(data);
    renderSummary(data);
  } catch (error) {
    displayError(error.message);
  }
}

async function loadSelectedBatchRoute() {
  if (selectedBatchId === null) {
    displayError("Please load batches and select a batch first.");
    return;
  }

  try {
    const data = await fetchJson(`${API_BASE}/batch/${selectedBatchId}/route`, `Loading route for batch ${selectedBatchId}...`);
    displayData(data);
    renderBatchRoute(data);
  } catch (error) {
    displayError(error.message);
  }
}

async function traceSelectedBatch() {
  if (selectedBatchId === null) {
    displayError("Please load batches and select a batch first.");
    return;
  }

  try {
    const data = await fetchJson(`${API_BASE}/batch/${selectedBatchId}/trace`, `Tracing batch ${selectedBatchId}...`);
    displayData(data);
    renderBatchTrace(data);
  } catch (error) {
    displayError(error.message);
  }
}

async function connectWallet() {
  if (!window.ethereum) {
    alert("MetaMask is not installed");
    return;
  }

  try {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts"
    });

    currentAccount = accounts[0];

    const walletStatus = byId("walletStatus");
    const walletAddress = byId("walletAddress");

    if (walletStatus) {
      walletStatus.textContent = "Connected";
    }

    if (walletAddress) {
      walletAddress.textContent = currentAccount;
    }

    byId("resultTitle").textContent = "Wallet Connected";
    byId("insightCards").innerHTML = `
      <div class="rounded-3xl bg-green-500/10 border border-green-300/20 p-5">
        <p class="text-xs uppercase tracking-[0.2em] text-green-200/70">Status</p>
        <p class="text-xl font-semibold text-white mt-2">Connected</p>
      </div>
      <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
        <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Wallet</p>
        <p class="text-xl font-semibold text-[#fff4ea] mt-2">MetaMask</p>
      </div>
      <div class="rounded-3xl bg-white/5 border border-white/10 p-5">
        <p class="text-xs uppercase tracking-[0.2em] text-[#e7c9ad]/60">Network</p>
        <p class="text-xl font-semibold text-[#fff4ea] mt-2">Ganache</p>
      </div>
    `;

    byId("prettyOutput").innerHTML = `
      <div class="flex items-center gap-3 mb-5">
        <span class="text-2xl">🔗</span>
        <h3 class="text-xl font-semibold">MetaMask Wallet Connected</h3>
      </div>
      <div class="rounded-2xl bg-white/60 border border-[#d9b99a]/40 p-4">
        <p class="text-xs uppercase tracking-[0.18em] text-[#8c6144]">Connected Address</p>
        <p class="font-semibold text-lg mt-2 break-all">${currentAccount}</p>
      </div>
    `;

    displayData({
      status: "connected",
      wallet: currentAccount,
      network: "Ganache"
    });
  } catch (error) {
    console.error(error);
    alert("Wallet connection failed");
  }
}

async function sendTestTransaction() {
  if (!window.ethereum) {
    alert("MetaMask is not installed");
    return;
  }

  if (!currentAccount) {
    alert("Connect wallet first");
    return;
  }

  try {
    setLoadingState("Sending MetaMask transaction...");

    const txHash = await window.ethereum.request({
      method: "eth_sendTransaction",
      params: [
        {
          from: currentAccount,
          to: currentAccount,
          value: "0x38D7EA4C68000"
        }
      ]
    });

    renderTransactionResult(txHash);
  } catch (error) {
    console.error(error);
    displayError("Transaction failed or was rejected in MetaMask.");
  }
}