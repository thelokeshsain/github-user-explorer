# ⚡ GitPulse — GitHub User Explorer & Developer Intelligence

<div align="center">

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Vanilla_Design_Tokens-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.badge?style=for-the-badge)

**A high-performance, developer intelligence platform for exploring GitHub profiles, analyzing repository ecosystems, viewing contribution heatmaps, and monitoring real-time public activity.**

[Live Demo](https://lokeshsain.vercel.app/) • [Report Bug](https://github.com/issues) • [Request Feature](https://github.com/issues)

</div>

---

## ✨ Features

- 🔍 **Hero Omnibox & Command Palette (`⌘K` / `Ctrl+K`)**
  - Instant keyboard-accessible search across any GitHub username.
  - Quick developer suggestions (`Linus Torvalds`, `Dan Abramov`, `shadcn`, `Evan You`, `Sindre Sorhus`, `Kent C. Dodds`).
  - Search history tracking persisted in `localStorage` with quick-delete and one-click recall.

- 📊 **52-Week Contribution Heatmap Calendar**
  - Full-year daily contribution grid mapped into 52 weekly columns.
  - 5-tier intensity color gradient matching GitHub's contribution matrix.
  - Interactive tooltip rendered via React Portals with exact contribution counts and formatted dates.

- 🧑‍💻 **Comprehensive Profile Hero & Stats Grid**
  - High-resolution avatar with automatic fallback placeholder.
  - Calculated tenure on GitHub (*"Joined X years ago"*).
  - Derived follower-to-following community ratio.
  - Aggregated metrics across public repositories: total stars received, forks, public gists, and followers.
  - One-click profile share link with toast feedback.

- 📈 **Developer Insights & Repository Composition**
  - Multi-segment language distribution bar with official GitHub color codes and percentage breakdown.
  - Repository breakdown metrics: Original vs. Forked vs. Archived repositories.

- 📂 **Interactive Repository Explorer**
  - Real-time instant text search across repo titles and descriptions.
  - Language filter dropdown dynamically populated from active repositories.
  - Source filter: **All**, **Sources**, or **Forks**.
  - Multi-criteria sorting: **Stars** (descending), **Forks**, **Recently Updated**, and **Name (A–Z)**.
  - Clean pagination with smooth progressive loading.

- ⏱️ **Real-Time Public Activity Stream**
  - Visual timeline of the user's latest public actions: Git commits (`PushEvent`), Pull Requests, Issues opened/closed, Starred repos (`WatchEvent`), and Repository creations (`CreateEvent`).

- 🛡️ **Intelligent Caching & Rate-Limit Protection**
  - In-memory & `sessionStorage` caching layer (10-minute TTL) to safeguard against GitHub API rate limits.
  - Comprehensive error states: interactive 404 with username suggestions, 403 Rate Limit countdown timer, network offline detection, and top-level React Error Boundary.

- 🌓 **Adaptive Dark & Light Theme**
  - Seamless toggle with instant persistence in `localStorage` and dynamic CSS variable design system.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Modern Vanilla CSS with CSS Custom Properties, Glassmorphism, and responsive CSS Grid/Flexbox
- **Data Source**: GitHub REST API v3 & Contributions API

---

## 📁 Project Structure

```
├── public/
├── src/
│   ├── components/
│   │   ├── activity/
│   │   │   └── ActivityTimeline.jsx   # Public events timeline
│   │   ├── common/
│   │   │   ├── CommandPalette.jsx     # ⌘K Command palette modal
│   │   │   ├── ErrorBoundary.jsx      # Top-level React error boundary
│   │   │   ├── Footer.jsx             # Modern developer footer
│   │   │   ├── Header.jsx             # Top navigation with theme toggle & ⌘K
│   │   │   ├── Skeleton.jsx           # Shimmer loading placeholders
│   │   │   └── Toast.jsx              # Toast notification system
│   │   ├── error/
│   │   │   └── ErrorDisplay.jsx       # 404, 403, and network error views
│   │   ├── profile/
│   │   │   ├── ContributionGraph.jsx  # 52-week activity calendar heatmap
│   │   │   ├── DeveloperInsights.jsx  # Tech breakdown & repo composition
│   │   │   ├── Organizations.jsx      # Organization badges
│   │   │   ├── ProfileHero.jsx        # Avatar, bio, and social links
│   │   │   └── StatsGrid.jsx          # Profile statistics & ratios
│   │   ├── repos/
│   │   │   ├── RepoCard.jsx           # Repository display card
│   │   │   └── RepoList.jsx           # Repo explorer with search/filters/sort
│   │   └── search/
│   │       └── HeroSearch.jsx         # Omnibox with history & suggestions
│   ├── services/
│   │   └── githubApi.js               # GitHub REST API client & cache layer
│   ├── utils/
│   │   ├── formatters.js              # Date, number, and ratio formatters
│   │   ├── languageColors.js          # GitHub language color mappings
│   │   └── storage.js                 # LocalStorage & SessionStorage helpers
│   ├── App.jsx                        # Main application orchestrator
│   ├── index.css                      # Global design system & theme tokens
│   └── main.jsx                       # Application entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/<your-username>/github-user-explorer.git
   cd github-user-explorer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| <kbd>⌘</kbd> + <kbd>K</kbd> / <kbd>Ctrl</kbd> + <kbd>K</kbd> | Open Command Palette |
| <kbd>Esc</kbd> | Close Modal / Command Palette |
| <kbd>Enter</kbd> | Submit Search Query |

---

## 👤 Author

**Lokesh Sain**
- Portfolio: [lokeshsain.vercel.app](https://lokeshsain.vercel.app/)
- GitHub: [@lokeshsain](https://github.com/)

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
