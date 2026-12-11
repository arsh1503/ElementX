import { useTheme } from "../../context/ThemeContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { useState, useMemo } from "react";
import { ChevronRight, ChevronLeft, Shuffle } from "../../icons/index.jsx";
import { ELEMENTS, byNumber } from "../../data/elements.js";
import { CATS } from "../../data/categories.js";
import { shuffleArr } from "../../utils/shuffleArr.js";
import Swatch from "../common/Swatch.jsx";

export default function FlashcardsPage() {
  const { T } = useTheme();
  useDocumentTitle("Flashcards");
  const [activeCat, setActiveCat] = useState(null);
  const [order, setOrder] = useState(() => ELEMENTS.map((e) => e.number));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    if (!activeCat) return order;
    const allowed = new Set(ELEMENTS.filter((e) => e.category === activeCat).map((e) => e.number));
    return order.filter((num) => allowed.has(num));
  }, [order, activeCat]);

  const el = byNumber(deck[idx] ?? deck[0]);
  const color = el ? CATS[el.category]?.c || T.textMid : T.textMid;

  const selectCat = (cat) => {
    setActiveCat(cat);
    setIdx(0);
    setFlipped(false);
  };

  const goTo = (delta) => {
    setFlipped(false);
    setIdx((i) => {
      const n = deck.length;
      return ((i + delta) % n + n) % n;
    });
  };

  const shuffle = () => {
    setOrder(shuffleArr(ELEMENTS.map((e) => e.number)));
    setIdx(0);
    setFlipped(false);
  };

  if (!el) return null;

  return (
    <section className="max-w-2xl mx-auto px-5 sm:px-8 py-14">
      <div className="text-center mb-8">
        <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">Memorize the table</p>
        <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold">Flashcards</h1>
        <p style={{ color: T.textMid }} className="text-sm mt-2">Flip through elements by category, or shuffle the whole deck.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 mb-6">
        <button
          type="button"
          onClick={() => selectCat(null)}
          aria-pressed={!activeCat}
          style={{
            border: `1px solid ${!activeCat ? T.accent : T.border}`,
            background: !activeCat ? `${T.accent}22` : "transparent",
            color: !activeCat ? T.accent : T.textMid,
          }}
          className="shrink-0 px-3 py-1.5 rounded-full text-xs whitespace-nowrap"
        >
          All ({ELEMENTS.length})
        </button>
        {Object.entries(CATS).map(([key, { c, label }]) => {
          const active = activeCat === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => selectCat(active ? null : key)}
              aria-pressed={active}
              style={{
                border: `1px solid ${active ? c : T.border}`,
                background: active ? `${c}22` : "transparent",
                color: active ? c : T.textMid,
              }}
              className="shrink-0 px-3 py-1.5 rounded-full text-xs whitespace-nowrap flex items-center gap-1.5"
            >
              <Swatch color={c} size={7} /> {label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between mb-3">
        <span style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs">Card {idx + 1} / {deck.length}</span>
        <button type="button" onClick={shuffle} style={{ color: T.textMid }} className="text-xs flex items-center gap-1.5 hover:opacity-80"><Shuffle size={13} /> Shuffle</button>
      </div>

      <div onClick={() => setFlipped((f) => !f)} style={{ width: "100%", minHeight: 320 }} className="cursor-pointer select-none rounded-2xl flex flex-col items-center justify-center gap-2 px-6 py-8 text-center" >
        <div style={{ width: "100%", background: T.panelSolid, border: `1px solid ${color}66`, boxShadow: `0 0 30px ${color}22` }} className="rounded-2xl flex flex-col items-center justify-center gap-2 px-6 py-10 text-center">
          {!flipped ? (
            <>
              <span style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs">#{el.number}</span>
              <span style={{ color, fontFamily: "'Space Grotesk',sans-serif" }} className="text-6xl font-bold">{el.symbol}</span>
              <span style={{ color: T.textLow }} className="text-xs mt-2">Tap to reveal</span>
            </>
          ) : (
            <>
              <span style={{ color, border: `1px solid ${color}55`, background: `${color}14`, fontSize: 11 }} className="tracking-wide uppercase px-2 py-0.5 rounded-full mb-2">{CATS[el.category]?.label}</span>
              <h4 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-2xl font-semibold">{el.name}</h4>
              <p style={{ color: T.textMid, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs">{el.mass} u · {el.phase} · Period {el.period}{el.group ? `, Group ${el.group}` : ""}</p>
              {el.fact && <p style={{ color: T.textMid }} className="text-xs leading-relaxed mt-1 max-w-xs">{el.fact}</p>}
            </>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between mt-5">
        <button type="button" onClick={() => goTo(-1)} style={{ color: T.textMid }} className="text-xs flex items-center gap-1 hover:opacity-80"><ChevronLeft size={14} /> Previous</button>
        <button type="button" onClick={() => setFlipped((f) => !f)} style={{ background: "transparent", color, border: `1px solid ${color}` }} className="text-xs font-medium px-4 py-2 rounded-lg">Flip card</button>
        <button type="button" onClick={() => goTo(1)} style={{ color: T.textMid }} className="text-xs flex items-center gap-1 hover:opacity-80">Next <ChevronRight size={14} /></button>
      </div>
    </section>
  );
}
