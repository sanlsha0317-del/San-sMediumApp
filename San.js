let firstNumber="";
let operator="";
let secondNumber="";
function pressButton(value){
    if (value==="+" || value==="-"  || value==="*" || value==="/"){
        operator = value;
        document.querySelector("#input").innerText = firstNumber + operator;
    }else if (operator===""){
        firstNumber = firstNumber + value;
        document.querySelector("#input").innerText = firstNumber;
    } else{
        secondNumber = secondNumber + value;
        document.querySelector("#input").innerText =  firstNumber + operator + secondNumber;
    }
}
function calculate(){
    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);
    let answer = 0;
    if(operator === "+"){
        answer = num1 + num2;
    }else if(operator === "-") {
        answer = num1 - num2;
    }else if(operator === "*") {
        answer = num1 * num2;
    }else if(operator==="/"){
        if (num2===0){
            document.querySelector("#input").innerText = firstNumber + operator + secondNumber;
            document.querySelector("#result").innerText = "Error";
        }
        answer = num1/num2;
    }
    document.querySelector("#input").innerText = firstNumber + operator + secondNumber;
    document.querySelector("#result").innerText = answer;
    firstNumber = String(answer);
    operator = "";
    secondNumber = "";
}
function clearDisplay(){
    firstNumber="";
    operator="";
    secondNumber="";
    document.querySelector("#input").innerText = "";
    document.querySelector("#result").innerText="0";
}
