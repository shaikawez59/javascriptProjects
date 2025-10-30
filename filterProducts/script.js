const input = document.getElementById("input");
const searchBtn = document.getElementById("searchBtn");
const products = document.querySelectorAll(".products");
const categoryFields = document.querySelector(".categoryFields");
const buttons = categoryFields.querySelectorAll("button");

function filterProduct() {
  const inputVal = input.value.trim().toLowerCase();
  const activeCategory =
    categoryFields.querySelector(".active")?.dataset.category ?? null;

  products.forEach((product) => {
    const title = product.querySelector("h2").textContent.toLocaleLowerCase();
    const productCategory = product.dataset.category;
    if (
      (title.includes(inputVal) || inputVal === "") &&
      (activeCategory === productCategory ||
        activeCategory === "all" ||
        activeCategory === null)
    ) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

function setCategory(e) {
  buttons.forEach((btn) => {
    btn.classList.remove("active");
  });
  e.target.classList.add("active");
  filterProduct();
}

filterProduct();
searchBtn.addEventListener("click", filterProduct);
input.addEventListener("keyup", filterProduct);
buttons.forEach((btn) => {
  btn.addEventListener("click", setCategory);
});
