# ⚡ GitHub User Explorer

A developer intelligence tool designed to search GitHub user profiles, analyze repository metrics, inspect recent public activity timelines, and navigate developer records with an integrated command palette.

🔗 **Live Demo:** [github-user-explorer-lokeshsain.vercel.app](https://github-user-explorer-lokeshsain.vercel.app)

---

## ✨ Features

* **User Profile Search:** Instant lookups for any public GitHub account with bio, company, location, follower counts, and join dates.
* **Repository Analytics:** Sort and filter public repositories by stars, forks, language, and update timestamps.
* **Activity Timeline:** Track recent commits, pull requests, issue activities, and release contributions.
* **Command Palette:** Keyboard-first search navigation (`Cmd/Ctrl + K`) for quick profile jumps.
* **Search History:** Persists recently visited profiles for rapid switching.

---

## 🛠️ Tech Stack

* **Framework:** React 18
* **Build Tool:** Vite 6
* **Icons:** Lucide React
* **Styling:** Custom CSS design system (`gitStyle.css`)
* **API Integration:** GitHub REST API v3

---

## 📁 Project Structure

```
github-user-explorer/
├── src/
│   ├── components/
│   │   ├── activity/        # ActivityTimeline & contribution components
│   │   ├── common/          # CommandPalette & modal helpers
│   │   └── user/            # Profile card, repository list & stat badges
│   ├── App.jsx              # Main application shell
│   └── main.jsx             # Entry point
├── gitStyle.css             # Core application stylesheet
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies & scripts
└── LICENSE                  # MIT License
```

---

## 🚀 Getting Started

### Prerequisites

* **Node.js:** v18.0.0 or higher
* **npm:** v9.0.0 or higher

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/thelokeshsain/github-user-explorer.git
   cd github-user-explorer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
