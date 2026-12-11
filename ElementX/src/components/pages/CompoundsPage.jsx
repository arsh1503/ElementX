import { useState, useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Search, Plus, Trash2, AlertTriangle, FlaskConical } from "../../icons/index.jsx";
import { COMPOUND_CATS } from "../../data/compounds.js";
import { fetchCompounds, addCompound, removeCompound } from "../../store/compoundsSlice.js";
import { lookupPubChemCompound } from "../../services/pubchemApi.js";
import { ENV } from "../../config/env.js";
import { useDebounce } from "../../hooks/useDebounce.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { useFocusShortcut } from "../../hooks/useFocusShortcut.js";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import GlassCard from "../common/GlassCard.jsx";
import Dropdown from "../common/Dropdown.jsx";
import Pagination from "../common/Pagination.jsx";
import AddCompoundForm from "../forms/AddCompoundForm.jsx";

const SORT_OPTIONS = [
  { value: "default", label: "Default order" },
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "mass-asc", label: "Molar Mass (Low–High)" },
  { value: "mass-desc", label: "Molar Mass (High–Low)" },
];

export default function CompoundsPage() {
  const { T } = useTheme();
  const { showToast } = useToast();
  useDocumentTitle("Compounds");
  const dispatch = useDispatch();
  const [params] = useSearchParams();

  // Global state (Redux): compounds list + its loading/error status.
  const { items: compounds, status, error } = useSelector((s) => s.compounds);

  // Local state: search, category filter, sort, pagination, add/edit form, and PubChem lookup.
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingCompound, setEditingCompound] = useState(null);

  const [apiQuery, setApiQuery] = useState("");
  const [apiStatus, setApiStatus] = useState("idle"); // idle | loading | succeeded | failed
  const [apiResult, setApiResult] = useState(null);
  const [apiError, setApiError] = useState("");

  const searchRef = useRef(null);
  useFocusShortcut(searchRef, "/"); // press "/" to focus the search box

  // Load once. Visit /compounds?error=1 to demonstrate the error + Retry flow.
  useEffect(() => {
    dispatch(fetchCompounds({ fail: params.get("error") === "1" }));
  }, [dispatch, params]);

  // Debounced search + category filter + sort + memoized result.
  const q = useDebounce(query, 200).trim().toLowerCase();
  const filteredAndSorted = useMemo(() => {
    const filtered = compounds.filter((c) => {
      const matchesCat = activeCat === "All" || c.category === activeCat;
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.formula.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === "name-asc") return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "mass-asc") return [...filtered].sort((a, b) => (a.molarMass || 0) - (b.molarMass || 0));
    if (sortBy === "mass-desc") return [...filtered].sort((a, b) => (b.molarMass || 0) - (a.molarMass || 0));
    return filtered;
  }, [compounds, q, activeCat, sortBy]);

  // Reset to page 1 when filters/search/sort change.
  useEffect(() => {
    setPage(1);
  }, [q, activeCat, sortBy]);

  const pageSize = ENV.PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visible = useMemo(
    () => filteredAndSorted.slice((safePage - 1) * pageSize, safePage * pageSize),
    [filteredAndSorted, safePage, pageSize]
  );

  const handlePubChemSearch = async (e) => {
    e?.preventDefault?.();
    if (!apiQuery.trim()) return;
    setApiStatus("loading");
    setApiError("");
    setApiResult(null);
    try {
      const result = await lookupPubChemCompound(apiQuery);
      setApiResult(result);
      setApiStatus("succeeded");
    } catch (err) {
      setApiError(err.message || "Failed to look up compound on PubChem.");
      setApiStatus("failed");
    }
  };

  const importPubChemResult = () => {
    if (!apiResult) return;
    const duplicate = compounds.some((c) => c.name.toLowerCase() === apiResult.name.toLowerCase());
    if (duplicate) {
      showToast(`"${apiResult.name}" is already in your compounds list`, "info");
      return;
    }
    dispatch(
      addCompound({
        name: apiResult.name,
        formula: apiResult.formula,
        category: apiResult.category,
        uses: apiResult.uses,
        molarMass: apiResult.molarMass,
      })
    );
    showToast(`Imported "${apiResult.name}" from PubChem`, "success");
    setApiResult(null);
    setApiStatus("idle");
    setApiQuery("");
  };

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14">
      <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">
        beyond single elements
      </p>
      <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">
        Compounds
      </h1>
      <p style={{ color: T.textMid }} className="text-sm mb-8">
        Search the compound database, filter &amp; sort by molar mass, add custom compounds, or import live from PubChem.
      </p>

      {/* Third-party PubChem REST API Lookup (Axios + Retry) */}
      <GlassCard T={T} className="rounded-2xl p-5 mb-6">
        <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
          <div className="flex items-center gap-2">
            <FlaskConical size={16} style={{ color: T.accent3 }} />
            <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-sm font-semibold">
              Live PubChem API Lookup
            </p>
          </div>
          <span style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 11 }}>
            REST API · Axios + Retry
          </span>
        </div>

        <form onSubmit={handlePubChemSearch} className="flex flex-col sm:flex-row gap-2.5">
          <input
            value={apiQuery}
            onChange={(e) => setApiQuery(e.target.value)}
            placeholder="Try Aspirin, Caffeine, Glucose, Methane…"
            aria-label="Search PubChem compound"
            style={{ background: T.panelAlt, color: T.textHi, border: `1px solid ${T.border}` }}
            className="flex-1 rounded-xl px-3.5 py-2.5 text-sm outline-none"
          />
          <button
            type="submit"
            disabled={apiStatus === "loading" || !apiQuery.trim()}
            style={{
              background: T.accent3,
              color: "#0A0A1A",
              opacity: apiStatus === "loading" || !apiQuery.trim() ? 0.55 : 1,
              cursor: "pointer",
            }}
            className="rounded-xl px-4 py-2.5 text-xs font-semibold shrink-0"
          >
            {apiStatus === "loading" ? "Searching PubChem…" : "Fetch from PubChem"}
          </button>
        </form>

        {apiStatus === "failed" && (
          <div className="mt-3 flex items-center justify-between gap-2 flex-wrap rounded-xl px-3.5 py-2.5" style={{ background: "#FF6B6B18", border: "1px solid #FF6B6B55" }}>
            <p style={{ color: "#FF6B6B", fontSize: 12 }}>{apiError}</p>
            <button type="button" onClick={handlePubChemSearch} style={{ color: T.textHi, border: `1px solid ${T.border}` }} className="rounded-lg px-3 py-1 text-xs">
              Retry
            </button>
          </div>
        )}

        {apiStatus === "succeeded" && apiResult && (
          <div className="mt-3 flex items-center justify-between gap-3 flex-wrap rounded-xl px-4 py-3" style={{ background: T.panelAlt, border: `1px solid ${T.border}` }}>
            <div>
              <p style={{ color: T.textHi }} className="text-sm font-semibold">
                {apiResult.name}{" "}
                <span style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs">
                  ({apiResult.formula})
                </span>
              </p>
              <p style={{ color: T.textMid }} className="text-xs mt-0.5">
                {apiResult.molarMass} g/mol · CID {apiResult.cid} · {apiResult.category}
              </p>
            </div>
            <button
              type="button"
              onClick={importPubChemResult}
              style={{ background: T.accent, color: T.bg, cursor: "pointer" }}
              className="rounded-lg px-3.5 py-2 text-xs font-medium flex items-center gap-1.5"
            >
              <Plus size={13} /> Save to database
            </button>
          </div>
        )}
      </GlassCard>

      {/* Local search + Sort dropdown + Add button */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <GlassCard T={T} className="flex items-center gap-2 flex-1 rounded-xl px-4 py-3">
          <Search size={16} style={{ color: T.textLow }} />
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, formula or category…"
            aria-label="Search compounds"
            style={{ color: T.textHi, outline: "none", width: "100%", fontSize: 14 }}
          />
        </GlassCard>

        <Dropdown
          T={T}
          label="Sort"
          value={sortBy}
          options={SORT_OPTIONS}
          onChange={setSortBy}
          align="right"
        />

        <button
          type="button"
          onClick={() => {
            setEditingCompound(null);
            setShowForm((v) => !v);
          }}
          disabled={status !== "succeeded"}
          style={{ background: T.accent, color: T.bg, opacity: status !== "succeeded" ? 0.5 : 1, cursor: "pointer" }}
          className="rounded-xl px-5 py-3 text-sm font-medium flex items-center justify-center gap-2 shrink-0"
        >
          <Plus size={16} /> {showForm && !editingCompound ? "Close form" : "Add compound"}
        </button>
      </div>

      {/* Category filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 mb-6">
        {["All", ...Object.keys(COMPOUND_CATS)].map((cat) => {
          const active = activeCat === cat;
          const color = cat === "All" ? T.accent : COMPOUND_CATS[cat];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              aria-pressed={active}
              style={{
                border: `1px solid ${active ? color : T.border}`,
                background: active ? `${color}22` : "transparent",
                color: active ? color : T.textMid,
                cursor: "pointer",
              }}
              className="shrink-0 px-3 py-1.5 rounded-full text-xs whitespace-nowrap"
            >
              {cat}
            </button>
          );
        })}
      </div>

      {(showForm || editingCompound) && (
        <AddCompoundForm
          T={T}
          initialCompound={editingCompound}
          onDone={() => {
            setShowForm(false);
            setEditingCompound(null);
          }}
        />
      )}

      {/* Async states: loading -> error -> success */}
      {(status === "idle" || status === "loading") && (
        <GlassCard T={T} className="rounded-2xl p-10 flex items-center justify-center gap-3">
          <span
            aria-hidden
            style={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${T.border}`, borderTopColor: T.accent, animation: "spin 0.8s linear infinite", display: "inline-block" }}
          />
          <p style={{ color: T.textMid }} className="text-sm">Loading compounds…</p>
        </GlassCard>
      )}

      {status === "failed" && (
        <GlassCard T={T} className="rounded-2xl p-8 text-center">
          <AlertTriangle size={28} style={{ color: "#FF6B6B", margin: "0 auto" }} />
          <p style={{ color: T.textHi }} className="font-semibold mt-3">Couldn't load compounds</p>
          <p style={{ color: T.textMid }} className="text-sm mt-1 mb-4">{error}</p>
          <button onClick={() => dispatch(fetchCompounds())} style={{ background: T.accent, color: T.bg }} className="rounded-xl px-5 py-2.5 text-sm font-medium">
            Retry
          </button>
        </GlassCard>
      )}

      {status === "succeeded" && (
        <>
          <p style={{ color: T.textLow, fontSize: 12 }} className="mb-3">
            Showing {filteredAndSorted.length} of {compounds.length} compounds
          </p>
          {visible.length === 0 ? (
            <GlassCard T={T} className="rounded-2xl p-8 text-center">
              <p style={{ color: T.textMid }} className="text-sm">No compounds match your filters.</p>
            </GlassCard>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {visible.map((compound) => {
                  const categoryColor = COMPOUND_CATS[compound.category] || T.textMid;

                  return (
                    <GlassCard key={compound.id} T={T} className="rounded-2xl p-5 flex flex-col">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="font-semibold">
                            {compound.name}
                          </p>
                          <p style={{ color: categoryColor, fontFamily: "'JetBrains Mono',monospace" }} className="text-lg mt-0.5">
                            {compound.formula}
                          </p>
                        </div>
                        <span
                          style={{ color: categoryColor, border: `1px solid ${categoryColor}55`, background: `${categoryColor}18`, fontSize: 10 }}
                          className="uppercase px-2 py-0.5 rounded-full tracking-wide shrink-0"
                        >
                          {compound.category}
                        </span>
                      </div>

                      <p style={{ color: T.textMid }} className="text-xs leading-relaxed mb-3">{compound.uses}</p>

                      <div className="flex items-center justify-between gap-2" style={{ marginTop: "auto", paddingTop: 12, borderTop: `1px solid ${T.borderSoft}` }}>
                        <p style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>
                          {compound.molarMass > 0 ? `${compound.molarMass} g/mol` : "—"}
                        </p>
                        {compound.custom && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingCompound(compound);
                                setShowForm(false);
                              }}
                              aria-label={`Edit ${compound.name}`}
                              style={{ color: T.textMid, border: `1px solid ${T.border}`, padding: "0 10px", height: 30, cursor: "pointer" }}
                              className="rounded-lg text-xs font-medium"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                dispatch(removeCompound(compound.id));
                                showToast(`Removed "${compound.name}"`, "info");
                              }}
                              aria-label={`Delete ${compound.name}`}
                              style={{ color: "#FF6B6B", border: `1px solid ${T.border}`, width: 30, height: 30, cursor: "pointer" }}
                              className="rounded-lg flex items-center justify-center"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        )}
                      </div>
                    </GlassCard>
                  );
                })}
              </div>

              <Pagination
                T={T}
                page={safePage}
                totalPages={totalPages}
                totalItems={filteredAndSorted.length}
                pageSize={pageSize}
                onPageChange={setPage}
              />
            </>
          )}
        </>
      )}
    </section>
  );
}
