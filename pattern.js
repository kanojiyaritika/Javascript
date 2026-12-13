console.log("Square of asterisks")

function printSquare(n) {
    for (i = 1; i <= n; i++) {
        line = ''
        for (j = 1; j <= n; j++) {
            line += " *" // line = line+"*"
        }
        console.log(line)
    }
}
printSquare(5)
console.log("----------------------------")

console.log("Right Angle Triangle")

function printTriangle(n){
    for(let i=1; i<=n;i++){
        line = ''
        for(let j=1; j<=i; j++){
            line += " *"
        }
    console.log(line)
    }
}
printTriangle(5)
console.log("----------------------------")

console.log("Inverted Right Angle Triangle")

function printInvertedTriangle(n){
    for(let i=1; i<=n;i++){
        line = ''
        for(let j=n; j>=i; j--){
            line += " *"
        }
        console.log(line)
    }
}
printInvertedTriangle(5)

console.log("----------------------------")

console.log("Pyramid")

function printPyramid(n) {
    for(let i=1;i<=n;i++){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
}
printPyramid(5)

console.log("----------------------------")

console.log("Diamond")

function printDiamond(n) {
    for(let i=1;i<=n;i++){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
    for(let i=n-1;i>=1;i--){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
}
printDiamond(5)

console.log("----------------------------")

console.log("Number Pyramid")

function printNumberPyramid(n) {
    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {
            row += " ";
        }

        for (let k = 1; k <= i; k++) {
            row += i + " ";
        }

        console.log(row);
    }
}
printNumberPyramid(4)

console.log("----------------------------")

console.log("Pascal's Triangle")


function printPascalsTriangle(n) {
    for (let i = 0; i < n; i++) {
        let row = "";
        let num = 1;

        for (let j = 0; j < n - i - 1; j++) {
            row += " ";
        }

        for (let k = 0; k <= i; k++) {
            row += num + " ";
            num = num * (i - k) / (k + 1);
        }

        console.log(row);
    }
}
printPascalsTriangle(5)

console.log("----------------------------")

console.log("Hollow Square")

function printHollowSquare(n) {
    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n; j++) {
            if (i == 1 || i == n || j == 1 || j == n) {
                row += "* ";
            } else {
                row += "  ";
            }
        }

        console.log(row);
    }
}
printHollowSquare(5)

console.log("----------------------------")

console.log("Hourglass Pattern")

function printHourglass(n) {
    for (let i = 2 * n - 1; i >= 1; i -= 2) {
        let line = "";

        for (let k = 1; k <= (2 * n - 1 - i) / 2; k++) {
            line += " ";
        }

        for (let j = 1; j <= i; j++) {
            line += "*";
        }

        console.log(line);
    }

    for (let i = 3; i <= 2 * n - 1; i += 2) {
        let line = "";

        for (let k = 1; k <= (2 * n - 1 - i) / 2; k++) {
            line += " ";
        }

        for (let j = 1; j <= i; j++) {
            line += "*";
        }

        console.log(line);
    }
}
printHourglass(4)

console.log("----------------------------")

console.log("Zig-Zag Pattern")

function printZigZag(n) {
    let cols = 3 * n;

    for (let i = n - 1; i >= 0; i--) {
        let line = "";

        for (let j = 0; j < cols; j++) {
            let pos = j % (2 * n - 2);

            if (pos === i || pos === (2 * n - 2) - i) {
                line += "* ";
            } else {
                line += "  ";
            }
        }

        console.log(line);
    }
}
printZigZag(5)



















