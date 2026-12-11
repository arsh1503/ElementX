import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import { useTheme } from "./context/ThemeContext.jsx";

// Code splitting: lazy-load route pages on demand via React.lazy + Suspense.
const HomePage = lazy(() => import("./components/pages/HomePage.jsx"));
const ComparePage = lazy(() => import("./components/pages/ComparePage.jsx"));
const FlashcardsPage = lazy(() => import("./components/pages/FlashcardsPage.jsx"));
const QuizPage = lazy(() => import("./components/pages/QuizPage.jsx"));
const CompoundsPage = lazy(() => import("./components/pages/CompoundsPage.jsx"));
const ToolsPage = lazy(() => import("./components/pages/ToolsPage.jsx"));
const ElementModal = lazy(() => import("./components/pages/ElementModal.jsx"));
const LoginPage = lazy(() => import("./components/pages/LoginPage.jsx"));
const SignupPage = lazy(() => import("./components/pages/SignupPage.jsx"));
const AdminPage = lazy(() => import("./components/pages/AdminPage.jsx"));
const NotFoundPage = lazy(() => import("./components/pages/NotFoundPage.jsx"));

function PageLoader() {
  const { T } = useTheme();
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 flex items-center justify-center gap-3">
      <span
        aria-hidden
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          border: `2px solid ${T.border}`,
          borderTopColor: T.accent,
          animation: "spin 0.8s linear infinite",
          display: "inline-block",
        }}
      />
      <p style={{ color: T.textMid }} className="text-sm">Loading view…</p>
    </div>
  );
}

// Route table: one URL per navigation tab, all wrapped by <Layout /> (a nested route).
// "/element/:symbol" is a nested + dynamic route shown on top of the home page.
export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />}>
            <Route path="element/:symbol" element={<ElementModal />} />
          </Route>
          <Route path="compare" element={<ComparePage />} />
          <Route path="flashcards" element={<FlashcardsPage />} />
          <Route path="quiz" element={<QuizPage />} />
          <Route path="compounds" element={<CompoundsPage />} />
          <Route path="tools" element={<ToolsPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignupPage />} />

          {/* Admin-only: signed in AND role === "admin" */}
          <Route element={<ProtectedRoute role="admin" />}>
            <Route path="admin" element={<AdminPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
