const input = document.getElementById("input");
const addBtn = document.getElementById("btn");
const tasks = document.querySelector(".tasks");
const themeToggle = document.getElementById("theme-toggle");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let theme = JSON.parse(localStorage.getItem("theme")) || "light";
themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";

todos.forEach((element) => {
  displayTodo(element);
});

function addTask() {
  const inputVal = input.value.trim();
  if (inputVal !== "") {
    todos.push(inputVal);
    displayTodo(inputVal);
    saveToLocalStorage();
    input.value = "";
  }
}

function displayTodo(textContent) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = textContent;
  const updateBtn = document.createElement("button");
  updateBtn.textContent = "Edit";
  updateBtn.classList.add("edit");
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete");
  updateBtn.addEventListener("click", () => {
    const updatedText = prompt("Edit Your Task", textContent);
    if (updatedText && updatedText.trim() !== "") {
      const index = todos.indexOf(textContent);
      todos[index] = updatedText.trim();
      span.textContent = updatedText.trim();
      saveToLocalStorage();
    }
  });
  deleteBtn.addEventListener("click", () => {
    todos = todos.filter((element) => {
      return element !== textContent;
    });
    saveToLocalStorage();
    li.remove();
  });
  li.appendChild(span);
  li.appendChild(updateBtn);
  li.appendChild(deleteBtn);
  tasks.appendChild(li);
}

function saveToLocalStorage() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", JSON.stringify(isDark ? "dark" : "light"));
});

addBtn.addEventListener("click", addTask);
