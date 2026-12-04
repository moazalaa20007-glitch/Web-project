const STORAGE_KEY = 'expenses.v2';
const LEGACY_KEY = 'expenses';
const CATEGORIES = ['Food', 'Transport', 'Study', 'Other'];
const COLORS = {
  Food: '#0f766e',
  Transport: '#c2703d',
  Study: '#4c5fd5',
  Other: '#8a8f98'
};

const form = document.getElementById('expense-form');
const nameInput = document.getElementById('name');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const listEl = document.getElementById('list');
const emptyEl = document.getElementById('empty');
const totalEl = document.getElementById('total');
const canvas = document.getElementById('chart');

let expenses = loadExpenses();
let chart = null;

function loadExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    const data = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(data)) return [];
    return data.filter(isValid).map(function (item) {
      return {
        name: String(item.name).trim().slice(0, 100),
        amount: Number(item.amount),
        category: item.category
      };
    });
  } catch (err) {
    return [];
  }
}

function isValid(item) {
  return (
    item &&
    typeof item.name === 'string' &&
    item.name.trim() !== '' &&
    isFinite(Number(item.amount)) &&
    Number(item.amount) > 0 &&
    CATEGORIES.indexOf(item.category) !== -1
  );
}

function saveExpenses() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (err) {
    console.warn('Could not save expenses', err);
  }
}

function money(value) {
  return 'EGP ' + value.toFixed(2);
}

function renderList() {
  listEl.innerHTML = '';

  expenses.forEach(function (expense, index) {
    const li = document.createElement('li');
    li.className = 'item';

    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.style.background = COLORS[expense.category] || COLORS.Other;

    const name = document.createElement('span');
    name.className = 'item-name';
    name.textContent = expense.name;

    const cat = document.createElement('span');
    cat.className = 'item-cat';
    cat.textContent = expense.category;

    const amount = document.createElement('span');
    amount.className = 'item-amount';
    amount.textContent = money(expense.amount);

    const del = document.createElement('button');
    del.className = 'del';
    del.type = 'button';
    del.title = 'Delete';
    del.textContent = '\u00d7';
    del.addEventListener('click', function () {
      expenses.splice(index, 1);
      saveExpenses();
      renderAll();
    });

    li.appendChild(dot);
    li.appendChild(name);
    li.appendChild(cat);
    li.appendChild(amount);
    li.appendChild(del);
    listEl.appendChild(li);
  });

  emptyEl.style.display = expenses.length ? 'none' : 'block';
}

function renderTotal() {
  const total = expenses.reduce(function (sum, expense) {
    return sum + expense.amount;
  }, 0);
  totalEl.textContent = money(total);
  return total;
}

function renderChart() {
  const totals = {};
  CATEGORIES.forEach(function (category) {
    totals[category] = 0;
  });
  expenses.forEach(function (expense) {
    totals[expense.category] += expense.amount;
  });

  const used = CATEGORIES.filter(function (category) {
    return totals[category] > 0;
  });

  const hasData = used.length > 0;
  const labels = hasData ? used : ['No expenses'];
  const values = hasData
    ? used.map(function (category) {
        return totals[category];
      })
    : [1];
  const colors = hasData
    ? used.map(function (category) {
        return COLORS[category];
      })
    : ['#e8e4dc'];

  if (!chart) {
    chart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [
          {
            data: values,
            backgroundColor: colors,
            borderColor: '#ffffff',
            borderWidth: 3,
            hoverOffset: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '58%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              boxWidth: 9,
              boxHeight: 9,
              padding: 14,
              font: { size: 13 }
            }
          },
          tooltip: {
            enabled: hasData,
            callbacks: {
              label: function (context) {
                const value = context.parsed;
                return ' ' + money(value);
              }
            }
          }
        }
      }
    });
  } else {
    chart.data.labels = labels;
    chart.data.datasets[0].data = values;
    chart.data.datasets[0].backgroundColor = colors;
    chart.options.plugins.tooltip.enabled = hasData;
    chart.update();
  }
}

function renderAll() {
  renderList();
  renderTotal();
  renderChart();
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (name === '' || !isFinite(amount) || amount <= 0) {
    return;
  }

  expenses.push({
    name: name.slice(0, 100),
    amount: amount,
    category: CATEGORIES.indexOf(category) !== -1 ? category : 'Other'
  });

  saveExpenses();
  renderAll();
  form.reset();
  nameInput.focus();
});

renderAll();
