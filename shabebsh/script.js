let payerCount = 0;

function addPayer() {
  const payers = document.getElementById("payers");

  payers.innerHTML += `
    <div class="payer-row">
      Name: <input type="text" id="payerName${payerCount}" placeholder="Payer name">
      Paid: <input type="number" id="payerAmount${payerCount}" min="0" step="0.01" value="0">
    </div>
  `;

  payerCount++;
}

function calculate() {
  const n = parseInt(document.getElementById("numPeople").value, 10);
  const results = document.getElementById("results");
  results.innerHTML = "";

  if (!n || n <= 0) {
    results.innerHTML = "Please enter a valid number of people.";
    return;
  }

  const lines = [];

  for (let i = 0; i < payerCount; i++) {
    const nameInput = document.getElementById(`payerName${i}`);
    const amountInput = document.getElementById(`payerAmount${i}`);

    if (!nameInput || !amountInput) continue;

    const payerName = nameInput.value.trim();
    const paidAmount = parseFloat(amountInput.value) || 0;

    if (!payerName || paidAmount <= 0) continue;

    const eachPersonOwes = paidAmount / n;
    lines.push(
      `Each person owes ${payerName} $${eachPersonOwes.toFixed(2)} (from $${paidAmount.toFixed(2)} paid).`
    );
  }

  if (lines.length === 0) {
    results.innerHTML = "Add at least one payer with a name and paid amount.";
    return;
  }

  results.innerHTML = lines.join("<br>");
}

addPayer();
