// Reusable dropdown with the same label/error pattern as TextInput.
export default function SelectInput({ T, label, name, value, onChange, onBlur, error, options, placeholder = "Select…" }) {
  const id = `field-${name}`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} style={{ color: T.textMid, fontSize: 12 }}>{label}</label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        style={{
          background: T.panelAlt,
          color: value ? T.textHi : T.textLow,
          border: `1px solid ${error ? "#FF6B6B" : T.border}`,
          borderRadius: 10,
          padding: "10px 12px",
          fontSize: 14,
          width: "100%",
        }}
      >
        <option value="" style={{ color: "#000" }}>{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o} style={{ color: "#000" }}>{o}</option>
        ))}
      </select>
      {error && <p id={`${id}-error`} role="alert" style={{ color: "#FF6B6B", fontSize: 12 }}>{error}</p>}
    </div>
  );
}
