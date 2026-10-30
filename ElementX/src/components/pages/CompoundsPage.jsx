import { useState, useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Search, Plus, ShoppingCart, Trash2, AlertTriangle, Check } from "../../icons/index.jsx";
import { COMPOUND_CATS } from "../../data/compounds.js";
import { fetchCompounds, removeCompound } from "../../store/compoundsSlice.js";
import { addToCart, selectCartItems } from "../../store/cartSlice.js";
import { useDebounce } from "../../hooks/useDebounce.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { useFocusShortcut } from "../../hooks/useFocusShortcut.js";
import { useTheme } from "../../context/ThemeContext.jsx";
import GlassCard from "../common/GlassCard.jsx";
import AddCompoundForm from "../forms/AddCompoundForm.jsx";

export default function CompoundsPage() {
  const { T } = useTheme();
  useDocumentTitle("Compounds");
  const dispatch = useDispatch();
  const [params] = useSearchParams();

  // Global state (Redux): compounds list + its loading/error status.
  const { items: compounds, status, error } = useSelector((s) => s.compounds);
  const cartIds = useSelector(selectCartItems).map((i) => i.id);

  // Local state: only this page cares about the search text and whether the form is open.
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const searchRef = useRef(null);
  useFocusShortcut(searchRef, "/"); // press "/" to focus the search box

  // Load once. Visit /compounds?error=1 to demonstrate the error + Retry flow.
  useEffect(() => {
    dispatch(fetchCompounds({ fail: params.get("error") === "1" }));
  }, [dispatch, params]);

  // Debounced search + useMemo: the list is only re-filtered when the list or the settled query changes.
  const q = useDebounce(query, 200).trim().toLowerCase();
  const visible = useMemo(
    () => compounds.filter((c) => !q || c.name.toLowerCase().includes(q) || c.formula.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)),
    [compounds, q]
  );

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14">
      <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">
        beyond single elements
      </p>
      <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">
        Compounds
      </h1>
      <p style={{ color: T.textMid }} className="text-sm mb-8">
        Search the compound database, add your own, and put chemicals in your Lab Cart.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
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

        <button
          onClick={() => setShowForm((v) => !v)}
          disabled={status !== "succeeded"}
          style={{ background: T.accent, color: T.bg, opacity: status !== "succeeded" ? 0.5 : 1 }}
          className="rounded-xl px-5 py-3 text-sm font-medium flex items-center justify-center gap-2 shrink-0"
        >
          <Plus size={16} /> {showForm ? "Close form" : "Add compound"}
        </button>
      </div>

      {showForm && <AddCompoundForm T={T} onDone={() => setShowForm(false)} />}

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
            Showing {visible.length} of {compounds.length} compounds
          </p>
          {visible.length === 0 ? (
            <GlassCard T={T} className="rounded-2xl p-8 text-center">
              <p style={{ color: T.textMid }} className="text-sm">No compounds match "{query}".</p>
            </GlassCard>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visible.map((compound) => {
                const categoryColor = COMPOUND_CATS[compound.category] || T.textMid;
                const inCart = cartIds.includes(compound.id);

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

                    <p style={{ color: T.textMid }} className="text-xs leading-relaxed mb-2">{compound.uses}</p>

                    {compound.molarMass > 0 && (
                      <p style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 11 }}>
                        Molar mass: {compound.molarMass} g/mol
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2" style={{ marginTop: "auto", paddingTop: 14 }}>
                      <p style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace", fontSize: 13 }}>
                        ₹{compound.price} <span style={{ color: T.textLow, fontSize: 10 }}>/ 100 g</span>
                      </p>
                      <div className="flex items-center gap-2">
                        {compound.custom && (
                          <button
                            onClick={() => dispatch(removeCompound(compound.id))}
                            aria-label={`Delete ${compound.name}`}
                            style={{ color: "#FF6B6B", border: `1px solid ${T.border}`, width: 32, height: 32 }}
                            className="rounded-lg flex items-center justify-center"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                        <button
                          onClick={() => dispatch(addToCart(compound))}
                          style={{ background: inCart ? "transparent" : T.accent, color: inCart ? T.accent : T.bg, border: `1px solid ${T.accent}` }}
                          className="rounded-lg px-3 py-1.5 text-xs font-medium flex items-center gap-1.5"
                        >
                          {inCart ? <Check size={13} /> : <ShoppingCart size={13} />} {inCart ? "In cart · add more" : "Add to cart"}
                        </button>
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          )}
        </>
      )}
    </section>
  );
}
