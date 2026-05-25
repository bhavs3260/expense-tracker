const addBtn = document.getElementById('add-btn');
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseList = document.getElementById('expense-list');

// 🚀 NEW: This carrier pigeon flies to the backend, grabs the fridge list, and draws it on screen
function loadExpensesFromBackend() {
    fetch('http://localhost:5001/api/expenses')
        .then(response => response.json())
        .then(data => {
            expenseList.innerHTML = ""; // Clear the old list so we don't double things up
            data.forEach(expense => {
                const newListItem = document.createElement('li');
                newListItem.innerHTML = `<strong>${expense.name}</strong> - $${expense.amount}`;
                expenseList.appendChild(newListItem);
            });
        });
}

// Automatically fly to the backend the very second the webpage opens!
loadExpensesFromBackend();

// Listen for the Add Expense button click
addBtn.addEventListener('click', function() {
    const nameText = expenseNameInput.value;
    const amountText = expenseAmountInput.value;

    if (nameText === "" || amountText === "") {
        alert("Please fill in both boxes, silly!");
        return;
    }

    // 📬 NEW: Send a POST package over to the backend kitchen!
    fetch('http://localhost:5001/api/expenses', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: nameText,
            amount: Number(amountText)
        })
    })
    .then(response => response.json())
    .then(newExpense => {
        // Once the server yells back "Saved!", reload the list to show it!
        loadExpensesFromBackend();
        
        // Clean out the input boxes for the next entry
        expenseNameInput.value = "";
        expenseAmountInput.value = "";
    });
});
