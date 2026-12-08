// Factorial of number
console.log("-----Factorial-----")

n = 5
factorial = 1

for (i=n; i>0; i--){
    factorial = factorial * i
}
console.log("Factorial of",n,"is",factorial);

if (factorial < 10){
    console.log("The Factorial is small.");
}else if (factorial >= 10 && factorial <= 100){
    console.log("The Factorial is moderate.");
}else{
    console.log("The Factorial is large.");
}

// Find even numbers from 1 to 20
console.log("-----Even Numbers-----")

for(i=1; i<=20; i++){
    if(i%2==0)
        console.log(i)
}

// Sum of digits
console.log("-----Sum of Digits-----")

n = 12345
sum = 0

do{
    digit = n % 10
    console.log(digit)
    sum += digit
    n = Math.floor(n/10)
    console.log(n)
}while(n>0)

console.log(sum)

// Fizz Buzz
console.log("-----Fizz Buzz-----")

for (i=1; i<=50; i++){
    if(i % 3 == 0 && i % 5 == 0){
        console.log("FizzBuzz")
    }
    else if(i % 3 == 0){
        console.log("Fizz")
    }
    else if(i % 5 == 0){
        console.log("Buzz")
    }else{
        console.log(i)
    }
}




