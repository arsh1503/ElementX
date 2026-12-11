import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { validateLogin } from "../../utils/validators.js";
import GlassCard from "../common/GlassCard.jsx";
import TextInput from "../forms/TextInput.jsx";

export default function LoginPage() {
  const { T } = useTheme();
  const { showToast } = useToast();
  useDocumentTitle("Sign in");
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [values, setValues] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [formError, setFormError] = useState(""); // server-style error, e.g. wrong password
  const [busy, setBusy] = useState(false);

  // Already signed in? Skip the form.
  if (user) return <Navigate to={from} replace />;

  const errors = validateLogin(values);
  const showError = (f) => (touched[f] || submitted ? errors[f] : "");
  const onChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setFormError("");
  };
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;
    setBusy(true);
    const result = await login(values.email, values.password);
    setBusy(false);
    if (!result.ok) return setFormError(result.error);
    showToast("Signed in successfully", "success");
    navigate(from, { replace: true }); // go back to the page that asked for login
  };

  return (
    <section className="max-w-xl mx-auto px-5 sm:px-8 py-14">
      <GlassCard T={T} className="rounded-2xl p-8">
        <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">welcome back</p>
        <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">Sign in</h1>
        <p style={{ color: T.textMid }} className="text-sm mb-6">
          Sign in with the account you created. New here?{" "}
          <Link to="/signup" state={{ from }} style={{ color: T.accent }} className="underline">Create an account</Link>
        </p>

        <form onSubmit={onSubmit} noValidate className="grid gap-4">
          {/* Email can be auto-filled by the browser ("username"); the password field is NOT (autoComplete="new-password"). */}
          <TextInput T={T} label="Email" name="email" type="email" autoComplete="username" value={values.email} onChange={onChange} onBlur={onBlur} error={showError("email")} placeholder="you@example.com" />
          <TextInput T={T} label="Password" name="password" type={showPw ? "text" : "password"} autoComplete="new-password" value={values.password} onChange={onChange} onBlur={onBlur} error={showError("password")} />
          <label style={{ color: T.textMid }} className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={showPw} onChange={(e) => setShowPw(e.target.checked)} /> Show password
          </label>
          {formError && <p role="alert" style={{ color: "#FF6B6B" }} className="text-sm">{formError}</p>}
          <button type="submit" disabled={busy} style={{ background: T.accent, color: T.bg, opacity: busy ? 0.6 : 1 }} className="rounded-xl px-5 py-3 text-sm font-medium">
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </GlassCard>
    </section>
  );
}
