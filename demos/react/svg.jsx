import React, { useMemo } from "react";

const temps = [12, 19, 15, 23, 17];

function Column({ x, value, unit }) {
  const height = value * 8;
  return (
    <g>
      <rect x={x} y={220 - height} width={56} height={height} rx={4} fill="#3546d6" />
      <text x={x + 28} y={212 - height} textAnchor="middle">{value}{unit}</text>
    </g>
  );
}

export default function Temperatures() {
  const mean = useMemo(() => temps.reduce((a, b) => a + b, 0) / temps.length, [temps]);
  return (
    <figure style={{ margin: 0 }}>
      <svg viewBox="0 0 380 230" width="380" height="230">
        {temps.map((t, i) => <Column key={i} x={i * 74 + 8} value={t} unit="°" />)}
      </svg>
      <figcaption>Average {mean.toFixed(1)} degrees</figcaption>
    </figure>
  );
}
