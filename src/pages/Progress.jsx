export default function Progress({ darkMode }) {
  const bg = darkMode ? "#1e1e30" : "#fff";
  const textColor = darkMode ? "#eee" : "#2d3561";
  const cardBg = darkMode ? "#2d2d44" : "#fff";
  const subColor = darkMode ? "#aaa" : "#888";

  const weekData = [0, 0.5, 1, 1.5, 2, 2.5, 3];
  const days = ["M", "T", "W", "T", "F", "S"];
  const maxVal = 3;
  const chartH = 100;

  const topics = [
    { name: "Photosynthesis", time: "15 min", emoji: "🌱", color: "#e8f8e8", done: true },
    { name: "Polynomials", time: "15 min", emoji: "fx", color: "#e8eaf8", done: false },
    { name: "Functions in Math", time: "15 min", emoji: "⊞", color: "#fdf5e0", done: false },
  ];

  return (
    <div style={{ ...s.wrap, background: bg, paddingBottom: "80px" }}>
      <div style={s.header}>
        <span style={{ color: textColor, fontSize: "1.2rem" }}>←</span>
        <h2 style={{ color: textColor, margin: 0, fontSize: "1.1rem" }}>Progress</h2>
        <div style={{ fontSize: "1.5rem" }}>👤</div>
      </div>

      <div style={{ padding: "0 1rem" }}>
        <p style={{ color: "#5b9bd5", fontWeight: 800, fontSize: "1rem", margin: "0 0 0.75rem" }}>Weekly Progress</p>
        <div style={{ position: "relative", height: `${chartH + 30}px`, marginBottom: "1.5rem" }}>
          {[3, 2, 1, 0].map(v => (
            <div key={v} style={{ position: "absolute", left: 0, top: `${((maxVal - v) / maxVal) * chartH}px`, right: 0, borderTop: "1px dashed #e0e0e0", display: "flex", alignItems: "center" }}>
              <span style={{ color: subColor, fontSize: "0.7rem", width: "14px" }}>{v}</span>
            </div>
          ))}
          <svg style={{ position: "absolute", left: "20px", top: 0, right: 0 }} viewBox={`0 0 ${days.length * 44} ${chartH}`} preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a8c8f0" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#a8c8f0" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <polygon
              points={`${days.map((_, i) => `${i * 44 + 22},${chartH - (weekData[i + 1] / maxVal) * chartH}`).join(" ")} ${(days.length - 1) * 44 + 22},${chartH} 22,${chartH}`}
              fill="url(#chartGrad)"
            />
            <polyline
              points={days.map((_, i) => `${i * 44 + 22},${chartH - (weekData[i + 1] / maxVal) * chartH}`).join(" ")}
              fill="none" stroke="#6bbfa0" strokeWidth="2"
            />
            {days.map((_, i) => (
              <circle key={i} cx={i * 44 + 22} cy={chartH - (weekData[i + 1] / maxVal) * chartH} r="4" fill="#6bbfa0" />
            ))}
          </svg>
          <div style={{ position: "absolute", bottom: 0, left: "20px", right: 0, display: "flex", justifyContent: "space-around" }}>
            {days.map(d => <span key={d} style={{ color: subColor, fontSize: "0.75rem" }}>{d}</span>)}
          </div>
          <span style={{ position: "absolute", top: 0, right: "10px", fontSize: "1.5rem" }}>⭐</span>
        </div>

        <div style={{ ...s.card, background: cardBg }}>
          <p style={{ ...s.cardTitle, color: textColor }}>📋 Topics Learned</p>
          {topics.map((t, i) => (
            <div key={i} style={{ ...s.topicRow, background: t.color }}>
              <span style={s.topicEmoji}>{t.emoji}</span>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 700, color: "#2d3561", fontSize: "0.9rem" }}>{t.name}</p>
                <p style={{ margin: 0, color: "#888", fontSize: "0.75rem" }}>{t.time}</p>
              </div>
              <div style={{ ...s.checkbox, ...(t.done ? s.checkboxDone : {}) }}>{t.done ? "✓" : ""}</div>
            </div>
          ))}
        </div>

        <div style={{ ...s.card, background: cardBg }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <span style={{ fontSize: "1.2rem" }}>✅</span>
            <p style={{ ...s.cardTitle, color: textColor, margin: 0 }}>Quiz Success Rate</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.3rem" }}>
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#4caf50" }} />
                <span style={{ color: subColor, fontSize: "0.85rem" }}>Correct</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f44336" }} />
                <span style={{ color: subColor, fontSize: "0.85rem" }}>Incorrect</span>
              </div>
            </div>
            <div style={s.donut}>
              <svg viewBox="0 0 80 80" width="80" height="80">
                <circle cx="40" cy="40" r="30" fill="none" stroke="#e0e0e0" strokeWidth="10" />
                <circle cx="40" cy="40" r="30" fill="none" stroke="#4caf50" strokeWidth="10" strokeDasharray={`${0.86 * 188} ${188}`} strokeDashoffset="47" strokeLinecap="round" />
                <text x="40" y="45" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#2d3561">86%</text>
              </svg>
            </div>
          </div>
          <button style={s.statsBtn}>View Detailed Statistics</button>
        </div>
      </div>
    </div>
  );
}

const s = {
  wrap: { flex: 1, overflowY: "auto" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 1.2rem", borderBottom: "1px solid #eee" },
  card: { borderRadius: "16px", padding: "1.1rem", marginBottom: "1rem", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" },
  cardTitle: { margin: "0 0 0.75rem", fontWeight: 800, fontSize: "1rem" },
  topicRow: { display: "flex", alignItems: "center", gap: "0.75rem", borderRadius: "12px", padding: "0.6rem 0.8rem", marginBottom: "0.5rem" },
  topicEmoji: { fontSize: "1.2rem", width: "24px", textAlign: "center" },
  checkbox: { width: "22px", height: "22px", border: "2px solid #ccc", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem" },
  checkboxDone: { background: "#4caf50", border: "2px solid #4caf50", color: "#fff" },
  donut: { marginLeft: "auto" },
  statsBtn: { width: "100%", background: "#f5a623", border: "none", borderRadius: "30px", padding: "0.85rem", fontWeight: 700, color: "#fff", fontSize: "0.95rem", cursor: "pointer", marginTop: "1rem" },
};
