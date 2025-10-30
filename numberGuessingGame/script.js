const userInput = document.querySelector("#userInput");
const form = document.querySelector("form");
const previousGuesses = document.querySelector("#previous");
const remainingGuesses = document.querySelector("#remaining");
const result = document.querySelector("#finalResult");

function randomNumberGenarator() {
  return Math.floor(Math.random() * 100) + 1;
}
const randomNumber = randomNumberGenarator();
let guesses = [];
let count = 0;

function validateGuess(e) {
  e.preventDefault();
  const userInputVal = Number(userInput.value);
  if (count >= 0 && count < 10) {
    if (!userInputVal || userInputVal < 1 || userInputVal > 100) {
      result.textContent = "Your guess should be in between 1 to 100 only";
    } else {
      if (userInputVal === randomNumber) {
        result.textContent = "You won";
      } else if (userInputVal < randomNumber) {
        result.textContent = "Your number is too low";
      } else {
        result.textContent = "Your number is too high";
      }
    }
    count++;
    guesses.push(userInputVal);
    userInput.value = "";
    userInput.focus();
    remainingGuesses.textContent = 10 - count;
    previousGuesses.textContent = [...guesses];
  } else {
    result.textContent =
      "You Lost! Please refresh the page to restart the Game";
    userInput.disabled = true;
    form.querySelector("button").disabled = true;
  }
}

form.addEventListener("submit", validateGuess);
