import { useState } from "react";

const goals = [
  { id: "exams", label: "Study for exams", emoji: "📚" },
  { id: "skills", label: "Learn new skills", emoji: "💡" },
  { id: "homework", label: "Homework help", emoji: "✏️" },
  { id: "weak", label: "Improve weak subjects", emoji: "🎯" },
];

export default function GoalSelection({ onContinue }) {
  const [selected, setSelected] = useState(null);

  return (
    <div style={s.wrap}>
      <h1 style={s.title}>Goal Selection</h1>
      <p style={s.sub}>What are your learning goals?</p>
      <div style={s.grid}>
        {goals.map(g => (
          <div key={g.id} style={{ ...s.card, ...(selected === g.id ? s.cardSelected : {}) }} onClick={() => setSelected(g.id)}>
            {selected === g.id && <div style={s.check}>✓</div>}
            <div style={s.emoji}>{g.emoji}</div>
            <p style={s.label}>{g.label}</p>
          </div>
        ))}
      </div>
      <button style={{ ...s.btn, ...(selected ? s.btnActive : {}) }} onClick={() => selected && onContinue(selected)} disabled={!selected}>
        Continue
      </button>
    </div>
  );
}

const s = {
  wrap: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "3rem 2rem 2rem", background: "#fff" },
  title: { fontSize: "2rem", fontWeight: 900, color: "#2d3561", margin: "0 0 0.5rem", fontFamily: "'Nunito', sans-serif" },
  sub: { color: "#888", margin: "0 0 2.5rem", fontSize: "1rem" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", width: "100%", maxWidth: "360px", marginBottom: "auto" },
  card: { background: "#f8f8f8", borderRadius: "16px", padding: "1.5rem 1rem", display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", border: "2px solid transparent", position: "relative", transition: "all 0.2s" },
  cardSelected: { border: "2px solid #5b9bd5", background: "#eef5ff" },
  check: { position: "absolute", top: "10px", right: "10px", width: "22px", height: "22px", background: "#5b9bd5", borderRadius: "50%", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: "bold" },
  emoji: { fontSize: "2.5rem", marginBottom: "0.75rem" },
  label: { margin: 0, textAlign: "center", fontWeight: 600, color: "#2d3561", fontSize: "0.95rem" },
  btn: { width: "100%", maxWidth: "360px", background: "#c8e0f8", border: "none", borderRadius: "30px", padding: "1rem", fontSize: "1.1rem", fontWeight: 700, color: "#9aabb8", cursor: "pointer", marginTop: "2rem" },
  btnActive: { background: "#5b9bd5", color: "#fff" },
};
