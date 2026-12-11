import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { Atom, Sun, Moon, Menu } from "../../icons/index.jsx";

export default function Navbar() {
  const { T, theme, setTheme } = useTheme();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const links = [
    ["/", "Home"],
    ["/compare", "Compare"],
    ["/flashcards", "Flashcards"],
    ["/quiz", "Quiz"],
    ["/compounds", "Compounds"],
    ["/tools", "Tools"],
    ...(isAdmin ? [["/admin", "Admin"]] : []),
  ];
  const authBtn = { background: T.panelAlt, border: `1px solid ${T.border}`, color: T.textHi, cursor: "pointer" };

  const handleLogout = () => {
    logout();
    showToast("Signed out", "info");
  };

  return (
    <header className="sticky top-0 z-30" style={{ background: `${T.bg}CC`, borderBottom: `1px solid ${T.borderSoft}`, backdropFilter: "blur(14px)" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-lg p-1.5" style={{ background: `${T.accent}22`, border: `1px solid ${T.accent}55` }}>
            <Atom size={18} style={{ color: T.accent }} />
          </div>
          <span style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-lg font-semibold tracking-tight">ElementX</span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-5 text-sm" style={{ color: T.textMid }}>
          {links.map(([key, label]) => (
            <NavLink
              key={key}
              to={key}
              end={key === "/"}
              style={({ isActive }) => ({ color: isActive ? T.textHi : T.textMid, borderBottom: isActive ? `2px solid ${T.accent}` : "2px solid transparent" })}
              className="pb-1 transition-colors hover:opacity-80"
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              style={authBtn}
              title={`Signed in as ${user.email}`}
              className="hidden md:inline-flex h-9 px-3 rounded-lg items-center text-sm hover:opacity-80 transition-opacity"
            >
              Sign out
            </button>
          ) : (
            <Link to="/login" style={authBtn} className="hidden md:inline-flex h-9 px-3 rounded-lg items-center text-sm">Sign in</Link>
          )}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            style={{ background: T.panelAlt, border: `1px solid ${T.border}`, color: T.textHi }}
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            style={{ background: T.panelAlt, border: `1px solid ${T.border}`, color: T.textHi }}
            className="w-9 h-9 rounded-lg flex items-center justify-center md:hidden"
          >
            <Menu size={16} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden px-5 pb-4 flex flex-col gap-1" style={{ borderTop: `1px solid ${T.borderSoft}` }}>
          {links.map(([key, label]) => (
            <NavLink
              key={key}
              to={key}
              end={key === "/"}
              onClick={() => setMobileOpen(false)}
              style={({ isActive }) => ({ color: isActive ? T.accent : T.textMid, background: isActive ? T.panelAlt : "transparent" })}
              className="text-left px-3 py-2.5 rounded-lg text-sm"
            >
              {label}
            </NavLink>
          ))}
          {user ? (
            <button onClick={() => { setMobileOpen(false); handleLogout(); }} style={{ color: T.textMid }} className="text-left px-3 py-2.5 rounded-lg text-sm">Sign out</button>
          ) : (
            <NavLink to="/login" onClick={() => setMobileOpen(false)} style={{ color: T.textMid }} className="text-left px-3 py-2.5 rounded-lg text-sm">Sign in</NavLink>
          )}
        </div>
      )}
    </header>
  );
}
