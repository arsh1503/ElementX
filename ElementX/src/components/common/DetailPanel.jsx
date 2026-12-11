import { useEffect } from "react";
import { X, Plus } from "../../icons/index.jsx";
import { CATS } from "../../data/categories.js";
import { shellsFor } from "../../data/elements.js";
import { discoveredFor } from "../../data/facts.js";
import ShellDiagram from "./ShellDiagram.jsx";
import Tabs from "./Tabs.jsx";

export default function DetailPanel({ T, el, onClose, onCompareToggle, inCompare, compareFull }) {
  // DOM event handling: close the dialog with the Escape key.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!el) return null;
  const color = CATS[el.category]?.c || T.textMid;
  const shells = shellsFor(el.number);

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      content: (
        <>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              ["Period", el.period],
              ["Group", el.group ?? "f-block"],
              ["Discovered", discoveredFor(el)],
              ["Electrons/shell", shells.join(", ")],
            ].map(([label, val]) => (
              <div key={label} className="rounded-lg px-3 py-2" style={{ background: T.panelAlt }}>
                <p style={{ color: T.textLow, fontSize: 10 }} className="uppercase tracking-wide">{label}</p>
                <p style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs mt-0.5 break-words">{val}</p>
              </div>
            ))}
          </div>

          <div>
            <p style={{ color: T.textLow, fontSize: 10 }} className="uppercase tracking-wide mb-1.5">Notebook entry</p>
            <p style={{ color: T.textMid }} className="text-sm leading-relaxed">
              {el.fact || `${el.name} is classified as a ${CATS[el.category]?.label.toLowerCase()}, sitting in period ${el.period}${el.group ? `, group ${el.group}` : ""} of the table.`}
            </p>
          </div>
        </>
      ),
    },
    {
      id: "shells",
      label: "Electron Shells",
      content: (
        <div className="flex flex-col items-center py-2 text-center">
          <ShellDiagram shells={shells} color={color} size={172} />
          <p style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs mt-2">
            Configuration: {shells.join(" · ")}
          </p>
          <p style={{ color: T.textLow }} className="text-xs mt-1">
            {el.number} total electrons across {shells.length} shell{shells.length === 1 ? "" : "s"}
          </p>
        </div>
      ),
    },
  ];

  return (
    <div role="dialog" aria-modal="true" aria-label={`${el.name} details`} className="fixed inset-0 z-40 flex items-center justify-center p-4" style={{ background: "rgba(4,7,13,0.6)", backdropFilter: "blur(2px)" }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full sm:w-96 max-h-[90vh] flex flex-col overflow-y-auto rounded-2xl" style={{ background: T.panelSolid, border: `1px solid ${T.border}`, animation: "popin .2s ease" }}>
        <div className="flex items-center justify-between px-5 pt-5">
          <span className="text-xs uppercase px-2 py-0.5 rounded-full tracking-wide" style={{ color, border: `1px solid ${color}55`, background: `${color}14` }}>{CATS[el.category]?.label}</span>
          <button onClick={onClose} aria-label="Close" style={{ color: T.textMid }} className="hover:opacity-70"><X size={18} /></button>
        </div>

        <div className="px-5 pt-4 pb-5 flex flex-col items-center text-center relative" style={{ borderBottom: `1px solid ${T.borderSoft}` }}>
          <div className="relative flex items-center justify-center rounded-full" style={{ width: 108, height: 108, border: `1px solid ${color}55`, background: `${color}14` }}>
            <span style={{ color, fontFamily: "'Space Grotesk',sans-serif" }} className="text-4xl font-bold leading-none">{el.symbol}</span>
          </div>
          <h2 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-xl font-semibold leading-tight mt-3">{el.name}</h2>
          <p style={{ color: T.textMid, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs mt-1">{el.mass} u &nbsp;·&nbsp; {el.phase} at 25°C</p>
        </div>

        <div className="px-5 py-4 flex-1">
          <Tabs T={T} tabs={tabs} />
        </div>

        <div className="p-5" style={{ borderTop: `1px solid ${T.borderSoft}` }}>
          <button
            onClick={() => onCompareToggle(el)}
            disabled={!inCompare && compareFull}
            style={{ background: inCompare ? "transparent" : T.accent, color: inCompare ? T.accent : T.bg, border: `1px solid ${T.accent}`, opacity: !inCompare && compareFull ? 0.4 : 1 }}
            className="w-full py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors"
          >
            {inCompare ? <><X size={15}/> Remove from compare</> : compareFull ? <>Compare full (3/3)</> : <><Plus size={15}/> Add to compare</>}
          </button>
        </div>
      </div>
    </div>
  );
}
