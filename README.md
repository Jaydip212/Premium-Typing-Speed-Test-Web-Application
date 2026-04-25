<div align="center">
  
# ⌨️ TypeFlow — Premium Typing Speed Test

**A sleek, modern, and completely offline typing speed testing platform built with Vanilla JavaScript.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)](#)

[Features](#-core-features) •
[Installation](#-installation) •
[Architecture](#-project-structure) •
[Author](#-author)

</div>

---

## 🌟 About The Project

**TypeFlow** is a startup-level, premium typing speed test web application designed as a modern alternative to platforms like Monkeytype. It provides an exceptionally smooth user experience with glassmorphism UI, a custom animated virtual keyboard, and real-time accuracy analytics. 

The entire application runs **100% locally** in the browser, leveraging `localStorage` to securely save your history, highest scores, and personal settings without requiring any backend server or internet connection.

> *"Master your typing speed with real-time feedback and premium aesthetics."*

---

## 🚀 Core Features

- **⏱️ Precision Timer System** — Choose between 30s, 60s, and 120s testing intervals.
- **📊 Real-Time Analytics** — Live calculation of WPM (Words Per Minute), Accuracy %, Error Count, and Characters Typed.
- **🎹 Interactive Virtual Keyboard** — A beautifully mapped on-screen keyboard that highlights keypresses dynamically in green (correct) or red (incorrect).
- **🌗 Dark / Light Mode** — Premium themes that save your preference automatically.
- **💾 Local Storage Integration** — Completely offline leaderboard and detailed session history tracking.
- **🏆 Personal Best Tracker** — Constantly compares your current speed against your high score and alerts you when you hit a new record!
- **🔒 Anti-Cheat System** — Prevents copy-pasting and strictly controls input focus to ensure 100% genuine test results.

---

## 📸 Screenshots

*(Replace this section with your actual screenshot URLs once uploaded to GitHub)*

```text
[Screenshot Placeholder: Dashboard View]
[Screenshot Placeholder: Leaderboard Modal]
```

---

## 🛠️ Built With

No heavy frameworks. Just pure, clean code:

*   **HTML5** (Semantic structure & Accessibility)
*   **CSS3** (Custom Variables, Flexbox/Grid, Glassmorphism, Animations)
*   **Vanilla JavaScript (ES6+)** (Modular architecture, DOM manipulation)

---

## 📁 Project Structure

TypeFlow uses a clean, highly modular JavaScript structure to keep logic separated and maintainable.

```text
📂 typing-speed-test/
├── 📄 index.html         # Main Application UI
├── 📂 css/
│   └── 📄 style.css      # Variables, Themes, and Layout styling
└── 📂 js/
    ├── 📄 app.js         # Core Event Listeners and Test Logic
    ├── 📄 texts.js       # Dynamic Paragraph Library (Easy/Medium/Hard)
    ├── 📄 keyboard.js    # Virtual Keyboard Mapping & Animation Engine
    ├── 📄 storage.js     # localStorage Abstraction (History, Prefs, Leaderboard)
    ├── 📄 timer.js       # Countdown Timer Module
    ├── 📄 wpm.js         # Math logic for Speed & Accuracy Calculation
    └── 📄 theme.js       # Light/Dark Mode Toggle Module
```

---

## 💻 Installation

Because TypeFlow is built using pure web technologies, no build tools or package managers are required to run it locally.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Jaydip212/Premium-Typing-Speed-Test.git
   ```
2. **Open the project directory:**
   ```bash
   cd Premium-Typing-Speed-Test
   ```
3. **Run the app:**
   Simply double-click on `index.html` to open it in your favorite browser. 
   *(Alternatively, use the VS Code "Live Server" extension for the best experience).*

---

## 👨‍💻 Author

### **Jaydip**
*Passionate Software Developer & Creator of TypeFlow.*

- GitHub: [@Jaydip212](https://github.com/Jaydip212)

---

<div align="center">
  <p>Show some ❤️ by starring this repository!</p>
</div>
