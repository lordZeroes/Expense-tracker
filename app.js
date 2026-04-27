// Load initial data from localStorage
let income = parseFloat(localStorage.getItem('income')) || 0;
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Run updateUI on page load
document.addEventListener('DOMContentLoaded', updateUI);

// Switch from Welcome to Dashboard
function enterTracker() {
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('main-screen').classList.remove('hidden');
}

// Save income to localStorage
function setIncome() {
    const incomeInput = document.getElementById('income-input').value;
    if (incomeInput) {
        income = parseFloat(incomeInput);
        saveData();
        updateUI();
    }
}

// Add a new expense
function addExpense() {
    const desc = document.getElementById('desc').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;

    if (desc && amount) {
        expenses.push({ desc, amount, category });
        saveData();
        updateUI();
        
        // Reset inputs
        document.getElementById('desc').value = '';
        document.getElementById('amount').value = '';
    }
}

// Remove an expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    saveData();
    updateUI();
}

// Reset everything
function clearAll() {
    if(confirm("Are you sure you want to clear all data?")) {
        expenses = [];
        income = 0;
        localStorage.clear();
        updateUI();
    }
}

// Helper: Save to browser storage
function saveData() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
    localStorage.setItem('income', income);
}

// Update the visible HTML
function updateUI() {
    const list = document.getElementById('expense-list');
    const balanceDisplay = document.getElementById('balance');
    
    // Calculate total
    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
    const balance = income - totalExpenses;

    balanceDisplay.innerText = ⁠ ₹${balance.toFixed(2)} ⁠;

    // Build the list
    list.innerHTML = '';
    expenses.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.desc} (${item.category}): <strong>₹${item.amount}</strong></span>
            <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
        `;
        list.appendChild(li);
    });
}
