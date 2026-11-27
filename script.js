// Expense Tracker

var form = document.getElementById("expenseForm");
var list = document.getElementById("list");
var total = 0;

form.addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var amount = Number(document.getElementById("amount").value);
    var category = document.getElementById("category").value;

    if (name == "") {
        return;
    }

    var row = list.insertRow();

    row.insertCell().textContent = name;
    row.insertCell().textContent = amount.toFixed(2);
    row.insertCell().textContent = category;

    total = total + amount;

    document.getElementById("total").textContent = total.toFixed(2);

    form.reset();

});


// Calculator

var display = document.getElementById("display");

var first = 0;
var sign = "";
var newNumber = true;


function add(number) {

    if (newNumber || display.value == "Error") {
        display.value = "0";
        newNumber = false;
    }s

    if (number == ".") {

        if (!display.value.includes(".")) {
            display.value += ".";
        }

    } else if (display.value == "0") {

        display.value = number;

    } else if (display.value == "-0") {

        display.value = "-" + number;

    } else {

        display.value += number;

    }

}


function operation(op) {

    if (sign != "" && !newNumber) {
        calculate();
    }

    if (display.value == "Error") {
        return;
    }

    first = Number(display.value);
    sign = op;
    newNumber = true;

}


function calculate() {

    if (sign == "" || newNumber) {
        return;
    }

    var second = Number(display.value);
    var result;

    if (sign == "+") {
        result = first + second;
    }

    else if (sign == "-") {
        result = first - second;
    }

    else if (sign == "*") {
        result = first * second;
    }

    else if (sign == "/") {

        if (second == 0) {
            clearAll();
            display.value = "Error";
            return;
        }

        result = first / second;
    }

    display.value = Number(result.toPrecision(12));

    sign = "";
    newNumber = true;

}


function clearAll() {

    display.value = "0";
    first = 0;
    sign = "";
    newNumber = true;

}


function remove() {

    if (newNumber) {
        return;
    }

    display.value = display.value.slice(0, -1);

    if (display.value == "" || display.value == "-") {
        display.value = "0";
    }

}


function changeSign() {

    if (display.value == "Error") {
        return;
    }

    if (newNumber && sign != "") {
        display.value = "0";
    }

    display.value = Number(display.value) * -1;

    newNumber = false;

}


// Keyboard

document.addEventListener("keydown", function(event) {

    if (form.contains(event.target)) {
        return;
    }

    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }

    var key = event.key;

    if (key.length == 1 && "0123456789.".includes(key)) {
        add(key);
    }

    else if (key == "+" || key == "-" || key == "*" || key == "/") {
        operation(key);
    }

    else if (key == "Enter" || key == "=") {
        calculate();
    }

    else if (key == "Backspace") {
        remove();
    }

    else if (key == "Escape" || key == "c" || key == "C") {
        clearAll();
    }

    else {
        return;
    }

    event.preventDefault();

});