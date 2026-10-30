import { memo } from "react";
import { Check } from "../../icons/index.jsx";
import { CATS } from "../../data/categories.js";

function ElementTile({ T, el, onSelect, dimmed, matched, inCompare, isSelected, rowOffset = 0, colOffset = 0 }) {
  const color = CATS[el.category]?.c || T.textMid;
  return (
    <button
      onClick={() => onSelect(el)}
      style={{
        gridRow: el.row + rowOffset, gridColumn: el.col + colOffset,
        background: isSelected ? `${color}26` : T.panel,
        border: `1px solid ${isSelected || matched ? color : T.borderSoft}`,
        opacity: dimmed ? 0.22 : 1,
        boxShadow: matched ? `0 0 0 1px ${color}, 0 0 14px ${color}66` : "none",
        borderRadius: 5,
      }}
      className="relative aspect-square flex flex-col justify-between p-1 sm:p-1.5 transition-all duration-150 hover:-translate-y-0.5 hover:z-10"
    >
      {inCompare && (
        <span className="absolute rounded-full flex items-center justify-center" style={{ top: -6, right: -6, width: 14, height: 14, background: T.accent }}>
          <Check size={9} color={T.bg} strokeWidth={3} />
        </span>
      )}
      <span style={{ color: T.textLow, fontFamily: "'JetBrains Mono', monospace", fontSize: 8 }} className="leading-none text-left">{el.number}</span>
      <span style={{ color, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13 }} className="sm:text-base font-semibold leading-none text-left">{el.symbol}</span>
      <span style={{ color: T.textLow, fontFamily: "'Inter', sans-serif", fontSize: 6.5 }} className="hidden sm:block leading-none truncate text-left">{el.name}</span>
    </button>
  );
}

// React.memo: a tile only re-renders when its own props change (118 tiles on the page).
export default memo(ElementTile);
