"use strict";

function sum() {
    // refernce input / output controls in DOM using strong typing
    const xInput = document.getElementById("x");
    const yInput = document.getElementById("y");
    const resultElement = document.getElementById("result");
    // get inputs and do type checking
    const x = parseFloat(xInput.value);
    const y = parseFloat(yInput.value);
    // If valid numbers, add and display result
    if (isNaN(x) || isNaN(y)) {
        resultElement.textContent = "Please enter valid numbers";
    }
    else {
        resultElement.textContent = `Result: ${x + y}`;
    }
}
// Guessing Game
function guessNumber() {
    // Variable choosing the whole number between 1 and 10
    let randomNumber = Math.floor(Math.random() * 10) + 1;
    // returning the value
    console.log("Random number is: ", randomNumber);
    const guessInput = document.getElementById("random");
    const resultElement = document.getElementById("results");
    const guess = parseInt(guessInput.value);
    // for validation
    if (isNaN(guess) || guess < 1 || guess > 10) {
        resultElement.textContent = "Please enter a number between 1 and 10.";
        return;
    }
    // Comparing with randomNumber
    if (guess === randomNumber) {
        resultElement.textContent = "You got it!";
    }
    else if (guess < randomNumber) {
        resultElement.textContent = "Too low, try again";
    }
    else {
        resultElement.textContent = "Too high, try again";
    }
}
//# sourceMappingURL=sum.js.map