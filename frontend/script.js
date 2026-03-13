const API_BASE = "https://crispy-goldfish-pjrjw4x6xv63v4g-8000.app.github.dev";

function displayData(data) {
    const output = document.getElementById("output");
    output.textContent = JSON.stringify(data, null, 2);
}

async function loadBatches() {
    const res = await fetch(`${API_BASE}/batches`);
    const data = await res.json();
    displayData(data);
}

async function loadAccounts() {
    const res = await fetch(`${API_BASE}/blockchain/accounts`);
    const data = await res.json();
    displayData(data);
}

async function loadSummary() {
    const res = await fetch(`${API_BASE}/supplychain/summary`);
    const data = await res.json();
    displayData(data);
}