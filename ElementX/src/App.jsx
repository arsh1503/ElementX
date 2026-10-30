import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout.jsx";
import HomePage from "./components/pages/HomePage.jsx";
import ComparePage from "./components/pages/ComparePage.jsx";
import FlashcardsPage from "./components/pages/FlashcardsPage.jsx";
import QuizPage from "./components/pages/QuizPage.jsx";
import CompoundsPage from "./components/pages/CompoundsPage.jsx";
import CartPage from "./components/pages/CartPage.jsx";
import ToolsPage from "./components/pages/ToolsPage.jsx";
import ElementModal from "./components/pages/ElementModal.jsx";
import LoginPage from "./components/pages/LoginPage.jsx";
import SignupPage from "./components/pages/SignupPage.jsx";
import AdminPage from "./components/pages/AdminPage.jsx";
import CheckoutPage from "./components/pages/CheckoutPage.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import NotFoundPage from "./components/pages/NotFoundPage.jsx";

// Route table: one URL per navigation tab, all wrapped by <Layout /> (a nested route).
// "/element/:symbol" is a nested + dynamic route shown on top of the home page.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />}>
          <Route path="element/:symbol" element={<ElementModal />} />
        </Route>
        <Route path="compare" element={<ComparePage />} />
        <Route path="flashcards" element={<FlashcardsPage />} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="compounds" element={<CompoundsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="tools" element={<ToolsPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />

        {/* Protected routes: need a signed-in user, otherwise redirect to /login */}
        <Route element={<ProtectedRoute />}>
          <Route path="checkout" element={<CheckoutPage />} />
        </Route>

        {/* Admin-only: signed in AND role === "admin" */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="admin" element={<AdminPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
