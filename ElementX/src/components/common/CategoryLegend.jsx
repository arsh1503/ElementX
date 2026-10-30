import { CATS } from "../../data/categories.js";
import Swatch from "./Swatch.jsx";

export default function CategoryLegend({ T, active, onToggle }) {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.entries(CATS).map(([key, { c, label }]) => {
        const isActive = active === key;
        const dim = active && !isActive;
        return (
          <button
            key={key}
            onClick={() => onToggle(isActive ? null : key)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs transition-all duration-200"
            style={{ border: `1px solid ${isActive ? c : T.border}`, background: isActive ? `${c}22` : "transparent", color: isActive ? c : T.textMid, opacity: dim ? 0.35 : 1 }}
          >
            <Swatch color={c} size={7} /> {label}
          </button>
        );
      })}
    </div>
  );
}
