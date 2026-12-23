const visits = [
  { day: "Mon", n: 70 },
  { day: "Tue", n: 125 },
  { day: "Wed", n: 90 },
  { day: "Thu", n: 160 },
];

function Bar({ day, n, scale = 1.5 }) {
  return (
    <div style={{ width: 64, textAlign: "center" }}>
      <b>{n}</b>
      <br />
      <span>{day}</span>
      <div style={{ height: n * scale, background: "#3546d6", borderRadius: 4 }} />
    </div>
  );
}

export default function Chart() {
  const total = visits.reduce((t, v) => t + v.n, 0);
  return (
    <>
      <h2>Visits this week: {total}</h2>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-end" }}>
        {visits.map(v => <Bar key={v.day} {...v} />)}
      </div>
    </>
  );
}
