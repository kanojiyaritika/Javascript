const num1Elmt = document.getElementById("num1")
const num2Elmt = document.getElementById("num2")
const resultElmt = document.getElementById("result")

function addition(){
   let  n1 = Number(num1Elmt.value)
   let  n2 = Number(num2Elmt.value)
    let add = n1 + n2 
    console.log(add)
    resultElmt.textContent = add
}


function subtract(){
    let  n1 = Number(num1Elmt.value)
    let  n2 = Number(num2Elmt.value)
     let sub = n1 - n2 
    console.log(sub)
    resultElmt.textContent = sub
}


const multiply = () =>{
    let n1 = Number(num1Elmt.value)
    let n2 = Number(num2Elmt.value)
    resultElmt.textContent = n1 * n2
}


const division = () =>{
    let n1 = Number(num1Elmt.value)
    let n2 = Number(num2Elmt.value)
    resultElmt.textContent = n1 / n2
}