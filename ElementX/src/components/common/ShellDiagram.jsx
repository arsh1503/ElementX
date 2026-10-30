

export default function ShellDiagram({ shells, color, size = 168 }) {
  const cx = size / 2, cy = size / 2;
  const ringGap = (size / 2 - 30) / Math.max(shells.length, 1);
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {shells.map((_, i) => <circle key={i} cx={cx} cy={cy} r={26 + i * ringGap} fill="none" stroke={color} strokeOpacity={0.3} strokeWidth={1} />)}
      {shells.map((count, i) => {
        const r = 26 + i * ringGap;
        const dur = 14 + i * 6;
        const dots = Array.from({ length: count }).map((_, k) => {
          const a = ((2 * Math.PI) / count) * k;
          return <circle key={k} cx={cx + r * Math.cos(a)} cy={cy + r * Math.sin(a)} r={2.4} fill={color} />;
        });
        return <g key={i} style={{ transformOrigin: `${cx}px ${cy}px`, animation: `spin${i % 2 === 0 ? "" : "Rev"} ${dur}s linear infinite` }}>{dots}</g>;
      })}
      <circle cx={cx} cy={cy} r={11} fill={color} fillOpacity={0.9} />
      <circle cx={cx} cy={cy} r={18} fill="none" stroke={color} strokeOpacity={0.4} strokeWidth={1} />
    </svg>
  );
}
