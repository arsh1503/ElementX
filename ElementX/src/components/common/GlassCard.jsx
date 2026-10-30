export default function GlassCard({ T, style, className = "", children, ...rest }) {
  return (
    <div
      className={className}
      style={{
        background: T.panel,
        border: `1px solid ${T.border}`,
        backdropFilter: "blur(14px)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
