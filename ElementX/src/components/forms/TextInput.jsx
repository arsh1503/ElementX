// Reusable text/number/textarea input with label, hint and inline error.
// Controlled by the parent form: it only displays what it is given.
export default function TextInput({ T, label, name, value, onChange, onBlur, error, hint, multiline = false, mono = false, ...rest }) {
  const id = `field-${name}`;
  const Tag = multiline ? "textarea" : "input";
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} style={{ color: T.textMid, fontSize: 12 }}>{label}</label>
      <Tag
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        rows={multiline ? 3 : undefined}
        style={{
          background: T.panelAlt,
          color: T.textHi,
          border: `1px solid ${error ? "#FF6B6B" : T.border}`,
          borderRadius: 10,
          padding: "10px 12px",
          fontSize: 14,
          width: "100%",
          resize: "vertical",
          fontFamily: mono ? "'JetBrains Mono',monospace" : "inherit",
        }}
        {...rest}
      />
      {error ? (
        <p id={`${id}-error`} role="alert" style={{ color: "#FF6B6B", fontSize: 12 }}>{error}</p>
      ) : hint ? (
        <p style={{ color: T.textLow, fontSize: 11 }}>{hint}</p>
      ) : null}
    </div>
  );
}
