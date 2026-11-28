// Expense Tracker

var form = document.getElementById("expenseForm");
var list = document.getElementById("list");
var total = 0;


// Categories totals

var food = 0;
var transport = 0;
var study = 0;
var other = 0;


// Create Pie Chart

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


// Add Expense

form.addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var amount = Number(document.getElementById("amount").value);
    var category = document.getElementById("category").value;

    if (name == "" || amount <= 0) {
        return;
    }

    var row = list.insertRow();

    row.insertCell().textContent = name;
    row.insertCell().textContent = amount.toFixed(2);
    row.insertCell().textContent = category;


    // Calculate Total

    total = total + amount;

    document.getElementById("total").textContent =
        total.toFixed(2);


    // Calculate Category Totals

    if (category == "Food") {
        food = food + amount;
    }

    else if (category == "Transport") {
        transport = transport + amount;
    }

    else if (category == "Study") {
        study = study + amount;
    }

    else if (category == "Other") {
        other = other + amount;
    }


    // Update Pie Chart

    chart.data.datasets[0].data = [
        food,
        transport,
        study,
        other
    ];

    chart.update();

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