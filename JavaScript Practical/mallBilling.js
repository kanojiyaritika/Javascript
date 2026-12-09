let name = prompt("Enter customer name:");
let n = Number(prompt("Enter number of products:"));

let total = 0;
let quantityTotal = 0;

for (let i = 1; i <= n; i++) {
    let product = prompt("Enter product name:");
    let price = Number(prompt("Enter product price:"));
    let quantity = Number(prompt("Enter quantity:"));

    total = total + (price * quantity);
    quantityTotal = quantityTotal + quantity;
}

// Calculate discount
let discount = 0;

if (total >= 10000) {
    discount = total * 15 / 100;
}
else if (total >= 5000) {
    discount = total * 10 / 100;
}
else if (total >= 1000) {
    discount = total * 5 / 100;
}

// Additional discount
let additionalDiscount = 0;

if (quantityTotal > 5) {
    additionalDiscount = 100;
}

// Final amount
let finalAmount = total - discount - additionalDiscount;

// Customer category
let category = "Regular Customer";

if (finalAmount > 10000) {
    category = "Premium Customer";
}

console.log("Customer Name:", name);
console.log("Total Products:", quantityTotal);
console.log("Total Amount: ₹" + total);
console.log("Discount: ₹" + discount);
console.log("Additional Discount: ₹" + additionalDiscount);
console.log("Final Amount: ₹" + finalAmount);
console.log("Customer Category:", category);