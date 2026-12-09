let units = Number(prompt("Enter electricity units consumed:"));

let bill = 0;
let surcharge = 0;
let finalBill = 0;

// Calculate electricity charges
if (units <= 100) {
    bill = units * 2;
}
else if (units <= 200) {
    bill = (100 * 2) + (units - 100) * 3;
}
else {
    bill = (100 * 2) + (100 * 3) + (units - 200) * 5;
}

// Calculate 5% surcharge
if (bill > 1000) {
    surcharge = bill * 5 / 100;
}

finalBill = bill + surcharge;

console.log("Units Consumed:", units);
console.log("Electricity Charges: Rs.", bill);
console.log("Surcharge: Rs.", surcharge);
console.log("Final Bill Amount: Rs.", finalBill);
