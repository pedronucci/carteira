const threads = Array.from({ length: 32 }, (_, i) => Array.from({ length: 65 }, (_, j) => {
  const t = j / 64;
  const y = 100 + i * 2.3 + 32 * (t - 0.3) ** 2
    - Math.sin(t * 4.9 + i * 0.114) * t ** 1.05 * 84 - Math.cos(t * 6.1 + i * 0.13) * 16;
  return `${85 + 740 * t},${y.toFixed(1)}`;
}).join(" "));

export function AuroraRibbon() {
  return (
    <svg className="aurora-ribbon" viewBox="0 0 790 235" preserveAspectRatio="xMaxYMin slice" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="aurora-thread">
          <stop stopColor="#7762ed" stopOpacity="0" />
          <stop offset=".44" stopColor="#7762ed" stopOpacity=".53" />
          <stop offset=".7" stopColor="#5f99ff" stopOpacity=".98" />
          <stop offset="1" stopColor="#a67dff" stopOpacity=".28" />
        </linearGradient>
        <radialGradient id="aurora-light">
          <stop stopColor="#7563ed" stopOpacity=".35" />
          <stop offset="1" stopColor="#7563ed" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="609" cy="94" rx="186" ry="130" fill="url(#aurora-light)" />
      {threads.map((points, i) => <polyline key={i} points={points} stroke="url(#aurora-thread)" strokeWidth={i % 6 === 0 ? 1.4 : 0.75} opacity={i % 6 === 0 ? 0.9 : 0.53} />)}
    </svg>
  );
}
