import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { Outlet, useNavigate, useMatch } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useElements } from "../../context/ElementContext.jsx";
import { Search, Grid3x3, List } from "../../icons/index.jsx";
import { useDebounce } from "../../hooks/useDebounce.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { useFocusShortcut } from "../../hooks/useFocusShortcut.js";
import { ELEMENTS, findBySymbol } from "../../data/elements.js";
import { CATS } from "../../data/categories.js";
import GlassCard from "../common/GlassCard.jsx";
import CategoryLegend from "../common/CategoryLegend.jsx";
import ElementTile from "../common/ElementTile.jsx";
import Dropdown from "../common/Dropdown.jsx";
import Pagination from "../common/Pagination.jsx";

const LIST_PAGE_SIZE = 18;
const ELEMENT_SORT_OPTIONS = [
  { value: "number-asc", label: "Atomic Number" },
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "mass-desc", label: "Atomic Mass" },
];

export default function HomePage() {
  const { T } = useTheme();
  const { compare } = useElements();
  useDocumentTitle("");
  const navigate = useNavigate();

  // Local state — only the home page cares about these.
  const [view, setView] = useState("table");
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState(null);
  const [sortBy, setSortBy] = useState("number-asc");
  const [listPage, setListPage] = useState(1);
  const searchRef = useRef(null);
  useFocusShortcut(searchRef, "/"); // press "/" to jump to the search box

  // The selected element comes from the URL (/element/:symbol), so it can be shared / bookmarked.
  const match = useMatch("/element/:symbol");
  const selectedNumber = match ? findBySymbol(match.params.symbol)?.number : null;

  // Search is debounced, then the matching set is computed once per (query) with useMemo.
  const q = useDebounce(query, 200).trim().toLowerCase();
  const matchSet = useMemo(() => {
    if (!q) return null;
    return new Set(
      ELEMENTS.filter(
        (e) => e.name.toLowerCase().includes(q) || e.symbol.toLowerCase().startsWith(q) || String(e.number) === q
      ).map((e) => e.number)
    );
  }, [q]);

  const compareNumbers = useMemo(() => new Set(compare.map((c) => c.number)), [compare]);
  const visible = useMemo(() => {
    const filtered = ELEMENTS.filter((e) => (!matchSet || matchSet.has(e.number)) && (!activeCat || e.category === activeCat));
    if (sortBy === "name-asc") return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "mass-desc") return [...filtered].sort((a, b) => b.mass - a.mass);
    return filtered;
  }, [matchSet, activeCat, sortBy]);

  useEffect(() => {
    setListPage(1);
  }, [q, activeCat, sortBy]);

  const listTotalPages = Math.max(1, Math.ceil(visible.length / LIST_PAGE_SIZE));
  const safeListPage = Math.min(listPage, listTotalPages);
  const pagedVisible = useMemo(
    () => visible.slice((safeListPage - 1) * LIST_PAGE_SIZE, safeListPage * LIST_PAGE_SIZE),
    [visible, safeListPage]
  );

  // Stable function reference so memoised <ElementTile>s don't all re-render.
  const openElement = useCallback((el) => navigate(`/element/${el.symbol}`), [navigate]);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none flex items-start justify-center z-0">
          <div style={{ width: 640, height: 640, marginTop: -80 }} className="relative">
            <svg viewBox="0 0 640 640" width="100%" height="100%">
              <defs>
                <radialGradient id="nucGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={T.accent} stopOpacity="0.45" />
                  <stop offset="100%" stopColor={T.accent} stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="320" cy="320" r="110" fill="url(#nucGlow)" style={{ animation: "pulseGlow 4.5s ease-in-out infinite" }} />
              <g>
                <ellipse cx="320" cy="320" rx="270" ry="100" stroke={T.accent2} strokeOpacity="0.3" strokeWidth="1" fill="none" />
                <circle cx="590" cy="320" r="4" fill={T.accent2} />
              </g>
              <g>
                <ellipse cx="320" cy="320" rx="270" ry="100" stroke={T.accent} strokeOpacity="0.28" strokeWidth="1" fill="none" transform="rotate(60 320 320)" />
                <circle cx="513" cy="551" r="3.4" fill={T.accent} />
              </g>
              <g>
                <ellipse cx="320" cy="320" rx="270" ry="100" stroke={T.accent3} strokeOpacity="0.22" strokeWidth="1" fill="none" transform="rotate(120 320 320)" />
                <circle cx="127" cy="551" r="3" fill={T.accent3} />
              </g>
              <circle cx="320" cy="320" r="13" fill={T.textHi} />
            </svg>
          </div>
        </div>

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-8 z-10">
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", lineHeight: 1.06 }} className="text-4xl sm:text-6xl font-semibold max-w-2xl">
            <span style={{ color: T.textHi }}>Chemistry, laid out</span>
            <span className="block" style={{ backgroundImage: `linear-gradient(90deg, ${T.accent}, ${T.accent2}, ${T.accent3})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>like a spectroscope.</span>
          </h1>
          <p style={{ color: T.textMid, fontSize: 15 }} className="mt-5 max-w-xl leading-relaxed">
            Explore every element's properties, compare across categories, drill your recall with quizzes, and browse common compounds — all in one place.
          </p>

          <div className="mt-9 flex items-center gap-8 sm:gap-12">
            {[["118", "Elements"], ["10", "Categories"], ["7", "Periods"]].map(([n, l]) => (
              <div key={l}>
                <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-2xl font-semibold leading-none">{n}</p>
                <p style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 10 }} className="tracking-wide uppercase mt-1.5">{l}</p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <GlassCard T={T} className="flex items-center gap-2 flex-1 rounded-xl px-4 py-3">
              <Search size={16} style={{ color: T.textLow }} />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search elements"
                placeholder="Search by name, symbol, or atomic number…"
                style={{ color: T.textHi }}
                className="bg-transparent outline-none text-sm flex-1"
              />
            </GlassCard>

            <div className="flex items-center gap-2">
              {view === "list" && (
                <Dropdown T={T} label="Sort" value={sortBy} options={ELEMENT_SORT_OPTIONS} onChange={setSortBy} align="right" />
              )}
              <div className="flex rounded-xl overflow-hidden" style={{ border: `1px solid ${T.border}` }}>
                <button onClick={() => setView("table")} aria-pressed={view === "table"} style={{ background: view === "table" ? T.panelAlt : "transparent", color: view === "table" ? T.textHi : T.textLow }} className="px-4 py-3 flex items-center gap-1.5 text-xs"><Grid3x3 size={14}/> Table</button>
                <button onClick={() => setView("list")} aria-pressed={view === "list"} style={{ background: view === "list" ? T.panelAlt : "transparent", color: view === "list" ? T.textHi : T.textLow }} className="px-4 py-3 flex items-center gap-1.5 text-xs"><List size={14}/> List</button>
              </div>
            </div>
          </div>

          <div className="mt-5"><CategoryLegend T={T} active={activeCat} onToggle={setActiveCat} /></div>
          {visible.length === 0 && (
            <p role="status" style={{ color: T.textMid }} className="text-sm mt-4">No elements match your search.</p>
          )}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 relative z-10">
        {view === "table" ? (
          <div className="overflow-x-auto pb-4">
            <div
              className="grid gap-1 sm:gap-1.5"
              style={{
                gridTemplateColumns: "22px repeat(18, minmax(38px, 1fr))",
                gridTemplateRows: "18px repeat(7, minmax(38px,1fr)) 14px repeat(2, minmax(38px,1fr))",
                minWidth: 800,
              }}
            >
              {Array.from({ length: 18 }, (_, i) => (
                <span
                  key={`grp-${i}`}
                  style={{ gridRow: 1, gridColumn: i + 2, color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 9 }}
                  className="flex items-end justify-center pb-0.5"
                >
                  {i + 1}
                </span>
              ))}
              {[1, 2, 3, 4, 5, 6, 7].map((p) => (
                <span
                  key={`per-${p}`}
                  style={{ gridRow: p + 1, gridColumn: 1, color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 9 }}
                  className="flex items-center justify-center"
                >
                  {p}
                </span>
              ))}
              {ELEMENTS.map((el) => (
                <ElementTile
                  key={el.number}
                  T={T}
                  el={el}
                  onSelect={openElement}
                  dimmed={(!!matchSet && !matchSet.has(el.number)) || (!!activeCat && el.category !== activeCat)}
                  matched={!!matchSet && matchSet.has(el.number)}
                  inCompare={compareNumbers.has(el.number)}
                  isSelected={selectedNumber === el.number}
                  rowOffset={1}
                  colOffset={1}
                />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {pagedVisible.map((el) => {
                const c = CATS[el.category]?.c;
                return (
                  <button key={el.number} onClick={() => openElement(el)} className="text-left">
                    <GlassCard T={T} className="flex items-center gap-3 rounded-xl px-4 py-3 hover:-translate-y-0.5 transition-transform w-full">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${c}22`, border: `1px solid ${c}55` }}>
                        <span style={{ color: c, fontFamily: "'Space Grotesk',sans-serif" }} className="text-sm font-bold">{el.symbol}</span>
                      </div>
                      <div className="min-w-0">
                        <p style={{ color: T.textHi }} className="text-sm truncate">{el.name}</p>
                        <p style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 11 }}>#{el.number} · {el.mass}u</p>
                      </div>
                    </GlassCard>
                  </button>
                );
              })}
            </div>
            <Pagination
              T={T}
              page={safeListPage}
              totalPages={listTotalPages}
              totalItems={visible.length}
              pageSize={LIST_PAGE_SIZE}
              onPageChange={setListPage}
            />
          </>
        )}
      </section>
      <Outlet />
    </>
  );
}
