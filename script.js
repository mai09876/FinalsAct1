// Using a JavaScript Object to store menu data
const menuPrices = {
    "burger": 60,
    "fries": 50,
    "fishbol": 20,
    "kikiam": 25
};

let grandTotal = 0;

// Selecting elements from the DOM
const addBtn = document.getElementById('add-btn');
const orderBody = document.getElementById('order-body');
const totalDisplay = document.getElementById('grand-total');

addBtn.addEventListener('click', function() {
    const itemKey = document.getElementById('choice').value;
    const quantity = parseInt(document.getElementById('quantity').value);

    // Basic validation
    if (isNaN(quantity) || quantity <= 0) {
        alert("Please enter a valid quantity.");
        return;
    }

    // Calculating subtotal using the object
    const pricePerItem = menuPrices[itemKey];
    const subtotal = pricePerItem * quantity;
    grandTotal += subtotal;

    // Create a new table row for the receipt (DOM Manipulation)[cite: 1]
    const row = document.createElement('tr');
    
    row.innerHTML = `
        <td>${itemKey.charAt(0).toUpperCase() + itemKey.slice(1)}</td>
        <td>${quantity}</td>
        <td>${subtotal} pesos</td>
    `;

    // Add row to the table
    orderBody.appendChild(row);

    // Update the grand total display[cite: 1]
    totalDisplay.innerText = `Total: ${grandTotal} pesos`;
});