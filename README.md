# Knowledge Sharing Platform — Frontend

## 1. Approach

### Architecture Overview
The frontend is a **React 19** single-page application built with **Vite** for fast development. It uses **React Router v7** for client-side routing, **TipTap** as a rich text editor for article content, and **Axios** with JWT interceptors for API communication. Styling is done with **vanilla CSS** using CSS custom properties for a consistent light/dark theme system.

State management is handled through React Context:
- **AuthContext** — Manages user authentication state, JWT token storage, and login/logout flows
- **ThemeContext** — Handles light/dark theme toggle with localStorage persistence

### Folder Structure
```
frontend/src/
├── api/
│   └── axios.js                # Axios instance + JWT interceptors
├── context/
│   ├── AuthContext.jsx         # Auth state (user, token, login/logout)
│   └── ThemeContext.jsx        # Light/dark theme toggle
├── components/
│   ├── Navbar.jsx              # Navigation bar (brand + links | user + auth)
│   ├── ArticleCard.jsx         # Article card for home page listing
│   ├── TipTapEditor.jsx        # Rich text editor with formatting toolbar
│   ├── TipTapEditor.css        # Editor styles
│   ├── AIToolbar.jsx           # AI assistant sidebar (improve, summarize, tags)
│   └── AIToolbar.css           # AI toolbar styles
├── pages/
│   ├── Home.jsx                # Article listing with search + category filter
│   ├── ArticleDetail.jsx       # Full article view with author info
│   ├── CreateArticle.jsx       # New article form + AI toolbar
│   ├── EditArticle.jsx         # Edit article form + AI toolbar
│   ├── Dashboard.jsx           # User's published articles
│   ├── Login.jsx               # Login form
│   └── Signup.jsx              # Registration form
├── App.jsx                     # Router + Context providers
├── index.css                   # Global styles + CSS variables
└── main.jsx                    # React entry point
```

### Key Design Decisions
- **TipTap over CKEditor/Quill** — Better React integration, extensible plugin system, and modern API. Includes formatting toolbar (Bold, Italic, Headings, Lists, Code blocks, Highlight, Undo/Redo) with a `useEffect` hook to sync AI-generated content back into the editor.
- **Vanilla CSS with CSS variables** — No CSS framework dependency. CSS custom properties (`--bg-primary`, `--text-primary`, etc.) enable seamless light/dark theme switching without JavaScript overhead.
- **AI Toolbar as sidebar** — The AI assistant is a sidebar component visible during article creation/editing, providing Improve Writing, Fix Grammar, Make Concise, Suggest Title, Generate Summary, and Suggest Tags features.
- **Protected routes** — Unauthenticated users are redirected to login when accessing create/edit/dashboard pages.
- **Navbar layout** — Brand + nav links (Home, New Article, My Articles) on the left; username + login/logout + theme toggle on the right.
- **Axios interceptors** — Automatically attach JWT token to requests and handle 401 responses by logging the user out.

---

## 2. AI Usage

### Tools Used
- **Google Gemini** (via AI Studio) — Used for component scaffolding, CSS design patterns, and React patterns

### Where AI Helped
- **Code generation** — Generated initial component structure (Navbar, ArticleCard, TipTapEditor, AIToolbar) and page scaffolding
- **UI ideas** — Suggested the light/dark theme implementation using CSS variables, the AI toolbar sidebar layout, and the article card design
- **Refactoring** — Assisted in restructuring the navbar layout and refactoring authentication context
- **API design** — Helped design the Axios interceptor pattern for JWT token management

### Manual Review & Corrections
- Manually reviewed and corrected TipTap editor integration — discovered that TipTap ignores `content` prop changes after initial mount, added `useEffect` with `editor.commands.setContent()` to sync AI-generated content
- Reviewed all authentication flows (login, signup, token storage, logout) for security
- Manually styled all components and pages, adjusting colors, spacing, and responsive behavior
- Tested all user flows: registration, login, article CRUD, AI features, search/filter, theme toggle

---

## 3. Setup Instructions

### Prerequisites
- **Node.js** 18+
- Backend API running on `http://localhost:5000`

### Frontend Setup
```bash
# 1. Install dependencies
cd frontend
npm install

# 2. Start the dev server
npm run dev
```
Opens at `http://localhost:5173`

### Environment
The frontend connects to the backend at `http://localhost:5000` (configured in `api/axios.js`). No additional environment variables are needed for development.
