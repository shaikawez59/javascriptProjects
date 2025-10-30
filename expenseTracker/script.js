const input = document.querySelector("#description");
const amount = document.querySelector("#amount");
const category = document.querySelector("#category");
const form = document.querySelector("form");
const body = document.querySelector("#tableBody");
const values = JSON.parse(localStorage.getItem("values")) || [];
const clearBtn = document.querySelector("#clearBtn");

values.forEach((element) => {
  displayExpenses(element.description, element.category, element.amount);
});

function addExpense(e) {
  e.preventDefault();
  const amountVal = amount.value;
  const categoryVal = category.value;
  const inputVal = input.value;
  values.push({
    description: inputVal,
    category: categoryVal,
    amount: amountVal,
  });
  saveToLocalStorage();
  displayExpenses(inputVal, categoryVal, amountVal);
}

function displayExpenses(description, categoryVal, amountVal) {
  const tableRow = document.createElement("tr");
  tableRow.innerHTML = `
  <td>${description}</td>
  <td>${categoryVal}</td>
  <td>${amountVal}</td>
  `;
  body.appendChild(tableRow);

  amount.value = "";
  category.value = "";
  input.value = "";
}

function saveToLocalStorage() {
  localStorage.setItem("values", JSON.stringify(values));
}

function reset() {
  if (confirm("Are you sure you want to clear all of your expenses?")) {
    localStorage.removeItem("values");
    body.innerHTML = "";
    values.length = 0;
  }
}

clearBtn.addEventListener("click", reset);

form.addEventListener("submit", addExpense);
