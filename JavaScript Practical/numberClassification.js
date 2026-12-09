let num = Number(prompt("Enter a number:"));
console.log("Number:",num)

// Positive, Negative or Zero
if (num > 0) {
    console.log("Number is Positive");
}
else if (num < 0) {
    console.log("Number is Negative");
}
else {
    console.log("Number is Zero");
}

// Even or Odd
if (num !== 0) {
    if (num % 2 == 0) {
        console.log("Number is Even");
    }
    else {
        console.log("Number is Odd");
    }
}

// Divisible by both 3 and 5
if (num % 3 == 0 && num % 5 == 0) {
    console.log("Number is divisible by both 3 and 5");
}
else {
    console.log("Number is not divisible by both 3 and 5");
}

// Two-digit, Three-digit or Other
let n = Math.abs(num);

if (n >= 10 && n <= 99) {
    console.log("Two-digit number");
}
else if (n >= 100 && n <= 999) {
    console.log("Three-digit number");
}
else {
    console.log("Other number");
}
