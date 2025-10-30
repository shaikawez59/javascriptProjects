const startBtn = document.querySelector("#startBtn");
const stopBtn = document.querySelector("#stopBtn");
const logDiv = document.querySelector(".log");
const stateDiv = document.querySelector(".state");

startBtn.addEventListener("click", () => {
  document.addEventListener("keyup", handleUp);
  document.addEventListener("keydown", handleDown);
});

function handleDown(e) {
  logDiv.textContent = `key ${e.key} is down`;
  stateDiv.textContent = "key is down";
}
function handleUp(e) {
  logDiv.textContent = `key ${e.key} is up`;
  stateDiv.textContent = "key is up";
}

stopBtn.addEventListener("click", () => {
  document.removeEventListener("keydown", handleDown);
  document.removeEventListener("keyup", handleUp);
  logDiv.textContent = "";
  stateDiv.textContent = "";
});
