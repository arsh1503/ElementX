import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext.jsx";
import { Atom, Mail, Phone, Users, FlaskConical } from "../../icons/index.jsx";

export default function Footer() {
  const { T } = useTheme();
  return (
    <footer style={{ borderTop: `1px solid ${T.borderSoft}` }} className="mt-4 relative z-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 flex flex-nowrap overflow-x-auto gap-8">
        <div className="shrink-0" style={{ minWidth: 260 }}>
          <div className="flex items-center gap-2 mb-3">
            <div className="rounded-lg p-1.5" style={{ background: `${T.accent}22`, border: `1px solid ${T.accent}55` }}><Atom size={15} style={{ color: T.accent }} /></div>
            <span style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-sm font-semibold">ElementX</span>
          </div>
          <p style={{ color: T.textMid , fontSize:13, maxWidth:260}} className="leading-relaxed">An interactive chemistry platform for exploring the periodic table, comparing elements, and testing your knowledge.</p>
        </div>
        <div className="shrink-0" style={{ minWidth: 140 }}>
          <p style={{ color: T.textHi }} className="text-xs font-semibold mb-3">Explore</p>
          <div className="flex flex-col gap-2.5">
            <Link to="/" style={{ color: T.textMid , fontSize:13}} className="text-left hover:opacity-80">Periodic table</Link>
            <Link to="/compare" style={{ color: T.textMid , fontSize:13}} className="text-left hover:opacity-80">Compare</Link>
            <Link to="/flashcards" style={{ color: T.textMid , fontSize:13}} className="text-left hover:opacity-80">Flashcards</Link>
            <Link to="/quiz" style={{ color: T.textMid , fontSize:13}} className="text-left hover:opacity-80">Quiz</Link>
            <Link to="/compounds" style={{ color: T.textMid , fontSize:13}} className="text-left hover:opacity-80">Compounds</Link>
            <Link to="/tools" style={{ color: T.textMid, fontSize: 13 }} className="text-left hover:opacity-80">Tools</Link>
          </div>
        </div>
        <div className="shrink-0" style={{ minWidth: 170 }}>
          <p style={{ color: T.textHi }} className="text-xs font-semibold mb-3">Help</p>
          <div className="flex flex-col gap-2.5">
            <a href="mailto:support@elementx.app" style={{ color: T.textMid , fontSize:13}} className="flex items-center gap-1.5 hover:opacity-80"><Mail size={12}/> support@elementx.app</a>
            <span style={{ color: T.textMid , fontSize:13}} className="flex items-center gap-1.5"><Phone size={12}/> +91 98765 43210</span>
          </div>
        </div>
        <div className="shrink-0" style={{ minWidth: 150 }}>
          <p style={{ color: T.textHi }} className="text-xs font-semibold mb-3">Project</p>
          <div className="flex flex-col gap-2.5">
            <span style={{ color: T.textMid , fontSize:13}} className="flex items-center gap-1.5"><Users size={12}/> 4-student team</span>
            <span style={{ color: T.textMid , fontSize:13}} className="">2nd Year CSE (AIML)</span>
            <span style={{ color: T.textMid , fontSize:13}} className="flex items-center gap-1.5"><FlaskConical size={12}/> College project</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
