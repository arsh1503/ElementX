# ElementX — Interactive Periodic Table

**ElementX** is an interactive chemistry learning web application built with **React and Vite**. It brings periodic-table exploration, element comparison, study activities, a full-CRUD compound database with live PubChem lookup, and seven interactive chemistry tools together in one place.

## ✨ Features

- **Interactive periodic table** — browse all 118 elements, search by name, symbol, or atomic number, filter by category, and switch between periodic table and sorted, paginated list views.
- **Element details & electron shells** — open a dedicated element modal (`/element/:symbol`) with **Overview** and animated **Electron Shells** tabs.
- **Element comparison** — compare up to three elements side by side.
- **Flashcards** — revise element facts by category filter or shuffle the full deck.
- **Timed quiz & history** — practise chemistry knowledge with timed quizzes and review/clear recent attempt history saved in `localStorage`.
- **Compound database (Full CRUD + PubChem API)** — search, filter by category, sort by name or molar mass, paginate results, create/edit/delete custom compounds through a validated form, and import live chemical data from the **PubChem REST API** using Axios with automatic retry and error recovery.
- **7 Working Chemistry Tools** — Molar Mass Calculator, Equation Balancer, Percent Composition, Molarity Calculator, Dilution Calculator ($C_1V_1 = C_2V_2$), Solubility Table, and SPDF Orbital Atlas, with category filtering.
- **Theme, UI patterns & feedback** — dark/light themes, toast notifications, reusable tabs, dropdown menus, pagination, keyboard shortcuts (`/` to focus search, `Escape` to close modals), and an `ErrorBoundary` fallback.
- **Accounts & access control** — sign-up and sign-in flows and an admin-only user management page.

## 🧰 Tech Stack

- **React 18** — component-based UI with `React.lazy` + `Suspense` code splitting, `React.memo`, and `ErrorBoundary`
- **Vite** — development server, `VITE_*` environment configuration, and production bundling
- **React Router** — nested, dynamic, and protected client-side routing
- **Redux Toolkit & React Redux** — shared compound CRUD state and registered users state
- **Context API** — shared theme, element comparison, authentication, and toast notification state
- **Axios** — third-party PubChem REST API integration with retry support
- **Jest & React Testing Library** — unit, UI component, and integration tests
- **JavaScript (ES modules), HTML5, and CSS3**
- **localStorage** — persists theme, session, custom compounds, users, and quiz attempt history in the browser

## 🚀 Getting Started

### Prerequisites

Install a current version of **Node.js** (which includes npm).

### Installation

1. Clone or download this repository.
2. Open a terminal in the `ElementX/` folder — the folder containing `package.json`.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite in your terminal (commonly `http://localhost:5173`).

### Running Tests

Run the Jest + React Testing Library test suite (6 suites, 25 tests):

```bash
npm test
```

Watch mode during development:

```bash
npm run test:watch
```

### Production Build & Deployment

To create a production build:

```bash
npm run build
```

To preview the generated build locally:

```bash
npm run preview
```

The production output is written to `dist/`. SPA rewrite rules are preconfigured for both **Vercel** (`vercel.json`) and **Netlify** (`netlify.toml`) so refreshing nested routes works without 404 errors.

#### Environment Variables

Vite reads configuration from `.env` via `src/config/env.js` (with safe fallback defaults):

```env
VITE_APP_NAME=ElementX
VITE_PUBCHEM_API_URL=https://pubchem.ncbi.nlm.nih.gov/rest/pug
VITE_API_RETRY_COUNT=2
VITE_PAGE_SIZE=6
```

## 🗺️ Pages and Routes

| Route | Description |
|---|---|
| `/` | Periodic table, debounced search, category filters, and table/paginated list views |
| `/element/:symbol` | Element details modal with Overview & Electron Shells tabs (e.g. `/element/Fe`) |
| `/compare` | Compare up to three elements side by side |
| `/flashcards` | Interactive flashcards with working category filters and shuffle |
| `/quiz` | Timed chemistry quiz with persisted Recent Attempts history |
| `/compounds` | Full-CRUD compound database, category filter, sorting, pagination, and live PubChem API lookup |
| `/tools` | Seven interactive chemistry tools with group filters |
| `/login` | Sign in |
| `/signup` | Create an account |
| `/admin` | Admin-only user management page |
| Any unknown route | Not-found page |

## 🗂️ Project Structure

```text
ElementX/
├── .env
├── babel.config.cjs
├── index.html
├── jest.config.cjs
├── netlify.toml
├── package.json
├── package-lock.json
├── vercel.json
├── vite.config.js
├── public/
│   └── compounds.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── setupTests.js
    ├── __tests__/
    │   ├── CompoundsPage.test.jsx
    │   ├── compoundsSlice.test.js
    │   ├── parseFormula.test.js
    │   ├── tools.test.jsx
    │   ├── uiPatterns.test.jsx
    │   └── validators.test.js
    ├── components/
    │   ├── common/       # Element tiles, detail modal, tabs, dropdown, pagination, shell diagram, error boundary
    │   ├── layout/       # Navbar, page layout, footer
    │   ├── forms/        # Reusable inputs and add/edit compound form
    │   ├── pages/        # Lazy-loaded application pages
    │   └── tools/        # 7 interactive chemistry calculators & visualizers
    ├── config/           # Environment configuration (env.js)
    ├── context/          # Theme, element comparison, authentication, and toast contexts
    ├── data/             # Element, compound, category, theme, fact, and quiz data
    ├── hooks/            # Custom hooks (useDebounce, useDocumentTitle, useFocusShortcut, useLocalStorage)
    ├── icons/            # App SVG icons
    ├── routes/           # Protected route handling
    ├── services/         # PubChem REST API client (Axios + retry)
    ├── store/            # Redux store, compoundsSlice, usersSlice
    └── utils/            # Formula parser, equation balancer, validators, password hashing, helpers
```

## 🧠 State Management

ElementX uses different state tools depending on what the feature needs:

- **React Context** for shared theme, element-comparison, authentication, and toast notification state.
- **Redux Toolkit** for the compounds collection (Create, Read, Update, Delete + async loading) and registered users.
- **React component state** for local interactions such as quiz progress, flashcard flips, search text, filters, sorting, pagination, and tool calculators.
- **localStorage** to retain theme, session, custom compounds, users, and quiz attempt history between visits.

The base compound list is loaded from `public/compounds.json` via `fetchCompounds` (`createAsyncThunk`), tracking `idle`, `loading`, `succeeded`, and `failed` states with retry support. Live lookups query the **PubChem PUG REST API** via Axios in `src/services/pubchemApi.js`.

## 🔐 Authentication Notes

The project includes client-side sign-up and sign-in flows and an admin-only route (`/admin`). Passwords are processed with salted PBKDF2/SHA-256 hashing in the browser (`src/utils/passwordHash.js`).

**Important demo limitation:** this project does not include a backend authentication server. Account and application data stored in `localStorage` are limited to the current browser and origin; they are not shared across devices or browsers. Client-side route protection is suitable for a project demonstration, not for securing a production application.

A demo admin account is configured in the project:

- **Email:** `admin@elementx.com`
- **Password:** `Admin@123`

For a public deployment, replace demo credentials and implement server-side authentication and authorization before using real accounts or sensitive data.

## ♿ Usability

The interface includes reusable form components, labelled controls, keyboard-focus styling, a skip link, dialog keyboard handling (`Escape`), `/` search focus shortcut, and reduced-motion styling.

## 📚 Learning Concepts Demonstrated

The codebase provides examples of:

- Reusable React components, custom hooks, and `React.memo` / `useMemo` / `useCallback` optimization
- Code splitting and lazy loading with `React.lazy` and `Suspense`
- React Router routes, nested routes, route parameters, and protected routes
- Context API and Redux Toolkit (`createSlice`, `createAsyncThunk`) state management
- Controlled forms, inline validation, and full CRUD workflows
- Common UI patterns: modals, tabs, custom dropdowns, toast notifications, debounced search, filtering, sorting, and pagination
- Asynchronous REST API integration with both `fetch` and `axios` (retry & error handling)
- Unit, UI component, and integration testing with **Jest** and **React Testing Library**
- Environment configuration, `ErrorBoundary` fault tolerance, and production deployment configs for Vercel and Netlify
