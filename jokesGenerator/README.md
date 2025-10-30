# 😂 Joke Generator

A simple and fun **Joke Generator App** built using **HTML, CSS, and JavaScript**.  
It fetches random jokes from a public joke API and displays them instantly on the screen.  
Perfect for learning **API fetching**, **DOM manipulation**, and **event handling** in JavaScript.

---

## 🚀 Features

- 🎲 Generates a new random joke each time you click the button  
- ⚡ Uses **Fetch API** to get jokes from an external source  
- 💬 Clean and minimal user interface  
- 📱 Fully responsive layout  

---

## 🧰 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **HTML5** | Structure of the app |
| **CSS3** | Styling and layout |
| **JavaScript (Vanilla)** | Fetching jokes and handling events |
| **Joke API** | Provides random jokes |

---

## 🧠 How It Works

1. Click the **“Get a Joke”** button  
2. The app sends a **fetch request** to the Joke API  
3. The API responds with a random joke  
4. The app displays the joke on the screen inside the `<p>` tag  

---

## 🔗 API Used

You can use one of these public APIs:

### Option 1: Official Joke API  
https://official-joke-api.appspot.com/random_joke

css
Copy code

**Response Example:**
```json
{
  "setup": "Why don't programmers like nature?",
  "punchline": "It has too many bugs."
}
Option 2: JokeAPI.dev
bash
Copy code
https://v2.jokeapi.dev/joke/Any?type=single
📂 Project Structure
pgsql
Copy code
📁 joke-generator
 ┣ 📜 index.html
 ┣ 📜 style.css
 ┣ 📜 script.js
 ┗ 📜 README.md
🖥️ Setup & Usage
Clone the repository

bash
Copy code
git clone https://github.com/your-username/joke-generator.git
Navigate to the folder

bash
Copy code
cd joke-generator
Open index.html in your browser

Click Get a Joke and enjoy! 😄

