# ElementX — Interactive Periodic Table

**ElementX** is an interactive chemistry learning web application built with **React and Vite**. It brings periodic-table exploration, element comparison, study activities, compound browsing, and chemistry tools together in one place.

## ✨ Features

- **Interactive periodic table** — browse elements, search by name or symbol, and explore categories.
- **Element details** — open a dedicated element view using its symbol.
- **Element comparison** — compare up to three elements side by side.
- **Flashcards** — revise element facts through interactive cards.
- **Timed quiz** — practise chemistry knowledge with a quiz.
- **Compound database** — browse compounds and add custom compounds through a validated form.
- **Lab Cart** — manage selected compounds and view quantities, GST, and the total.
- **Molar mass calculator** — calculate molar mass from a chemical formula.
- **Theme and interface features** — includes theme state, responsive layouts, keyboard shortcuts, and reusable UI components.
- **Accounts and access-controlled pages** — sign-up and sign-in flows, a protected checkout page, and an admin page.

## 🧰 Tech Stack

- **React 18** — component-based user interface
- **Vite** — development server and production build
- **React Router** — page routing
- **Redux Toolkit** — shared compound and cart state
- **React Redux** — connects Redux state to React components
- **Context API** — shared UI, theme, comparison, and authentication state
- **JavaScript (ES modules), HTML, and CSS**
- **localStorage** — persists selected app data in the browser

## 🚀 Getting Started

### Prerequisites

Install a current version of **Node.js** (which includes npm).

### Installation

1. Clone or download this repository.
2. Open a terminal in the project folder — the folder containing `package.json`.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite in your terminal (commonly `http://localhost:5173`).

### Production build

To create a production build:

```bash
npm run build
```

To preview the generated build locally:

```bash
npm run preview
```

The production output is written to `dist/`.

## 🗺️ Pages and Routes

| Route | Description |
|---|---|
| `/` | Periodic table, search, category filters, and table/list views |
| `/element/:symbol` | Element details, opened using an element symbol (for example, `/element/Fe`) |
| `/compare` | Compare up to three elements |
| `/flashcards` | Flashcard-based revision |
| `/quiz` | Timed chemistry quiz |
| `/compounds` | Browse and manage compounds |
| `/cart` | Lab Cart with quantities and totals |
| `/tools` | Chemistry tools, including the molar mass calculator |
| `/login` | Sign in |
| `/signup` | Create an account |
| `/checkout` | Protected checkout page; requires sign-in |
| `/admin` | Admin-only user management page |
| Any unknown route | Not-found page |

## 🗂️ Project Structure

```text
elementx-project/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── public/
│   └── compounds.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── common/       # Element tiles, detail panels, cards, diagrams, UI helpers
    │   ├── layout/       # Navbar, page layout, footer
    │   ├── forms/        # Reusable inputs and compound form
    │   ├── pages/        # Main application pages
    │   └── tools/        # Molar mass calculator
    ├── context/          # Shared theme, element, and authentication state
    ├── data/             # Element, compound, category, theme, fact, and quiz data
    ├── hooks/            # Reusable React hooks
    ├── routes/           # Protected route handling
    ├── store/            # Redux store and state slices
    ├── utils/            # Formula parsing, validation, password hashing, helpers
    └── icons/            # App icons
```

## 🧠 State Management

ElementX uses different state tools depending on what the feature needs:

- **React Context** for shared theme, element-comparison, and authentication state.
- **Redux Toolkit** for the compounds collection and Lab Cart.
- **React component state** for local interactions such as quiz progress, flashcard flips, search text, and form controls.
- **localStorage** to retain selected data between visits in the same browser.

The compound list is loaded from `public/compounds.json`. Its Redux async flow tracks loading, success, and error states so the interface can respond to each state.

## 🔐 Authentication Notes

The project includes client-side sign-up and sign-in flows, a protected checkout route, and an admin-only route. Passwords are processed with salted PBKDF2/SHA-256 hashing in the browser.

**Important demo limitation:** this project does not include a backend authentication server. Account and application data stored in `localStorage` are limited to the current browser and origin; they are not shared across devices or browsers. Client-side route protection is suitable for a project demonstration, not for securing a production application.

A demo admin account is configured in the project:

- **Email:** `admin@elementx.com`
- **Password:** `Admin@123`

For a public deployment, replace demo credentials and implement server-side authentication and authorization before using real accounts or sensitive data.

## ♿ Usability

The interface includes reusable form components, labelled controls, keyboard-focus styling, a skip link, dialog keyboard handling, and reduced-motion styling.

## 📚 Learning Concepts Demonstrated

The codebase provides examples of:

- Reusable React components and hooks
- React Router routes, nested routes, and route parameters
- Context API and Redux Toolkit state management
- Form validation and controlled inputs
- JavaScript modules and modern ES syntax
- Asynchronous data loading with `fetch`, promises, and `async` logic
- JSON data handling
- Browser storage with `localStorage`
- Responsive CSS layouts and accessibility-minded interaction patterns
