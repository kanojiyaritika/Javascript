console.log("----Conditional Statements-----")

age = 10
nationality = "Indian"
if(age > 18 && nationality == "Indian"){
    console.log("You can apply for Driving Lience")
}else{
    console.log("You cant apply")
}

console.log("----Conditional Statements-----")

marks = -300
if(marks >=0 && marks<=100){
    if(marks <35){
        console.log("FAIL")
    }else if(marks >= 35 && marks < 60){
        console.log("PASS")
    }else if(marks >=60 && marks <75){
        console.log("PASS With SECOND CLASS")
    }else if(marks >= 75 && marks < 80){
        console.log("PASS with FIRST CLASS")
    }else {
        console.log("PASS With Disti")
    }
}else{
    console.log("Please Enter Valid Marks")
}   

console.log("----Switch Statement----")

const today = new Date()
console.log(today)
console.log(typeof today)
const day = today.getDay()
console.log(day)
console.log(today.getMonth())

switch (day){
    case 1:
        console.log("Today is Monday")
        break
    case 2:
        console.log("Today is Tuesday")
        break

    case 3:
        console.log("Today is Wednesday")
        break

    case 4:
        console.log("Today is Thursday")
        break

    case 5:
        console.log("Today is Friday")
        break

    case 6:
        console.log("HOLIDAY")
        break

    case 0:
        console.log("HOLIDAY")
        break

    default:
        console.log("Enter correct day")
}

console.log("-- for loop --")

for(i = 1; i<=10; i++){
    console.log("13  * ", i, " = ", 13 * i)
}

console.log("-- while loop --")

i = 1 
while(i<=10){
    console.log("13  * ", i, " = ", 13 * i)
    i++
}

console.log("-- do while loop --")

i = 1
do{
    console.log("13  * ", i, " = ", 13 * i)
    i++
}while(i<=10)

// BMI = weight (kg) / height² (m²)
console.log("-- BMI calculate --")

weight = 45
height = 1.525 
BMI = weight / (height * height)


if(BMI < 18.5){
    console.log("Underweight")
} else if(BMI >= 18.5 && BMI < 24.9){
    console.log("Normal weight")
} else if(BMI >= 25 && BMI < 29.9){
    console.log("Overweight")
}else{
    console.log("Obesity")
}


