// Initial transactions
let transactions = [
    {
        id: 1,
        title: "Monthly Freelance Retainer",
        amount: 1200,
        type: "income",
        category: "Work & Freelance"
    },
    {
        id: 2,
        title: "Grocery Market",
        amount: 145.50,
        type: "expense",
        category: "Food & Dining"
    },
    {
        id: 3,
        title: "Fiber Internet Subscription",
        amount: 65,
        type: "expense",
        category: "Utilities & Bills"
    }
];

let selectedType = "income";

// DOM Elements
const transactionForm = document.querySelector("#transaction-form");
const descInput = document.querySelector("#desc-input");
const amountInput = document.querySelector("#amount-input");
const categorySelect = document.querySelector("#category-select");

const totalIncomeEl = document.querySelector("#total-income");
const totalExpenseEl = document.querySelector("#total-expense");
const netBalanceEl = document.querySelector("#net-balance");

const transactionList = document.querySelector("#transaction-list");
const transCountEl = document.querySelector("#trans-count");

const typeButtons = document.querySelectorAll(".type-btn");

// Task 3A: formatMoney()
function formatMoney(amount) {
    return "$" + amount.toFixed(2);
}

// Task 3B: calculateTotals()
function calculateTotals() {
    let income = 0;
    let expense = 0;

    for (const t of transactions) {
        if (t.type === "income") {
            income += t.amount;
        } else if (t.type === "expense") {
            expense += t.amount;
        }
    }

    const balance = income - expense;

    return { income, expense, balance };
}

// Task 3C: addTransaction()
function addTransaction(title, amount, type, category) {
    const newTransaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type,
        category: category
    };

    transactions.push(newTransaction);
}

// Task 3D: deleteTransaction()
function deleteTransaction(id) {
    transactions = transactions.filter(function(t) {
        return t.id !== id;
    });
}

// Task 4: render()
function render() {
    const totals = calculateTotals();

    // Update summary
    totalIncomeEl.textContent = formatMoney(totals.income);
    totalExpenseEl.textContent = formatMoney(totals.expense);
    netBalanceEl.textContent = formatMoney(totals.balance);

    // Update balance color
    netBalanceEl.classList.remove("positive", "negative");

    if (totals.balance > 0) {
        netBalanceEl.classList.add("positive");
    } else if (totals.balance < 0) {
        netBalanceEl.classList.add("negative");
    }

    // Update transaction count
    transCountEl.textContent = transactions.length;

    // Clear old list
    transactionList.innerHTML = "";

    // Render transactions
    for (const t of transactions) {
        const li = document.createElement("li");
        li.className = "transaction-item";

        const info = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = t.title;

        const category = document.createElement("p");
        category.textContent = t.category;

        info.appendChild(title);
        info.appendChild(category);

        const amount = document.createElement("span");
        amount.textContent =
            (t.type === "income" ? "+" : "-") + formatMoney(t.amount);

        amount.className = t.type;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.id = t.id;

        li.appendChild(info);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);
    }
}

// Task 5: Type buttons
typeButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedType = button.dataset.type;

        typeButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");
    });
});

// Task 6: Form submit
transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = descInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categorySelect.value;

    if (!title || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    addTransaction(title, amount, selectedType, category);

    transactionForm.reset();

    render();
});

// Task 7: Event delegation for delete
transactionList.addEventListener("click", function(event) {
    const deleteButton = event.target.closest(".delete-btn");

    if (deleteButton) {
        const id = Number(deleteButton.dataset.id);

        deleteTransaction(id);

        render();
    }
});

// Initial render
render();

// Console verification
console.log(calculateTotals());