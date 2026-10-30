import { useMemo } from "react";

export default function StarryBackground({ theme }) {
  const stars = useMemo(() => Array.from({ length: 90 }).map((_, i) => ({
    id: i, top: Math.random() * 100, left: Math.random() * 100,
    size: Math.random() < 0.85 ? 1 : 2, delay: Math.random() * 6, dur: 3 + Math.random() * 4,
  })), []);
  return (
    <div
      aria-hidden
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500"
      style={{ opacity: theme === "dark" ? 1 : 0 }}
    >
      {stars.map((s) => (
        <span
          key={s.id}
          style={{
            position: "absolute", top: `${s.top}%`, left: `${s.left}%`,
            width: s.size, height: s.size, borderRadius: "50%", background: "#fff",
            animation: `twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
