const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const retrieveBtn = document.getElementById("retrieveBtn");
const canvas = document.getElementById("canvas");
const inputText = document.getElementById("inputText");
const inputBackground = document.getElementById("inputBackground");
const selectFont = document.getElementById("selectFont");

const ctx = canvas.getContext("2d");

let isDrawing = false;
let lastX = 0,
  lastY = 0;

canvas.addEventListener("contextmenu", (e) => {
  e.preventDefault();
});

inputText.addEventListener("change", (e) => {
  ctx.strokeStyle = e.target.value;
  ctx.fillStyle = e.target.value;
});

inputBackground.addEventListener("change", (e) => {
  ctx.fillStyle = e.target.value;
  ctx.fillRect(0, 0, 800, 400);
});

selectFont.addEventListener("change", (evt) => {
  ctx.lineWidth = evt.target.value;
});

canvas.addEventListener("mousedown", (evt) => {
  isDrawing = true;
  lastX = evt.offsetX;
  lastY = evt.offsetY;
});

canvas.addEventListener("mousemove", (evt) => {
  if (isDrawing) {
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(evt.offsetX, evt.offsetY);
    ctx.stroke();

    lastX = evt.offsetX;
    lastY = evt.offsetY;
  }
});

canvas.addEventListener("mouseup", () => {
  isDrawing = false;
});

// buttons functionality
clearBtn.addEventListener("click", () => {
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 800, 400);
});
saveBtn.addEventListener("click", () => {
  localStorage.setItem("canvaContent", canvas.toDataURL());
  let link = document.createElement("a");
  link.href = canvas.toDataURL();
  link.download = "my-canva.png";
  link.click();
});
retrieveBtn.addEventListener("click", () => {
  let savedCanvas = localStorage.getItem("canvaContent");
  if (savedCanvas) {
    let img = new Image();
    img.src = savedCanvas;
    img.onload = (evt) => {
      ctx.drawImage(img, 0, 0);
    };
  }
});
