
let balance = 10000;
let choice;
let amount;

do {
    choice = Number(prompt(
        "DIGITAL ATM\n" +
        "1. Check Balance\n" +
        "2. Deposit Money\n" +
        "3. Withdraw Money\n" +
        "4. Exit\n\n" +
        "Enter your choice:"
    ));

    switch (choice) {

        case 1:
            console.log("Available Balance: Rs.", balance);
            break;

        case 2:
            amount = Number(prompt("Enter deposit amount:"));

            if (amount > 0) {
                balance = balance + amount;
                console.log("Money deposited successfully.");
                console.log("Updated Balance: Rs.", balance);
            }
            else {
                console.log("Invalid deposit amount.");
            }
            break;

        case 3:
            amount = Number(prompt("Enter withdrawal amount:"));

            if (amount <= 0) {
                console.log("Invalid withdrawal amount.");
            }
            else if (amount % 100 !== 0) {
                console.log("Amount must be a multiple of 100.");
            }
            else if (amount > balance) {
                console.log("Insufficient balance.");
            }
            else {
                balance = balance - amount;
                console.log("Withdrawal successful.");
                console.log("Updated Balance: Rs.", balance);
            }
            break;

        case 4:
            console.log("Thank you for using our ATM.");
            break;

        default:
            console.log("Invalid choice. Please try again.");
    }

} while (choice !== 4);
