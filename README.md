# GitHub User Explorer

A React web application for searching GitHub profiles, inspecting public repositories, and viewing recent user activity via the GitHub REST API.

🔗 **Live Demo:** [github-user-explorer-lokeshsain.vercel.app](https://github-user-explorer-lokeshsain.vercel.app)

---

## Features

* **Profile Search:** Look up public GitHub users with bio, followers, following, and location.
* **Repository Listing:** View and filter public repositories by language, stars, and update dates.
* **Activity Timeline:** Review recent public event history and contributions.
* **Command Palette:** Keyboard shortcut navigation for quick profile searching.
* **Search History:** Keeps a local list of recently searched profiles.

---

## Tech Stack

* **Frontend:** React 18
* **Build Tool:** Vite 6
* **Icons:** Lucide React
* **Styling:** CSS (`gitStyle.css`)
* **API:** GitHub REST API v3

---

## Project Structure

```
github-user-explorer/
├── src/
│   ├── components/
│   │   ├── activity/        # ActivityTimeline
│   │   ├── common/          # CommandPalette, Header, Toast
│   │   ├── profile/         # ProfileHero, StatsGrid
│   │   └── search/          # HeroSearch, RecentSearches
│   ├── App.jsx              # Main view
│   └── main.jsx             # Entry point
├── gitStyle.css             # Stylesheet
├── vite.config.js
├── package.json
└── LICENSE
```

---

## Getting Started

### Prerequisites

* Node.js (v18.0.0 or higher)
* npm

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

3. **Start local server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## License

Licensed under the [MIT License](LICENSE).
