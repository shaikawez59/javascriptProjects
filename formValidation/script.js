const form = document.querySelector("form");
const username = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");

function authenticate(e) {
  e.preventDefault();
  const usernameVal = username.value.trim().toLowerCase();
  const emailVal = email.value;
  const passwordVal = password.value;
  const confirmPasswordVal = confirmPassword.value;
  let valid = true;

  if (usernameVal === "") {
    setError(username, "Username is Required");
    valid = false;
  } else if (usernameVal.length < 3) {
    setError(username, "Username must be at least 3 characters");
    valid = false;
  } else {
    setSuccess(username);
    valid = true;
  }

  if (emailVal === "") {
    setError(email, "Email is required");
    valid = false;
  } else if (!isValidEmail(emailVal)) {
    setError(email, "Email is Invalid");
    valid = false;
  } else {
    setSuccess(email);
    valid = true;
  }

  if (passwordVal === "") {
    setError(password, "password is required");
    valid = false;
  } else if (passwordVal.length < 8) {
    setError(password, "password should be mininum 8 digits");
    valid = false;
  } else {
    setSuccess(password);
    valid = true;
  }

  if (confirmPasswordVal === "") {
    setError(confirmPassword, "confirmPassword is required");
    valid = false;
  } else if (confirmPasswordVal !== passwordVal) {
    setError(confirmPassword, "Password did not match");
    valid = false;
  } else {
    setSuccess(confirmPassword);
    valid = true;
  }

  if (valid) {
    alert("Form Submitted Successfully");
    form.reset();
    clearAllSpans();
  }
}

function isValidEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (regex.test(email)) {
    return true;
  } else {
    return false;
  }
}
function setError(element, message) {
  const span = element.nextElementSibling;
  span.textContent = message;
  span.style.color = "red";
}
function setSuccess(element) {
  const span = element.nextElementSibling;
  span.textContent = "Looks Good";
  span.style.color = "green";
}

function clearAllSpans() {
  document.querySelectorAll("span").forEach((s) => {
    s.textContent = "";
  });
}

form.addEventListener("submit", authenticate);
