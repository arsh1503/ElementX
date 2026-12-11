import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectUsers } from "../../store/usersSlice.js";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { validateSignup } from "../../utils/validators.js";
import GlassCard from "../common/GlassCard.jsx";
import TextInput from "../forms/TextInput.jsx";

const EMPTY = { name: "", email: "", password: "", confirm: "" };

export default function SignupPage() {
  const { T } = useTheme();
  const { showToast } = useToast();
  useDocumentTitle("Create account");
  const { user, register } = useAuth();
  const users = useSelector(selectUsers);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={from} replace />;

  // Derived on every render, so the messages always match what is typed.
  const errors = validateSignup(values, users);
  const showError = (f) => (touched[f] || submitted ? errors[f] : "");
  const onChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setFormError("");
  };
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return; // invalid details never reach the admin list
    setBusy(true);
    const result = await register(values);
    setBusy(false);
    if (!result.ok) return setFormError(result.error);
    showToast("Account created — welcome to ElementX!", "success");
    navigate(from, { replace: true });
  };

  const pwType = showPw ? "text" : "password";
  const common = { T, onChange, onBlur };

  return (
    <section className="max-w-xl mx-auto px-5 sm:px-8 py-14">
      <GlassCard T={T} className="rounded-2xl p-8">
        <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">join ElementX</p>
        <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">Create account</h1>
        <p style={{ color: T.textMid }} className="text-sm mb-6">
          Already registered?{" "}
          <Link to="/login" state={{ from }} style={{ color: T.accent }} className="underline">Sign in</Link>
        </p>

        <form onSubmit={onSubmit} noValidate className="grid gap-4">
          {/* Name + email may be auto-filled by the browser. Passwords are not (autoComplete="new-password"). */}
          <TextInput {...common} label="Full name" name="name" autoComplete="name" value={values.name} error={showError("name")} placeholder="e.g. Arsh Sharma" />
          <TextInput {...common} label="Email" name="email" type="email" autoComplete="email" value={values.email} error={showError("email")} placeholder="you@example.com" />
          <TextInput {...common} label="Password" name="password" type={pwType} autoComplete="new-password" value={values.password} error={showError("password")} hint="8+ characters with upper & lower case, a number and a symbol." />
          <TextInput {...common} label="Confirm password" name="confirm" type={pwType} autoComplete="new-password" value={values.confirm} error={showError("confirm")} />
          <label style={{ color: T.textMid }} className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={showPw} onChange={(e) => setShowPw(e.target.checked)} /> Show passwords
          </label>
          {formError && <p role="alert" style={{ color: "#FF6B6B" }} className="text-sm">{formError}</p>}
          <button type="submit" disabled={busy} style={{ background: T.accent, color: T.bg, opacity: busy ? 0.6 : 1 }} className="rounded-xl px-5 py-3 text-sm font-medium">
            {busy ? "Creating account…" : "Create account"}
          </button>
        </form>
      </GlassCard>
    </section>
  );
}
