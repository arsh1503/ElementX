# ElementX — Interactive Periodic Table

A React web app for exploring the periodic table: an interactive element grid,
side-by-side comparisons, flashcards, a timed quiz, a compound database with a
Lab Cart, and a live molar mass calculator.

This was originally a single 1,265-line `.jsx` file. It has been reorganised
into a standard multi-file React project so each part is easy to open,
explain, and mark on its own.

## How to run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Project structure

```
elementx-project/
├── index.html                  Page shell, loads src/main.jsx
├── package.json                Dependencies & npm scripts
├── vite.config.js              Build tool config
│
└── src/
    ├── main.jsx                 Entry point — mounts Redux Provider, Router, Contexts, <App />
    │                            (public/compounds.json is the JSON file loaded with fetch())
    ├── App.jsx                  Route table (one <Route> per page, inside <Layout />)
    ├── index.css                Global styles, utility classes, animation keyframes
    │
    ├── context/                 GLOBAL UI state (Context API)
    │   ├── ThemeContext.jsx      dark/light theme (saved in localStorage) -> useTheme()
    │   ├── ElementContext.jsx    compare list (useCallback/useMemo)       -> useElements()
    │   └── AuthContext.jsx       session + register/login/logout (hashed pw) -> useAuth()
    │
    ├── hooks/                   Custom hooks
    │   ├── useLocalStorage.js    useState that persists in the browser
    │   ├── useDebounce.js        delays a fast-changing value (search box)
    │   ├── useDocumentTitle.js   keeps the browser tab title in sync
    │   └── useFocusShortcut.js   press "/" to focus the search box
    │
    ├── routes/
    │   └── ProtectedRoute.jsx    redirects to /login when not signed in
    │
    ├── store/                   GLOBAL DATA state (Redux Toolkit)
    │   ├── index.js              configureStore + localStorage persistence
    │   ├── compoundsSlice.js     compounds list, async thunk, loading/error status
    │   ├── cartSlice.js          Lab Cart (add / +/- / remove / clear) + selectors
    │   └── usersSlice.js         registered users (+ seeded admin), saved in localStorage
    │
    ├── data/                    Pure data — no UI logic
    │   ├── themes.js · categories.js · facts.js · elements.js · compounds.js · quizBank.js
    │
    ├── utils/
    │   ├── parseFormula.js       Parses formulas like "Ca(OH)2"; molarMassOf()
    │   ├── validators.js         Form validation functions (compound, login, sign-up)
    │   ├── passwordHash.js       PBKDF2 salted password hashing (Web Crypto API)
    │   └── shuffleArr.js         Fisher–Yates array shuffle
    │
    └── components/
        ├── common/               Swatch, GlassCard, CategoryLegend, ShellDiagram,
        │                         StarryBackground, ElementTile, DetailPanel
        ├── layout/               Layout (Navbar + <Outlet/> + Footer), Navbar, Footer
        ├── forms/                Reusable inputs + the Add Compound form
        │   ├── TextInput.jsx
        │   ├── SelectInput.jsx
        │   └── AddCompoundForm.jsx
        ├── tools/                MolarMassCalculator
        └── pages/                One file per route
            ├── HomePage · ComparePage · FlashcardsPage · QuizPage
            ├── CompoundsPage      search, add (form), delete, add-to-cart, async loading
            ├── CartPage           Lab Cart with quantities, GST and total
            ├── ElementModal       nested + dynamic route /element/:symbol
            ├── LoginPage          validated sign-in, checks email + password hash
            ├── SignupPage         validated registration (name, email, strong password, confirm)
            ├── AdminPage          ADMIN ONLY — table of registered users, search, delete
            ├── CheckoutPage       PROTECTED — needs sign-in
            ├── ToolsPage
            └── NotFoundPage       404
```

## Routes

| URL | Page |
|---|---|
| `/` | Periodic table (home) — search, category filter, Table/List view |
| `/element/:symbol` | Nested + dynamic route: element panel over the home page (`/element/Fe`, case-insensitive; bad symbol -> 404) |
| `/compare` | Compare up to 3 elements |
| `/flashcards` | Flashcards |
| `/quiz` | Quiz |
| `/compounds` | Compound database (`/compounds?error=1` demos the error + Retry state) |
| `/cart` | Lab Cart |
| `/tools` | Tools |
| `/login` | Sign in |
| `/signup` | Create an account |
| `/checkout` | **Protected** — redirects to `/login`, then back here after signing in |
| `/admin` | **Admin only** — list of registered users (signed-in non-admins are sent home) |
| anything else | 404 page |

## State management — what lives where

| State | Where | Why |
|---|---|---|
| Theme, compare list, signed-in user | **Context API** | Small UI state needed by many components |
| Selected element | **URL route param** (`/element/:symbol`) | Shareable / bookmarkable |
| Compounds list (+ loading / error) | **Redux Toolkit** `compoundsSlice` | Shared data, async loading, add/delete |
| Lab Cart | **Redux Toolkit** `cartSlice` | Shared by Compounds page, Cart page and Navbar badge |
| Quiz progress, flashcard flip, search text, category filter, view mode, "form open" | **Local `useState`** | Only one component cares |

Async flow: `fetchCompounds` (a `createAsyncThunk` that calls `fetch()` on `public/compounds.json`) moves status through
`idle -> loading -> succeeded | failed`; the page shows a spinner, the list, or
an error message with a Retry button.

## Accounts & admin

- Anyone can register at `/signup`. A user is saved **only after every validation rule passes**.
- Passwords are never stored in plain text: a random salt + PBKDF2/SHA-256 hash is saved (`utils/passwordHash.js`).
- Name and email use browser autofill (`autoComplete="name"` / `"email"` / `"username"`); password fields use `autoComplete="new-password"` so they are not autofilled.
- Built-in admin for demos: **admin@elementx.com / Admin@123**. Only this role can open `/admin`.
- DEMO LIMIT: there is no server, so users are stored in this browser's localStorage and the admin only sees sign-ups made in the same browser.

## Form handling

`AddCompoundForm` is a controlled form built from reusable `TextInput` and
`SelectInput` components. Validation lives in `utils/validators.js` (required
fields, length limits, formula check via `parseFormula`, positive-number price,
duplicate-name check). Errors appear after a field is touched or on submit, and
molar mass is calculated automatically from the formula.

## Syllabus coverage (where to find each topic)

| Topic | Where it is in ElementX |
|---|---|
| HTML5 structure, semantic tags | `<header>`, `<nav aria-label>`, `<main id="main">`, `<section>`, `<footer>` — `Layout.jsx`, `Navbar.jsx`, `Footer.jsx` |
| Accessibility basics | Skip link, `:focus-visible` ring, `aria-label` / `aria-pressed` / `aria-expanded`, `role="dialog"` + Escape key, labelled form fields with `role="alert"` errors |
| CSS3, Box Model, Flexbox, Grid | `index.css` (hand-written utilities); periodic table is a CSS Grid (`HomePage.jsx`), cards/nav use Flexbox |
| Responsive, media queries, mobile-first | `index.css` `@media (min-width…)` breakpoints (base styles are mobile, `sm:`/`lg:` add desktop), `prefers-reduced-motion` |
| Git / GitHub | Commit history (one commit per feature) |
| ES6+ (destructuring, spread, modules, arrow fns) | Used throughout, e.g. `store/*.js`, `utils/*.js` |
| Promises, async/await, **fetch API**, JSON | `store/compoundsSlice.js` — `fetch("compounds.json")`, `response.ok`, `response.json()`, try/catch |
| DOM manipulation & event handling | `useDocumentTitle` (document.title), Escape / "/" keyboard listeners (`DetailPanel.jsx`, `useFocusShortcut.js`) |
| Browser storage | `useLocalStorage` (theme, user), cart + custom compounds in `store/index.js` |
| Forms & controlled components | `AddCompoundForm.jsx`, `LoginPage.jsx`, search boxes |
| React basics: components, props, JSX, lists, conditional rendering | `components/**`, `ElementTile`, compound cards, loading/error/empty states |
| `useState` / `useEffect` | Everywhere (e.g. `QuizPage` timer, `CompoundsPage` fetch on mount) |
| `useRef` | `QuizPage` timer; search-box focus in `HomePage` / `CompoundsPage` |
| `useMemo` / `useCallback` / `React.memo` | `HomePage` (match set, visible list, `openElement`), `ElementTile` (memo), `ElementContext` |
| Custom hooks | `src/hooks/*` |
| Lifting state up, prop drilling | Search / filter state lives in `HomePage` and flows down to `CategoryLegend` and `ElementTile`; `Context` used to avoid deeper drilling |
| React Router: nested, dynamic, params, protected, 404 | `App.jsx`, `ElementModal.jsx` (`useParams`), `ProtectedRoute.jsx`, `NotFoundPage.jsx` |
| Context API, global vs local state | `src/context/*` vs component `useState` (see table above) |
| Redux Toolkit, async state, loading/error | `src/store/*`, `CompoundsPage.jsx` |
| Mini-project: shopping cart | Lab Cart — `cartSlice.js`, `CartPage.jsx`, `CheckoutPage.jsx` |
| Form validation & reusable inputs | `utils/validators.js`, `components/forms/*` |

## Why split it this way

- **`data/`** holds facts, not behaviour — the kind of thing you could hand to
  someone with no coding background and they'd still understand it.
- **`utils/`** holds small, testable functions with no React in them at all.
- **`components/common/`** holds pieces reused across more than one page
  (e.g. `GlassCard` is used on every page).
- **`components/pages/`** has exactly one file per item in the navigation bar,
  so it's easy to point at a tab in the running app and open the matching file.
- **`App.jsx`** is intentionally short — it just wires the pieces together and
  owns the state that's shared across pages (current theme, selected element,
  and the compare list).

## Tech stack

- React 18 + Vite
- React Router (routing)
- Redux Toolkit + React-Redux (global data state)
- Plain CSS with a small hand-written utility set (`index.css`) and inline theme styles
- Hand-drawn SVG icon set in `src/icons/`

## Changelog

- **v1.3** — Real sign-up / login with validation (name, email, duplicate check, strong password, confirm), hashed passwords, `usersSlice` in Redux, role-based `ProtectedRoute`, and an admin-only `/admin` users page.
- **v1.2** — Syllabus pass: semantic HTML + accessibility; custom hooks; working home
  search / category filter / Table-List toggle; `useMemo` / `useCallback` / `React.memo`;
  `/element/:symbol` nested dynamic route; compounds loaded with real `fetch()` from JSON;
  theme saved in localStorage; demo sign-in with a protected `/checkout` route.
- **v1.1** — React Router with Layout + 404; Context API for theme and compare;
  Redux Toolkit store (compounds with async loading/error handling, Lab Cart);
  Add Compound form with validation and reusable inputs; working compound search.
- **v1.0** — Original multi-file ElementX project.
