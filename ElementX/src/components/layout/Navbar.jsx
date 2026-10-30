import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useSelector } from "react-redux";
import { selectCartCount } from "../../store/cartSlice.js";
import { Atom, Sun, Moon, Menu, ShoppingCart } from "../../icons/index.jsx";

export default function Navbar() {
  const { T, theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = useSelector(selectCartCount);
  const { user, isAdmin, logout } = useAuth();
  const links = [
    ["/", "Home"], ["/compare", "Compare"], ["/flashcards", "Flashcards"],
    ["/quiz", "Quiz"], ["/compounds", "Compounds"], ["/tools", "Tools"],
    ...(isAdmin ? [["/admin", "Admin"]] : []),
  ];
  const authBtn = { background: T.panelAlt, border: `1px solid ${T.border}`, color: T.textHi };
  return (
    <header className="sticky top-0 z-30" style={{ background: `${T.bg}CC`, borderBottom: `1px solid ${T.borderSoft}`, backdropFilter: "blur(14px)" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-lg p-1.5" style={{ background: `${T.accent}22`, border: `1px solid ${T.accent}55` }}>
            <Atom size={18} style={{ color: T.accent }} />
          </div>
          <span style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-lg font-semibold tracking-tight">ElementX</span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-6 text-sm" style={{ color: T.textMid }}>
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
            <button onClick={logout} style={authBtn} className="hidden md:inline-flex h-9 px-3 rounded-lg items-center text-sm" title={user.email}>
              Sign out ({user.name?.split(" ")[0] || "you"})
            </button>
          ) : (
            <Link to="/login" style={authBtn} className="hidden md:inline-flex h-9 px-3 rounded-lg items-center text-sm">Sign in</Link>
          )}
          <Link
            to="/cart"
            aria-label={`Lab cart, ${cartCount} items`}
            style={{ background: T.panelAlt, border: `1px solid ${T.border}`, color: T.textHi, position: "relative" }}
            className="w-9 h-9 rounded-lg flex items-center justify-center"
          >
            <ShoppingCart size={16} />
            {cartCount > 0 && (
              <span style={{ position: "absolute", top: -6, right: -6, background: T.accent, color: T.bg, fontSize: 10, minWidth: 16, height: 16, borderRadius: 8, padding: "0 4px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>
                {cartCount}
              </span>
            )}
          </Link>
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
            <button onClick={() => { setMobileOpen(false); logout(); }} style={{ color: T.textMid }} className="text-left px-3 py-2.5 rounded-lg text-sm">Sign out ({user.name?.split(" ")[0] || "you"})</button>
          ) : (
            <NavLink to="/login" onClick={() => setMobileOpen(false)} style={{ color: T.textMid }} className="text-left px-3 py-2.5 rounded-lg text-sm">Sign in</NavLink>
          )}
        </div>
      )}
    </header>
  );
}
