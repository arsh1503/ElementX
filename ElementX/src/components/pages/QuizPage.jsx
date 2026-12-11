import { useTheme } from "../../context/ThemeContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { useState, useEffect, useRef } from "react";
import { ChevronRight, Clock, Check, Trophy, RotateCcw } from "../../icons/index.jsx";
import { QUIZ_BANK } from "../../data/quizBank.js";
import GlassCard from "../common/GlassCard.jsx";

const HISTORY_KEY = "elementx.quizHistory";

function loadHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function QuizPage() {
  const { T } = useTheme();
  useDocumentTitle("Quiz");
  const [stage, setStage] = useState("select");
  const [category, setCategory] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [history, setHistory] = useState(loadHistory);
  const timerRef = useRef(null);

  const questions = category ? QUIZ_BANK[category] : [];
  const q = questions[qIndex];

  useEffect(() => {
    if (stage === "active") {
      timerRef.current = setInterval(() => setElapsed(Date.now() - startTime), 250);
      return () => clearInterval(timerRef.current);
    }
  }, [stage, startTime]);

  const startQuiz = (cat) => {
    setCategory(cat);
    setQIndex(0);
    setScore(0);
    setPicked(null);
    setStartTime(Date.now());
    setElapsed(0);
    setStage("active");
  };

  const selectOption = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.a) setScore((s) => s + 1);
  };

  const next = () => {
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
      setPicked(null);
    } else {
      clearInterval(timerRef.current);
      const durationMs = Date.now() - startTime;
      setElapsed(durationMs);
      setStage("result");
      const entry = {
        id: Date.now(),
        category,
        score,
        total: questions.length,
        durationMs,
        completedAt: new Date().toISOString(),
      };
      const updated = [entry, ...history].slice(0, 10);
      setHistory(updated);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      } catch { /* ignore storage errors */ }
    }
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch { /* ignore */ }
  };

  const restart = () => {
    setStage("select");
    setCategory(null);
  };

  const fmt = (ms) => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };

  const showSplit = stage === "select" && history.length > 0;

  return (
    <section className={`${showSplit ? "max-w-5xl" : "max-w-xl"} mx-auto px-5 sm:px-8 py-14`}>
      <div className="text-center mb-8">
        <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">Sharpen your recall</p>
        <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold">Quiz</h1>
      </div>

      {stage === "select" && (
        <div className={showSplit ? "grid sm:grid-cols-2 gap-6 items-start" : ""}>
          <div className="grid gap-3">
            {Object.keys(QUIZ_BANK).map((cat) => (
              <button key={cat} onClick={() => startQuiz(cat)} className="text-left" style={{ cursor: "pointer" }}>
                <GlassCard T={T} className="rounded-xl px-5 py-4 flex items-center justify-between hover:-translate-y-0.5 transition-transform w-full">
                  <div>
                    <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif", margin: 0 }} className="font-semibold">{cat}</p>
                    <p style={{ color: T.textLow, margin: "4px 0 0" }} className="text-xs">{QUIZ_BANK[cat].length} questions</p>
                  </div>
                  <ChevronRight size={18} style={{ color: T.accent }} />
                </GlassCard>
              </button>
            ))}
          </div>

          {history.length > 0 && (
            <GlassCard T={T} className="rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif", margin: 0 }} className="text-sm font-semibold">
                  Recent Attempts
                </p>
                <button
                  type="button"
                  onClick={clearHistory}
                  style={{ color: T.textLow, cursor: "pointer" }}
                  className="text-xs hover:opacity-80"
                >
                  Clear history
                </button>
              </div>
              <div className="flex flex-col gap-2.5">
                {history.slice(0, 5).map((item) => {
                  const pct = item.total ? Math.round((item.score / item.total) * 100) : 0;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl px-4 py-3"
                      style={{ background: T.panelAlt, border: `1px solid ${T.borderSoft}` }}
                    >
                      <div className="min-w-0">
                        <p style={{ color: T.textHi, margin: 0 }} className="text-sm font-medium truncate">
                          {item.category}
                        </p>
                        <p style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 11, margin: "3px 0 0" }}>
                          Time: {fmt(item.durationMs || 0)}
                        </p>
                      </div>
                      <span
                        style={{
                          color: "#4FD8A0",
                          background: "#4FD8A018",
                          border: "1px solid #4FD8A044",
                          fontFamily: "'JetBrains Mono',monospace",
                        }}
                        className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0"
                      >
                        {item.score}/{item.total} ({pct}%)
                      </span>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          )}
        </div>
      )}

      {stage === "active" && q && (
        <GlassCard T={T} className="rounded-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-5">
            <span style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs">Question {qIndex + 1} / {questions.length}</span>
            <span style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs flex items-center gap-1"><Clock size={12} /> {fmt(elapsed)}</span>
          </div>
          <div className="flex gap-1.5 mb-5">
            {questions.map((_, i) => <span key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= qIndex ? T.accent : T.borderSoft }} />)}
          </div>

          <h4 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-lg font-medium mb-5">{q.q}</h4>

          <div className="flex flex-col gap-2.5 mb-6">
            {q.opts.map((opt, i) => {
              const reveal = picked !== null;
              const isAnswer = i === q.a;
              const isPicked = picked === i;
              let border = T.border, bg = "transparent", txt = T.textMid;
              if (reveal && isAnswer) { border = "#4FD8A0"; bg = "#4FD8A022"; txt = "#4FD8A0"; }
              else if (reveal && isPicked && !isAnswer) { border = "#FF5722"; bg = "#FF572222"; txt = "#FF5722"; }
              else if (isPicked) { border = T.accent; txt = T.accent; }
              return (
                <button key={i} onClick={() => selectOption(i)} style={{ border: `1px solid ${border}`, background: bg, color: txt }} className="text-left px-4 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors">
                  {opt}{reveal && isAnswer && <Check size={15} />}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between">
            <span style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs">Score: {score}/{questions.length}</span>
            <button onClick={next} disabled={picked === null} style={{ background: T.accent, color: T.bg, opacity: picked === null ? 0.4 : 1 }} className="text-xs font-medium px-4 py-2 rounded-lg flex items-center gap-1">
              {qIndex + 1 === questions.length ? "See results" : "Next question"} <ChevronRight size={14} />
            </button>
          </div>
        </GlassCard>
      )}

      {stage === "result" && (
        <GlassCard T={T} className="rounded-2xl p-8 text-center">
          <Trophy size={28} style={{ color: T.accent, margin: "0 auto 12px" }} />
          <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-2xl font-semibold mb-1">{score} / {questions.length} correct</p>
          <p style={{ color: T.textMid }} className="text-sm mb-6">{category} · finished in <span style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }}>{fmt(elapsed)}</span></p>
          <button onClick={restart} style={{ background: T.accent, color: T.bg }} className="text-sm font-medium px-5 py-2.5 rounded-lg inline-flex items-center gap-2">
            <RotateCcw size={14} /> Try another category
          </button>
        </GlassCard>
      )}
    </section>
  );
}
