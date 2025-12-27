// List of operations (as strings)
const operations = ["Addition", "Subtraction", "Division", "Multiplication"];

// Display the menu
console.log("Welcome to Emmanuel's Basic Calculator! 🧮");
console.log("Select an operation by number:");
for (let i = 0; i < operations.length; i++) {
    console.log(`${i + 1}. ${operations[i]}`);
}
console.log(""); // Empty line for spacing

// Function to perform calculation
function basicMaths(operationNumber, firstNumber, secondNumber) {
    if (operationNumber === 1) {
        let result = firstNumber + secondNumber;
        console.log(`Addition: ${firstNumber} + ${secondNumber} = ${result}`);
    } else if (operationNumber === 2) {
        let result = firstNumber - secondNumber;
        console.log(`Subtraction: ${firstNumber} - ${secondNumber} = ${result}`);
    } else if (operationNumber === 3) {
        if (secondNumber === 0) {
            console.log("Error: Cannot divide by zero! 🚫");
        } else {
            let result = firstNumber / secondNumber;
            console.log(`Division: ${firstNumber} / ${secondNumber} = ${result}`);
        }
    } else if (operationNumber === 4) {
        let result = firstNumber * secondNumber;
        console.log(`Multiplication: ${firstNumber} × ${secondNumber} = ${result}`);
    } else {
        console.log("Invalid selection! Please choose 1 to 4.");
    }
}
basicMaths(1,3,4);
