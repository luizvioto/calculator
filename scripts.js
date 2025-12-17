//get input from buttons
//concatenate in the div
//get string from div when pressed =
//transform into operation
//show result in the div

//query all the selectors
const one = document.querySelector("#one");
const two = document.querySelector("#two");
const three = document.querySelector("#three");
const four = document.querySelector("#four");
const five = document.querySelector("#five");
const six = document.querySelector("#six");
const seven = document.querySelector("#seven");
const eight = document.querySelector("#eight");
const nine = document.querySelector("#nine");
const zero = document.querySelector("#zero");
const clear = document.querySelector("#clear");
const plus = document.querySelector("#plus");
const minus = document.querySelector("#minus");
const divide = document.querySelector("#divide");
const float = document.querySelector("#float");
const multiply = document.querySelector("#multiply");
const equal = document.querySelector("#equal");

const buttons = document.querySelector(".buttons");

const result = document.querySelector("#result");

function addOp(a,b){
    return Number(a)+Number(b);
}

function minusOp(a,b){
    return a-b;
}

function multiplyOp(a,b){
    return a*b;
}

function divideOp(a,b){
    return a/b;
}

function operate(display){
    let splited = display.split(" ");
    let resultOp;
    switch(splited[1]){
        case "+":
            resultOp = addOp(splited[0], splited[2]);
            break;
        case "-":
            resultOp = minusOp(splited[0], splited[2]);
            break;
        case "*":
            resultOp = multiplyOp(splited[0], splited[2]);
            break;
        case "/":
            resultOp = divideOp(splited[0], splited[2]);
            break;        
    }
    return resultOp;
}

let tokens = 0;
let floatFlag = false;
let resultFlag = false;
let display = "";

buttons.addEventListener("click", (e) => {
    switch(e.target.id){
        case "one": 
            if(tokens==0 || tokens==2) tokens++;
            if(resultFlag==true){
                display = "";
                tokens = 1;
                floatFlag = false;
                resultFlag = false;
            }
            display += "1";
            break;
        case "two":
            if(tokens==0 || tokens==2) tokens++;
            if(resultFlag==true){
                display = "";
                tokens = 1;
                floatFlag = false;
                resultFlag = false;
            }
            display += "2";
            break;
        case "three":
            if(tokens==0 || tokens==2) tokens++;
            if(resultFlag==true){
                display = "";
                tokens = 1;
                floatFlag = false;
                resultFlag = false;
            }
            display += "3";
            break;
        case "four":
            if(tokens==0 || tokens==2) tokens++;
            if(resultFlag==true){
                display = "";
                tokens = 1;
                floatFlag = false;
                resultFlag = false;
            }
            display += "4";
            break;
        case "five":
            if(tokens==0 || tokens==2) tokens++;
            if(resultFlag==true){
                display = "";
                tokens = 1;
                floatFlag = false;
                resultFlag = false;
            }
            display += "5";
            break;
        case "six":
            if(tokens==0 || tokens==2) tokens++;
            if(resultFlag==true){
                display = "";
                tokens = 1;
                floatFlag = false;
                resultFlag = false;
            }
            display += "6";
            break;
        case "seven":
            if(tokens==0 || tokens==2) tokens++;
            if(resultFlag==true){
                display = "";
                tokens = 1;
                floatFlag = false;
                resultFlag = false;
            }
            display += "7";
            break;
        case "eight":
            if(tokens==0 || tokens==2) tokens++;
            if(resultFlag==true){
                display = "";
                tokens = 1;
                floatFlag = false;
                resultFlag = false;
            }
            display += "8";
            break;
        case "nine":
            if(tokens==0 || tokens==2) tokens++;
            if(resultFlag==true){
                display = "";
                tokens = 1;
                floatFlag = false;
                resultFlag = false;
            }
            display += "9";
            break;
        case "zero":
            if(tokens === 0) break;
            if(resultFlag==true){
                display = "";
                tokens = 1;
                floatFlag = false;
                resultFlag = false;
            }
            display += "0";
            break;
        case "plus":
            if(tokens === 0 || tokens ==2) break;
            if(tokens==1) tokens++;
            if(tokens==3){
                display = operate(display);
                tokens = 2;
            }
            display += " + ";
            floatFlag = false;
            resultFlag = false;
            break;
        case "minus":
            if(tokens === 0 || tokens ==2) break;
            if(tokens==1) tokens++;
            if(tokens==3){
                display = operate(display);
                tokens = 2;
            }
            display += " - ";
            floatFlag = false;
            resultFlag = false;
            break;
        case "divide":
            if(tokens === 0 || tokens ==2) break;
            if(tokens==1) tokens++;
            if(tokens==3){
                display = operate(display);
                tokens = 2;
            }
            display += " / ";
            floatFlag = false;
            resultFlag = false;
            break;
        case "float":
            if(tokens === 0 || tokens ==2 || floatFlag==true) break;
            display += ".";
            floatFlag = true;
            resultFlag = false;
            break;
        case "multiply":
            if(tokens === 0 || tokens ==2) break;
            if(tokens==1) tokens++;
            if(tokens==3){
                display = operate(display);
                tokens = 2;
            }
            display += " * ";
            floatFlag = false;
            resultFlag = false;
            break;
        case "clear":
            display = "";
            tokens = 0;
            floatFlag = false;
            resultFlag = false;
            break;
        case "equal":
            display = operate(display);
            tokens = 1;
            resultFlag = true;
            break;
    }

    result.textContent = display;
});






