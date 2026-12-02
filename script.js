const form = document.getElementById("expenseForm");
const list = document.getElementById("list");
const statusBox = document.getElementById("status");

const categories = ["Food", "Transport", "Study", "Other"];

let expenses = [];

const chart = new Chart(document.getElementById("expenseChart"), {

    type: "pie",

    data: {
        labels: categories,

        datasets: [{
            data: [0, 0, 0, 0],

            backgroundColor: [
                "#3498db",
                "#e67e22",
                "#2ecc71",
                "#9b59b6"
            ]
        }]
    },

    options: {
        plugins: {
            legend: {
                position: "bottom",

                labels: {
                    usePointStyle: true,
                    pointStyle: "circle",
                    boxWidth: 10,
                    padding: 10
                }
            }
        }
    }

});

// Check Expense Data

function isValid(expense) {

    return expense &&
        typeof expense.name === "string" &&
        expense.name.trim() !== "" &&
        Number.isFinite(Number(expense.amount)) &&
        Number(expense.amount) > 0 &&
        categories.includes(expense.category);

}

// Save Expenses To Server

async function saveToServer() {

    try {

        const response = await fetch("api.php", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(expenses)

        });

        if (!response.ok) {
            throw new Error("Server Error");
        }

        statusBox.textContent = "";

    }

    catch (error) {

        statusBox.textContent =
            "Could not save data. Run Apache using XAMPP.";

    }

}

// Display Expenses

function render() {

    list.innerHTML = "";

    let total = 0;

    const sums = {
        Food: 0,
        Transport: 0,
        Study: 0,
        Other: 0
    };

    expenses.forEach(function(expense, index) {

        const row = list.insertRow();

        row.insertCell().textContent = expense.name;

        row.insertCell().textContent =
            expense.amount.toFixed(2);

        row.insertCell().textContent = expense.category;

        // Delete Button

        const button = document.createElement("button");

        button.type = "button";
        button.className = "delete-button";
        button.textContent = "Delete";

        button.addEventListener("click", function() {

            expenses.splice(index, 1);

            render();

            saveToServer();

        });

        row.insertCell().appendChild(button);

        total += expense.amount;

        sums[expense.category] += expense.amount;

    });

    // Display Total

    document.getElementById("total").textContent =
        total.toFixed(2);

    // Update Chart

    chart.data.datasets[0].data = categories.map(function(category) {

        return sums[category];

    });

    chart.update();

}

// Load Expenses From Server

async function loadFromServer() {

    try {

        const response = await fetch("api.php");

        if (!response.ok) {
            throw new Error("Server Error");
        }

        const data = await response.json();

        expenses = (Array.isArray(data) ? data : [])
            .filter(isValid)
            .map(function(expense) {

                return {
                    name: expense.name.trim(),
                    amount: Number(expense.amount),
                    category: expense.category
                };

            });

        statusBox.textContent = "";

    }

    catch (error) {

        expenses = [];

        statusBox.textContent =
            "Could not load data. Run Apache using XAMPP.";

    }

    render();

}

// Add New Expense

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const amount = Number(
        document.getElementById("amount").value
    );

    const category = document.getElementById("category").value;

    if (name === "" || amount <= 0) {
        return;
    }

    const expense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    render();

    saveToServer();

    form.reset();

});

// Date and Time

function updateTime() {

    const now = new Date();

    document.getElementById("date").textContent =
        now.toDateString();

    document.getElementById("time").textContent =
        now.toLocaleTimeString();

}

updateTime();

setInterval(updateTime, 1000);

// Start

loadFromServer();
