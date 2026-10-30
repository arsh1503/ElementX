export default function Swatch({ color, size = 9 }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 2,
        background: color,
        display: "inline-block",
        boxShadow: `0 0 6px ${color}99`,
      }}
    />
  );
}
