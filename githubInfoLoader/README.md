# 🌐 GitHub Profile Viewer

A simple web application that fetches and displays GitHub user profiles using the **GitHub REST API**.  
Built using **HTML, CSS, and JavaScript**, this project helps you practice working with **API fetching**, **DOM manipulation**, and **asynchronous JavaScript**.

---

## 🚀 Features

- 🔍 Search for any GitHub username  
- 👤 Display profile details like name, bio, followers, following, and public repositories  
- 🖼️ Shows the user’s avatar image and profile link  
- ⚡ Fetches data instantly using the **GitHub API**  
- 📱 Fully responsive and clean UI design  

---

## 🧰 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **HTML5** | Structure of the app |
| **CSS3** | Styling and layout |
| **JavaScript (Vanilla)** | API fetching and dynamic content |
| **GitHub API** | Fetching real user data |

---

## 📸 Preview

![App Screenshot](./preview.png)

*(You can replace `preview.png` with your project’s screenshot.)*

---

## 🧠 How It Works

1. User enters a **GitHub username** in the input field  
2. The app makes a **fetch request** to the GitHub API  
3. The profile data (name, avatar, followers, etc.) is extracted from the JSON response  
4. The app dynamically displays this data inside a styled profile card  

---

## 🪄 API Used

**GitHub API Endpoint:**
https://api.github.com/users/{username}

makefile
Copy code

Example:
https://api.github.com/users/octocat

yaml
Copy code

---

## 🧩 Project Structure

📂 github-profile-viewer
┣ 📜 index.html
┣ 📜 style.css
┣ 📜 script.js
┗ 📜 README.md

yaml
Copy code

---

## 🖥️ Setup & Usage

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/github-profile-viewer.git
Navigate to the folder:

bash
Copy code
cd github-profile-viewer
Open index.html in your browser

Enter any GitHub username and click Get Profile
