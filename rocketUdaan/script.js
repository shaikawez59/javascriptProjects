const container = document.querySelector(".container");
let mouseX = 0, mouseY = 0;
let rocketX = 0, rocketY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.pageX;
  mouseY = e.pageY;
});

function animateRocket() {
  rocketX += (mouseX - rocketX) * 0.1;
  rocketY += (mouseY - rocketY) * 0.1;
  container.style.left = rocketX + "px";
  container.style.top = rocketY + "px";
  requestAnimationFrame(animateRocket);
}

animateRocket();
