import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectUsers, removeUser } from "../../store/usersSlice.js";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useDebounce } from "../../hooks/useDebounce.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import GlassCard from "../common/GlassCard.jsx";

const fmtDate = (iso) => new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

// Protected (admin only): lists every validated registration.
// Passwords are never shown — only name, email, role and sign-up time.
export default function AdminPage() {
  const { T } = useTheme();
  useDocumentTitle("Admin");
  const dispatch = useDispatch();
  const { user } = useAuth();
  const users = useSelector(selectUsers);

  const [query, setQuery] = useState("");
  const debounced = useDebounce(query, 250);

  const visible = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    // newest sign-ups first
    const sorted = [...users].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return q ? sorted.filter((u) => u.name.toLowerCase().includes(q) || u.email.includes(q)) : sorted;
  }, [users, debounced]);

  const memberCount = users.filter((u) => u.role === "user").length;
  const th = { color: T.textLow, fontSize: 11, textAlign: "left", padding: "10px 12px", letterSpacing: "0.08em", textTransform: "uppercase" };
  const td = { color: T.textMid, fontSize: 14, padding: "12px", borderTop: `1px solid ${T.borderSoft}` };

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
      <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">admin only</p>
      <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">Registered users</h1>
      <p style={{ color: T.textMid }} className="text-sm mb-6">
        {memberCount} member{memberCount === 1 ? "" : "s"} signed up. Only registrations that passed validation appear here.
      </p>

      <label htmlFor="admin-search" className="sr-only">Search users</label>
      <input
        id="admin-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name or email"
        style={{ background: T.panelAlt, color: T.textHi, border: `1px solid ${T.border}`, borderRadius: 10, padding: "10px 12px", fontSize: 14, width: "100%", maxWidth: 360, marginBottom: 16 }}
      />

      <GlassCard T={T} className="rounded-2xl" style={{ overflowX: "auto" }}>
        {visible.length === 0 ? (
          <p style={{ color: T.textMid }} className="text-sm p-6">No users match your search.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 560 }}>
            <thead>
              <tr>
                <th style={th}>Name</th><th style={th}>Email</th><th style={th}>Role</th><th style={th}>Signed up</th><th style={th}><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((u) => (
                <tr key={u.id}>
                  <td style={{ ...td, color: T.textHi }}>{u.name}{u.id === user.id && " (you)"}</td>
                  <td style={{ ...td, fontFamily: "'JetBrains Mono',monospace", fontSize: 13 }}>{u.email}</td>
                  <td style={td}>
                    <span style={{ color: u.role === "admin" ? T.accent : T.textMid, border: `1px solid ${u.role === "admin" ? T.accent : T.border}`, borderRadius: 999, padding: "2px 10px", fontSize: 12 }}>{u.role}</span>
                  </td>
                  <td style={td}>{u.id === "admin-seed" ? "—" : fmtDate(u.createdAt)}</td>
                  <td style={{ ...td, textAlign: "right" }}>
                    {u.role !== "admin" && (
                      <button
                        onClick={() => window.confirm(`Delete ${u.email}?`) && dispatch(removeUser(u.id))}
                        aria-label={`Delete ${u.name}`}
                        style={{ color: "#FF6B6B", border: "1px solid #FF6B6B66", borderRadius: 8, padding: "4px 10px", fontSize: 12 }}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </GlassCard>
    </section>
  );
}
