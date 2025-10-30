# 🖼️ Image Slider

A simple, responsive **Image Slider** built using **HTML**, **CSS**, and **JavaScript**.  
This project demonstrates how to cycle through multiple images with **Previous** and **Next** buttons, along with smooth fade transitions and optional auto-sliding functionality.

---

## 🚀 Features
- Display one image at a time with navigation controls  
- Smooth fade-in/fade-out transition effects  
- Infinite looping between slides  
- Responsive design (works on all screen sizes)  
- Option for automatic image sliding  

---

## 🧠 Concepts Covered
- DOM manipulation using `querySelector` and `forEach`
- Event handling with `addEventListener`
- Conditional rendering of slides
- CSS positioning and transitions
- Responsive button layout using Flexbox

---

## 🛠️ Technologies Used
- **HTML5** – for structure  
- **CSS3** – for layout and animations  
- **JavaScript (ES6)** – for interactivity  

---

## 📂 Project Structure
image-slider/
│
├── index.html # Main HTML file
├── style.css # Styling for slider and buttons
└── script.js # Functionality for slide transitions

yaml
Copy code

---

## 💡 How It Works
1. The slider contains multiple `.slides` inside a `.slider` container.  
2. Each slide is shown or hidden based on the current `slideIndex`.  
3. The “Next” and “Previous” buttons update the `slideIndex`, looping seamlessly.  
4. CSS transitions make the slide switch smooth and visually appealing.  

---

## ▶️ How to Run
1. Clone or download this repository.  
2. Open `index.html` in your browser.  
3. Click the `‹` or `›` buttons to navigate through images.  

*(Optional: Enable auto-slide by uncommenting the `setInterval()` function in `script.js`.)*

---

## 🧩 Sample Code Snippet
```js
let slideIndex = 0;
function showDisplay() {
  if (slideIndex >= slides.length) slideIndex = 0;
  else if (slideIndex < 0) slideIndex = slides.length - 1;

  slides.forEach((slide, i) => {
    slide.style.display = i === slideIndex ? "block" : "none";
  });
}
📸 Preview

✨ Future Improvements
Add swipe gesture support (for mobile)

Add navigation dots below images

Add dynamic image loading from an API

Add captions for each image

🧑‍💻 Author
Shaik Awez