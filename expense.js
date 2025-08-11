const entryName = document.getElementById("entryName");
const entryAmount = document.getElementById("entryAmount");
const entryType = document.getElementById("entryType");
const entryCategory = document.getElementById("entryCategory");
const addBtn = document.getElementById("addBtn");
const entryList = document.getElementById("entryList");
const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const balanceEl = document.getElementById("balance");
const budgetLimitInput = document.getElementById("budgetLimit");
const setBudgetBtn = document.getElementById("setBudgetBtn");
const budgetDisplay = document.getElementById("budgetDisplay");

let entries = JSON.parse(localStorage.getItem("entries")) || [];
let budgetLimit = parseFloat(localStorage.getItem("budgetLimit")) || 0;

function saveData() {
  localStorage.setItem("entries", JSON.stringify(entries));
  localStorage.setItem("budgetLimit", budgetLimit);
}

function displayEntries() {
  entryList.innerHTML = "";
  let totalIncome = 0;
  let totalExpense = 0;

  entries.forEach((entry, index) => {
    if (entry.type === "income") {
      totalIncome += entry.amount;
    } else {
      totalExpense += entry.amount;
    }

    const li = document.createElement("li");
    li.textContent = `${entry.name} - ₦${entry.amount} (${entry.type}, ${entry.category})`;
    entryList.appendChild(li);
  });

  // totals
  totalIncomeEl.textContent = totalIncome;
  totalExpenseEl.textContent = totalExpense;
  balanceEl.textContent = totalIncome - totalExpense;

  // Highlight if over budget
  if (budgetLimit > 0 && totalExpense > budgetLimit) {
    balanceEl.classList.add("over-budget");
  } else {
    balanceEl.classList.remove("over-budget");
  }
}

// Add new entry
addBtn.addEventListener("click", () => {
  const name = entryName.value.trim();
  const amount = parseFloat(entryAmount.value);

  if (name && amount && amount > 0) {
    entries.push({
      name: name,
      amount: amount,
      type: entryType.value,
      category: entryCategory.value,
    });

    saveData();
    displayEntries();

    entryName.value = "";
    entryAmount.value = "";
  } else {
    alert("Please fill in all fields with valid data");
  }
});

// Set budget limit
setBudgetBtn.addEventListener("click", () => {
  budgetLimit = parseFloat(budgetLimitInput.value) || 0;
  budgetDisplay.textContent = `Budget: ₦${budgetLimit}`;
  saveData();
  displayEntries();
});

// load
budgetDisplay.textContent = `Budget: ₦${budgetLimit}`;
displayEntries();
