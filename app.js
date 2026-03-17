class Transaction {
    constructor(id, amount, date, category, subcategory, description) {
        this.id = id;
        this.amount = amount;
        this.date = date;
        this.category = category;
        this.subcategory = subcategory;
        this.description = description;
    }
}

class MoneyManager {
    constructor() {
        this.transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    }

    addTransaction(txn) {
        this.transactions.push(txn);
        this.save();
    }

    deleteTransaction(id) {
        this.transactions = this.transactions.filter(t => t.id !== id);
        this.save();
    }

    updateTransaction(updatedTxn) {
        this.transactions = this.transactions.map(t =>
            t.id === updatedTxn.id ? updatedTxn : t
        );
        this.save();
    }

    save() {
        localStorage.setItem("transactions", JSON.stringify(this.transactions));
    }

    getSummary() {
        let income = 0, expense = 0;

        this.transactions.forEach(t => {
            if (t.category === "Income") income += t.amount;
            else expense += t.amount;
        });

        return {
            income,
            expense,
            balance: income - expense
        };
    }
}

const manager = new MoneyManager();
const form = document.getElementById("transactionForm");
const list = document.getElementById("transactionList");

let editId = null;

function render() {
    list.innerHTML = "";

    manager.transactions.forEach(t => {
        const row = `
        <tr>
            <td>${t.date}</td>
            <td>${t.category}</td>
            <td>${t.subcategory}</td>
            <td>${t.description}</td>
            <td>${t.amount}</td>
            <td>
                <button onclick="editTxn('${t.id}')">Edit</button>
                <button onclick="deleteTxn('${t.id}')">Delete</button>
            </td>
        </tr>`;
        list.innerHTML += row;
    });

    const summary = manager.getSummary();
    document.getElementById("income").innerText = summary.income;
    document.getElementById("expense").innerText = summary.expense;
    document.getElementById("balance").innerText = summary.balance;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const amount = parseFloat(document.getElementById("amount").value);
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const subcategory = document.getElementById("subcategory").value;
    const description = document.getElementById("description").value;

    if (!amount || amount <= 0) {
        alert("Invalid amount");
        return;
    }

    if (!category) {
        alert("Select category");
        return;
    }

    const txn = new Transaction(
        editId || Date.now().toString(),
        amount,
        date,
        category,
        subcategory,
        description
    );

    if (editId) {
        manager.updateTransaction(txn);
        editId = null;
    } else {
        manager.addTransaction(txn);
    }

    form.reset();
    render();
});

function deleteTxn(id) {
    if (confirm("Delete this transaction?")) {
        manager.deleteTransaction(id);
        render();
    }
}

function editTxn(id) {
    const txn = manager.transactions.find(t => t.id === id);

    document.getElementById("amount").value = txn.amount;
    document.getElementById("date").value = txn.date;
    document.getElementById("category").value = txn.category;
    document.getElementById("subcategory").value = txn.subcategory;
    document.getElementById("description").value = txn.description;

    editId = id;
}

render();