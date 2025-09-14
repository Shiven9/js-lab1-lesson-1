function sum(): void {
  // refernce input / output controls in DOM using strong typing
  const xInput = document.getElementById("x") as HTMLInputElement;
  const yInput = document.getElementById("y") as HTMLInputElement;
  const resultElement = document.getElementById("result") as HTMLSpanElement;

  // get inputs and do type checking
  const x: number = parseFloat(xInput.value);
  const y: number = parseFloat(yInput.value);

  // If valid numbers, add and display result
  if (isNaN(x) || isNaN(y)) {
    resultElement.textContent = "Please enter valid numbers";
  } else {
    resultElement.textContent = `Result: ${x + y}`;
  }
}

// Guessing Game
function guessNumber(): void {
  // Variable choosing the whole number between 1 and 10
  let randomNumber: number = Math.floor(Math.random() * 10) + 1;
  // returning the value
  console.log("Random number is: ", randomNumber);

  const guessInput = document.getElementById("random") as HTMLInputElement;
  const resultElement = document.getElementById(
    "results"
  ) as HTMLParagraphElement;

  const guess: number = parseInt(guessInput.value);

  // for validation
  if (isNaN(guess) || guess < 1 || guess > 10) {
    resultElement.textContent = "Please enter a number between 1 and 10.";
    return;
  }

  // Comparing with randomNumber
  if (guess === randomNumber) {
    resultElement.textContent = "You got it!";
  } else if (guess < randomNumber) {
    resultElement.textContent = "Too low, try again";
  } else {
    resultElement.textContent = "Too high, try again";
  }
}
