import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import GlassCard from "../common/GlassCard.jsx";

export default function NotFoundPage() {
  const { T } = useTheme();
  useDocumentTitle("Page not found");
  return (
    <section className="max-w-xl mx-auto px-5 sm:px-8 py-20 text-center">
      <GlassCard T={T} className="rounded-2xl p-10">
        <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">error 404</p>
        <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">Element not found</h1>
        <p style={{ color: T.textMid }} className="text-sm mb-6">This page doesn't exist on the periodic table.</p>
        <Link to="/" style={{ background: T.accent, color: T.bg }} className="inline-flex rounded-xl px-5 py-3 text-sm font-medium">Back to home</Link>
      </GlassCard>
    </section>
  );
}
