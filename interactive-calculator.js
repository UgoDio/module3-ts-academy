const readline = require('readline');

// Create interface for asking questions in terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Welcome to Emmanuel's Interactive Calculator! 🧮🔥");
console.log("You will be asked for two numbers and an operation.\n");

// Ask for first number
rl.question('Enter the first number: ', (num1) => {
    // Ask for second number
    rl.question('Enter the second number: ', (num2) => {
        // Ask for operation
        rl.question('Choose operation:\n1. Addition (+)\n2. Subtraction (-)\n3. Multiplication (×)\n4. Division (÷)\nEnter choice (1-4): ', (choice) => {

            // Convert strings to numbers
            const first = parseFloat(num1);
            const second = parseFloat(num2);

            // Check if inputs are valid numbers
            if (isNaN(first) || isNaN(second)) {
                console.log("Error: Please enter valid numbers! ❌");
            } else {
                let result;

                if (choice === '1') {
                    result = first + second;
                    console.log(`\n✅ ${first} + ${second} = ${result}`);
                } else if (choice === '2') {
                    result = first - second;
                    console.log(`\n✅ ${first} - ${second} = ${result}`);
                } else if (choice === '3') {
                    result = first * second;
                    console.log(`\n✅ ${first} × ${second} = ${result}`);
                } else if (choice === '4') {
                    if (second === 0) {
                        console.log("\n🚫 Error: Cannot divide by zero!");
                    } else {
                        result = first / second;
                        console.log(`\n✅ ${first} ÷ ${second} = ${result}`);
                    }
                } else {
                    console.log("\n❌ Invalid choice! Please select 1-4.");
                }
            }

            console.log("\nThank you for using Emmanuel's Calculator! 🇳🇬🚀");
            rl.close(); // End the program
        });
    });
});