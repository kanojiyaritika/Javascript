let username = prompt("Enter username:");

if (username.length < 5) {
    console.log("Username must have at least 5 characters.");
}
else if (username.includes(" ")) {
    console.log("Username must not contain spaces.");
}
else if (!/^[a-zA-Z]/.test(username)) {
    console.log("Username must start with an alphabet.");
}
else if (!/[0-9]/.test(username)) {
    console.log("Username must contain at least one number.");
}
else if (/[0-9]$/.test(username)) {
    console.log("Username must not end with a number.");
}
else {
    console.log("Valid Username");
}