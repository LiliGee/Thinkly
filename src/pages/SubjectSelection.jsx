import { useState } from "react";

const subjects = [
  { id: "math", label: "Math", emoji: "🧮" },
  { id: "physics", label: "Physics", emoji: "⚛️" },
  { id: "programming", label: "Programming", emoji: "💻" },
  { id: "languages", label: "Languages", emoji: "🌐" },
  { id: "biology", label: "Biology", emoji: "🧬" },
  { id: "presentation", label: "Presentation", emoji: "👥" },
  { id: "science", label: "Science", emoji: "🔬" },
  { id: "history", label: "History", emoji: "📖" },
];

export default function SubjectSelection({ onContinue }) {
  const [selected, setSelected] = useState([]);

  const toggle = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <div style={s.wrap}>
      <h1 style={s.title}>Select your subjects</h1>
      <p style={s.sub}>What subjects or interests would you like Thinkly to focus on?</p>
      <div style={s.robot}>🤖✨</div>
      <div style={s.grid}>
        {subjects.map(sub => (
          <div key={sub.id} style={{ ...s.chip, ...(selected.includes(sub.id) ? s.chipSelected : {}) }} onClick={() => toggle(sub.id)}>
            <span>{sub.emoji}</span> {sub.label}
          </div>
        ))}
      </div>
      <button style={{ ...s.btn, ...(selected.length > 0 ? s.btnActive : {}) }} onClick={() => selected.length > 0 && onContinue(selected)}>
        Continue
      </button>
    </div>
  );
}

const s = {
  wrap: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "3rem 2rem 2rem", background: "#fff" },
  title: { fontSize: "1.8rem", fontWeight: 900, color: "#2d3561", margin: "0 0 0.5rem", textAlign: "center", fontFamily: "'Nunito', sans-serif" },
  sub: { color: "#888", margin: "0 0 1.5rem", fontSize: "0.95rem", textAlign: "center" },
  robot: { fontSize: "3rem", marginBottom: "1.5rem" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", width: "100%", maxWidth: "360px", marginBottom: "auto" },
  chip: { display: "flex", alignItems: "center", gap: "0.5rem", background: "#f0f0f0", borderRadius: "30px", padding: "0.75rem 1.2rem", cursor: "pointer", fontWeight: 600, color: "#2d3561", fontSize: "0.95rem", border: "2px solid transparent", transition: "all 0.2s" },
  chipSelected: { background: "#eef0ff", border: "2px solid #7c6fcd", color: "#7c6fcd" },
  btn: { width: "100%", maxWidth: "360px", background: "#c8e0f8", border: "none", borderRadius: "30px", padding: "1rem", fontSize: "1.1rem", fontWeight: 700, color: "#9aabb8", cursor: "pointer", marginTop: "2rem" },
  btnActive: { background: "#5b9bd5", color: "#fff" },
};
