
let transactions = JSON.parse(localStorage.getItem("transactions")) || [
    {
        id: 1,
        title: "Salary",
        amount: 30000,
        type: "income",
        category: "Salary",
        date: "01-09-2026"
    },

    {
        id: 2,
        title: "Groceries",
        amount: 2500,
        type: "expense",
        category: "Food",
        date: "02-09-2026"
    },

    {
        id: 3,
        title: "Electricity Bill",
        amount: 1200,
        type: "expense",
        category: "Bills",
        date: "03-09-2026"
    }
];


const form = document.getElementById("transactionForm");
const transactionList = document.getElementById("transactionList");


// Used when editing a transaction
let editingId = null;


// Save transactions
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Display transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    transactions.forEach(transaction => {

        const div = document.createElement("div");

        div.classList.add("transaction");

        div.innerHTML = `
            
            <div class="transaction-info">

                <h3>${transaction.title}</h3>

                <p>
                    ${transaction.category} • ${transaction.date}
                </p>

            </div>


            <div class="transaction-amount 
                ${transaction.type === "income"
                    ? "income-amount"
                    : "expense-amount"}">

                ${transaction.type === "income" ? "+" : "-"}
                ₹${transaction.amount}

            </div>


            <div class="transaction-actions">

                <button 
                    class="edit-btn"
                    onclick="editTransaction(${transaction.id})">
                    Edit
                </button>

                <button 
                    class="delete-btn"
                    onclick="deleteTransaction(${transaction.id})">
                    Delete
                </button>

            </div>

        `;

        transactionList.appendChild(div);

    });

    updateSummary();
}


// Update income, expense and balance
function updateSummary() {

    let income = 0;
    let expense = 0;


    transactions.forEach(transaction => {

        if (transaction.type === "income") {

            income += transaction.amount;

        } else {

            expense += transaction.amount;

        }

    });

    const balance = income - expense;

    document.getElementById("income").textContent = `₹${income}`;
    document.getElementById("expense").textContent = `₹${expense}`;
    document.getElementById("balance").textContent = `₹${balance}`;
}


// Add / Update transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();


    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;


    // EDIT MODE
    if (editingId !== null) {

        const transaction = transactions.find(transaction => transaction.id === editingId);

        transaction.title = title;
        transaction.amount = amount;
        transaction.type = type;
        transaction.category = category;
        transaction.date = date;


        editingId = null;


        form.querySelector("button").textContent = "Add Transaction";

    }


    // ADD MODE
    else {

        const transaction = {

            id: Date.now(),
            title: title,
            amount: amount,
            type: type,
            category: category,
            date: date

        };


        transactions.push(transaction);
        
    }

    saveTransactions();


    form.reset();

    displayTransactions();

});


// EDIT TRANSACTION
function editTransaction(id) {

    const transaction = transactions.find(
        transaction => transaction.id === id
    );


    document.getElementById("title").value = transaction.title;
    document.getElementById("amount").value = transaction.amount;
    document.getElementById("type").value = transaction.type;
    document.getElementById("category").value = transaction.category;
    document.getElementById("date").value = transaction.date;


    editingId = id;


    form.querySelector("button").textContent = "Update Transaction";

}


// DELETE TRANSACTION
function deleteTransaction(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this transaction?");


    if (!confirmDelete) {
        return;
    }


    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();

    displayTransactions();

}


// Initial display
displayTransactions();


//colour changing
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

type.addEventListener("change", function() {
    type.classList.add("selected");
});

category.addEventListener("change", function() {
    category.classList.add("selected");
});

date.addEventListener("change", function() {
    date.classList.add("selected");
});