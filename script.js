var form = document.getElementById("expenseForm");
var list = document.getElementById("list");

var total = 0;

var food = 0;
var transport = 0;
var study = 0;
var other = 0;

var expenses = JSON.parse(localStorage.getItem("expenses")) || [];

var chart = new Chart(document.getElementById("expenseChart"), {

    type: "pie",

    data: {
        labels: ["Food", "Transport", "Study", "Other"],

        datasets: [{
            data: [0, 0, 0, 0],
            backgroundColor: [
                "#3498db",
                "#e67e22",
                "#2ecc71",
                "#9b59b6"
            ]
        }]
    }

});

function addExpenseToPage(name, amount, category) {

    var row = list.insertRow();

    row.insertCell().textContent = name;
    row.insertCell().textContent = amount.toFixed(2);
    row.insertCell().textContent = category;

    total = total + amount;

    document.getElementById("total").textContent =
        total.toFixed(2);

    if (category == "Food") {
        food = food + amount;
    }
    else if (category == "Transport") {
        transport = transport + amount;
    }
    else if (category == "Study") {
        study = study + amount;
    }
    else {
        other = other + amount;
    }

    chart.data.datasets[0].data = [
        food, transport, study, other
    ];

    chart.update();
}

// Load Saved Expenses

expenses.forEach(function(expense) {

    addExpenseToPage(
        expense.name,
        Number(expense.amount),
        expense.category
    );

});

// Add New Expense

form.addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var amount = Number(document.getElementById("amount").value);
    var category = document.getElementById("category").value;

    if (name == "" || amount <= 0) {
        return;
    }

    var expense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    addExpenseToPage(name, amount, category);

    form.reset();

});

// Date and Time

function updateTime() {

    var now = new Date();

    document.getElementById("date").textContent =
        now.toDateString();

    document.getElementById("time").textContent =
        now.toLocaleTimeString();

}

updateTime();

setInterval(updateTime, 1000);