# ⌨️ Typing Master

A real-time **Typing Speed Test App** built using **HTML, CSS, and JavaScript**.  
It helps users practice typing speed, track mistakes, and calculate their **WPM (Words Per Minute)** and **CPM (Characters Per Minute)** in a 60-second session.

---

## 🚀 Features

- 🧠 Random paragraph generation for each test
- ⏱️ 60-second countdown timer
- ✅ Real-time tracking of:
  - Mistakes
  - WPM (Words Per Minute)
  - CPM (Characters Per Minute)
- 🔁 Reset/Restart functionality
- 🎨 Responsive & visually clean UI
- ⚡ Instant feedback with color indicators:
  - 🟢 Correct → Green  
  - 🔴 Incorrect → Red  
  - 🟠 Current letter → Orange underline

---

## 🛠️ Tech Stack

- **HTML5** – Structure  
- **CSS3** – Styling & UI effects  
- **JavaScript (Vanilla)** – Logic, timer, DOM updates  

---

## 📚 How It Works

1. When the app loads, it picks a **random paragraph** from the array.
2. As you start typing, a **timer starts automatically**.
3. Each character is compared against the correct one in real time:
   - Correct → Highlighted in green  
   - Incorrect → Highlighted in red
4. After 60 seconds (or end of paragraph):
   - Your **WPM, CPM, and mistakes** are shown.
5. Click **Try Again** to restart with a new paragraph.

---

## 💡 Formula Used

```js
WPM = ((Correct Characters / 5) / Minutes) 
Here:

1 word = 5 characters

Time is tracked in minutes

🧩 Future Improvements
Dark/Light mode toggle

Local leaderboard system

Accuracy percentage display

Custom test durations (e.g., 30s, 60s, 120s)

👨‍💻 Author
Shaik Awez