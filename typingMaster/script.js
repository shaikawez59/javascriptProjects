const userTypeInput = document.querySelector("#input");
const typingParagraph = document.querySelector(".typingParagraph p");
const timeLeft = document.getElementById("timeLeft");
const mistake = document.getElementById("mistakes");
const wpm = document.getElementById("wpm");
const cpm = document.getElementById("cpm");
const btn = document.getElementById("btn");

const paraArray = [
  "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the English alphabet and is often used to test typing speed and accuracy.",

  "Typing fast is not just about speed, it is about accuracy and rhythm. The more you practice, the more your fingers remember the position of the keys.",

  "Technology is evolving faster than ever before. Learning to code is like learning the language of the future, and typing is the first step toward mastering it.",

  "Discipline is the bridge between goals and accomplishment. Consistent effort, even in small amounts, can lead to great improvements over time.",

  "In a world full of distractions, focusing for a few minutes on one task can be a superpower. Typing practice trains your brain to stay sharp and attentive.",

  "Never stop learning, because life never stops teaching. Every mistake is a lesson, and every lesson brings you closer to mastery.",

  "Programming is not about typing fast, but about thinking clearly. Yet, the faster you type, the smoother your thoughts can flow into code.",

  "Success is not built in a day, but it is built every day. Tiny habits create massive results when done consistently over time.",

  "The internet connects people from every corner of the world. With just a few keystrokes, you can share your ideas, learn new skills, and create something amazing.",

  "When you practice typing, you are not just improving your speed; you are building patience, precision, and mental coordination.",

  "Dream big, start small, and act now. Every great journey begins with a single step, or in this case, a single keystroke.",

  "Mistakes are proof that you are trying. Each time you correct an error, your fingers and brain grow more in sync with the keyboard.",

  "Time is the most valuable resource. Typing efficiently helps you save time and focus on what truly matters in your daily life.",

  "Confidence comes from competence. The more you practice, the more confident and fluent you become, both in typing and in thinking.",

  "Great things take time, but consistent effort always pays off. Keep practicing, stay focused, and your speed will naturally improve.",
];

let mistakes = 0;
let timer;
let isTyping = false;
let maxTime = 60;
let timeRemaining = maxTime;
let charIndex = 0;

function loadParagraph() {
  let randomNumber = Math.floor(Math.random() * paraArray.length);
  typingParagraph.textContent = "";
  for (const char of paraArray[randomNumber]) {
    typingParagraph.innerHTML += `<span>${char}</span>`;
  }
  const span = typingParagraph.querySelectorAll("span");
  span[0].classList.add("presentLetter");
  document.addEventListener("keydown", () => {
    userTypeInput.focus();
  });
  typingParagraph.addEventListener("click", () => {
    userTypeInput.focus();
  });
}

function typingInit() {
  if (!isTyping) {
    timer = setInterval(() => {
      timeInit();
    }, 1000);
    isTyping = true;
  }
  const userInputChar = userTypeInput.value.charAt(charIndex);
  const typingParagraphChar = typingParagraph.querySelectorAll("span");
  if (charIndex < typingParagraphChar.length && timeRemaining > 0) {
    if (typingParagraphChar[charIndex].textContent === userInputChar) {
      typingParagraphChar[charIndex].classList.add("correct");
    } else {
      mistakes++;
      typingParagraphChar[charIndex].classList.add("incorrect");
    }
    charIndex++;
    typingParagraphChar[charIndex].classList.add("presentLetter");
    mistake.textContent = mistakes;
    cpm.textContent = charIndex - mistakes;
  } else {
    clearInterval(timer);
    userTypeInput.value = "";
  }
}

function timeInit() {
  if (timeRemaining > 0) {
    timeRemaining--;
    timeLeft.textContent = timeRemaining;
    let wpmVal = Math.round(
      ((charIndex - mistakes) / 5 / (maxTime - timeRemaining)) * 60
    );
    wpm.textContent = wpmVal;
  } else {
    clearInterval(timer);
    userTypeInput.disabled = true;
  }
}

btn.addEventListener("click", () => {
  userTypeInput.value = "";
  mistakes = 0;
  maxTime = 60;
  timeRemaining = maxTime;
  isTyping = false;
  charIndex = 0;
  mistake.textContent = mistakes;
  wpm.textContent = "";
  cpm.textContent = "";
  timeLeft.textContent = timeRemaining;
  clearInterval(timer);
  loadParagraph();
});

userTypeInput.addEventListener("input", typingInit);
loadParagraph();
