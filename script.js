const buttonValues = [
    "1", "2", "3", "×","÷",
    "4", "5", "6", "+","-",
    "7", "8", "9", "%","^",
    ".", "0"," ", "C", "=",
];

const operators = ["÷", "×", "-", "+", "=","%","^", "C"];
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9",".", " "];

const display = document.getElementById("display");

let A = 0
let operator = null
let B = null

function clearAll() {
    A = null;
    operator = null;
    B = null;
}

for (let i=0; i < buttonValues.length; i++) {
    // goes over the list of button values and create buttons
    let value = buttonValues[i];
    let button = document.createElement("button");
    button.innerText = value;

    // styling the buttons with javascript
    if(operators.includes(value)) {
        button.style.backgroundColor = "#F49D1A";
        button.style.color = "white";
        button.style.width="55px";
        button.style.height="50px"
        button.style.top="117px";
        button.style.left="326px";
        button.style.borderRadius="40px";
    }
    
    if(value == "=" ) {
        button.style.backgroundColor = "#B2B2B2";
        button.style.color = "black";
        button.style.width="55px";
        button.style.height="50px"
        button.style.top="117px";
        button.style.left="326px";
        button.style.borderRadius="40px";
    }

    // processing the button clicks
    button.addEventListener("click", function() {
        // operators functionalities
        if (operators.includes(value)) {
            // the clear all buttons
            if (value === "C") {
                display.value = "0";
                clearAll();
            }
            // percentage calculation
            else if (value === "%") {
                A = Number(display.value) / 100;
                display.value = A;
            }
// equal sign functionality
            else if (value == "=") {
                if(A != null && operator != null){
                    B = Number(display.value);
                    
                if (operator == "÷") {
                        display.value = A/B;
                    }
                    else if (operator == "×") {
                        display.value = A*B;
                    }
                    else if (operator == "-") {
                        display.value = A-B;
                    }
                    else if (operator == "+") {
                        display.value = A+B;
                    }
                    else if (operator == "^") {
                        display.value = Math.pow(A,B);
                    }
                    clearAll();
            }}
            //  this controls how the number inputs are stored and displayed fro one input A  to input B and the operator. 
            else {
                operator = value;
                A = Number(display.value);
                display.value = " ";
            }
        }
        
        else{
            //display numbers or decimal points
            if(value === '.'){
                if(display.value != ' ' && !display.value.includes(value)){
                    display.value += value;
            }
        }
            else if (display.value === "0"){
                display.value = value;
            }
            else{
                display.value += value;   
            }
        }
    })
    // add those button to persist in the DOM
    document.getElementById("buttons").appendChild(button);
}