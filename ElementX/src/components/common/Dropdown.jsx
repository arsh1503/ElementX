import { useEffect, useRef, useState } from "react";
import { Check } from "../../icons/index.jsx";

// Reusable accessible dropdown menu for sort controls, filters, or account menus.
export default function Dropdown({
  T,
  label,
  value,
  options = [],
  onChange,
  align = "left",
  triggerContent,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const currentOption = options.find((opt) => opt.value === value);

  return (
    <div ref={rootRef} className="relative" style={{ display: "inline-block" }}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
        style={{
          background: T.panelAlt,
          border: `1px solid ${open ? T.accent : T.border}`,
          color: T.textHi,
          cursor: "pointer",
        }}
        className="rounded-xl px-3.5 py-2.5 text-xs font-medium flex items-center gap-2 whitespace-nowrap"
      >
        {triggerContent || (
          <>
            <span style={{ color: T.textLow }}>{label}:</span>
            <span>{currentOption?.label ?? value}</span>
            <span aria-hidden style={{ color: T.textLow, fontSize: 10 }}>
              {open ? "▲" : "▼"}
            </span>
          </>
        )}
      </button>

      {open && (
        <div
          role="menu"
          aria-label={label}
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            [align === "right" ? "right" : "left"]: 0,
            minWidth: 190,
            background: T.panelSolid,
            border: `1px solid ${T.border}`,
            borderRadius: 12,
            padding: 6,
            boxShadow: "0 14px 32px rgba(0,0,0,0.35)",
            zIndex: 50,
          }}
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="menuitem"
                onClick={() => {
                  onChange?.(opt.value);
                  setOpen(false);
                }}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "8px 10px",
                  borderRadius: 8,
                  fontSize: 13,
                  color: active ? T.accent : T.textMid,
                  background: active ? `${T.accent}18` : "transparent",
                  cursor: "pointer",
                }}
                className="flex items-center justify-between gap-2 hover:opacity-80"
              >
                <span>{opt.label}</span>
                {active && <Check size={13} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
