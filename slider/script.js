const threeDotsBtn = document.querySelector(".threeDots button");
const wrongBtn = document.querySelector(".wrong button");
const nav = document.querySelector("nav");
const overlay = document.querySelector(".overlay");

threeDotsBtn.addEventListener("click", () => {
  nav.style.left = "0";
  overlay.classList.add("active");
});

wrongBtn.addEventListener("click", () => {
  nav.style.left = "-250px";
  overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
  nav.style.left = "-250px";
  overlay.classList.remove("active");
});
