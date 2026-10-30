import { Outlet } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext.jsx";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

// Shared page chrome. Each route renders inside <Outlet />.
export default function Layout() {
  const { T } = useTheme();

  return (
    <div style={{ background: T.bg, minHeight: "100%", fontFamily: "'Inter',sans-serif", color: T.textHi }} className="w-full relative">
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: `radial-gradient(ellipse at 20% -10%, ${T.accent2}22, transparent 55%), radial-gradient(ellipse at 90% 10%, ${T.accent}1a, transparent 50%)` }}
      />
      <div className="relative z-10">
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
      </div>

    </div>
  );
}
