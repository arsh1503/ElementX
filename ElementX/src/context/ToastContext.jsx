import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { Check, AlertTriangle, X } from "../icons/index.jsx";
import { useTheme } from "./ThemeContext.jsx";

const ToastContext = createContext(null);

const TYPE_STYLES = {
  success: { color: "#4FD8A0", Icon: Check },
  error: { color: "#FF6B6B", Icon: AlertTriangle },
  info: { color: "#BB86FC", Icon: Check },
};

export function ToastProvider({ children }) {
  const { T } = useTheme();
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = "info", duration = 3500) => {
    const id = nextId.current++;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
    return id;
  }, []);

  const value = useMemo(() => ({ showToast, dismissToast }), [showToast, dismissToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        role="region"
        aria-label="Notifications"
        aria-live="polite"
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 60,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          maxWidth: 360,
          width: "calc(100vw - 40px)",
          pointerEvents: "none",
        }}
      >
        {toasts.map((toast) => {
          const meta = TYPE_STYLES[toast.type] || TYPE_STYLES.info;
          const accentColor = toast.type === "info" ? T.accent : meta.color;
          const Icon = meta.Icon;
          return (
            <div
              key={toast.id}
              role={toast.type === "error" ? "alert" : "status"}
              style={{
                pointerEvents: "auto",
                background: T.panelSolid,
                border: `1px solid ${accentColor}66`,
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
                borderRadius: 12,
                padding: "12px 14px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                animation: "slidein 0.2s ease",
              }}
            >
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                style={{ background: `${accentColor}22`, color: accentColor }}
              >
                <Icon size={13} />
              </span>
              <p style={{ color: T.textHi, fontSize: 13, flex: 1, margin: 0 }}>{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                style={{ color: T.textLow, cursor: "pointer" }}
                className="hover:opacity-70"
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return { showToast: () => {}, dismissToast: () => {} };
  }
  return ctx;
}
