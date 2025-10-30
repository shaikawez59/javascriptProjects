const display = document.querySelector("h1");
const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (e.target.textContent === "c") {
      display.textContent = "";
    } else if (e.target.textContent === "<") {
      display.textContent = display.textContent.slice(0, -1);
    } else if (e.target.textContent === "=") {
      display.textContent = eval(display.textContent);
    } else {
      display.textContent += e.target.textContent;
    }
  });
});
