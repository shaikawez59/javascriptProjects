const slides = document.querySelectorAll(".slides");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
let slidesLength = slides.length;
let slideIndex = 0;

nextBtn.addEventListener("click", () => {
  slideIndex++;
  showDisplay();
});

prevBtn.addEventListener("click", () => {
  slideIndex--;
  showDisplay();
});

function showDisplay() {
  if (slideIndex >= slidesLength) {
    slideIndex = 0;
  } else if (slideIndex < 0) {
    slideIndex = slidesLength - 1;
  }
  slides.forEach((slide, index) => {
    if (slideIndex === index) {
      slide.style.display = "block";
      slide.classList.toggle("active",index===slideIndex);
    } else {
      slide.style.display = "none";
    }
  });
}

showDisplay();
setInterval(() => {
  slideIndex++;
  showDisplay();
}, 3000);
