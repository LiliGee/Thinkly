import { useState } from "react";

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

const getDays = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = now.getDate();
  return { firstDay, daysInMonth, today, month, year };
};

const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function Home({ user, onAskAI, darkMode }) {
  const { firstDay, daysInMonth, today, month, year } = getDays();
  const bg = darkMode ? "#1e1e30" : "#fff";
  const textColor = darkMode ? "#eee" : "#2d3561";
  const cardBg = darkMode ? "#2d2d44" : "#fff";
  const subColor = darkMode ? "#aaa" : "#888";

  const tasks = ["Finish Math homework", "Review physics notes"];

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  return (
    <div style={{ ...s.wrap, background: bg, paddingBottom: "80px" }}>
      <h2 style={{ ...s.greeting, color: textColor }}>{getGreeting()}, {user.name} 👋</h2>

      <div style={{ ...s.card, background: cardBg, cursor: "pointer" }} onClick={onAskAI}>
        <div>
          <div style={s.robotEmoji}>🤖</div>
        </div>
        <div style={s.cardText}>
          <p style={{ ...s.cardTitle, color: textColor }}>Ask AI</p>
          <p style={{ ...s.cardSub, color: subColor }}>Ask anything, learn anything</p>
        </div>
        <div style={s.bookEmoji}>📚💡</div>
      </div>

      <div style={{ ...s.card, background: cardBg }}>
        <div style={s.cardText}>
          <p style={{ ...s.cardTitle, color: textColor }}>Continue learning</p>
          <p style={{ ...s.cardSub, color: subColor }}>Functions in Math</p>
          <div style={s.progressBar}>
            <div style={s.progressFill} />
          </div>
          <p style={{ ...s.cardSub, color: subColor, marginTop: "0.3rem" }}>3 of 10 Lessons →</p>
        </div>
      </div>

      <div style={{ ...s.card, background: cardBg }}>
        <div style={s.cardText}>
          <p style={{ ...s.cardTitle, color: textColor }}>Today's plan</p>
          {tasks.map((t, i) => (
            <div key={i} style={s.taskRow}>
              <span style={s.taskCheck}>✓</span>
              <span style={{ color: subColor, fontSize: "0.9rem" }}>{t}</span>
            </div>
          ))}
          <p style={{ ...s.cardSub, color: subColor, textAlign: "right" }}>2 remaining</p>
        </div>
      </div>

      <div style={s.bottomRow}>
        <div style={{ ...s.calCard, background: cardBg }}>
          <div style={s.calHeader}>
            <span style={{ color: subColor, fontSize: "0.85rem" }}>◀</span>
            <span style={{ color: textColor, fontWeight: 700, fontSize: "0.9rem" }}>{monthNames[month]} {year}</span>
            <span style={{ color: subColor, fontSize: "0.85rem" }}>▶</span>
          </div>
          <div style={s.calGrid}>
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d => <div key={d} style={{ ...s.dayLabel, color: subColor }}>{d}</div>)}
            {days.map((d, i) => (
              <div key={i} style={{ ...s.dayCell, ...(d === today ? s.dayToday : {}), ...(d && d >= today - 5 && d < today ? s.dayStudied : {}), color: d === today ? "#fff" : textColor }}>
                {d || ""}
              </div>
            ))}
          </div>
        </div>
        <div style={{ ...s.timeCard, background: cardBg }}>
          <div style={s.clockEmoji}>⏰✨</div>
          <p style={{ color: subColor, fontSize: "0.8rem", textAlign: "center" }}>Total time studied today</p>
          <p style={s.timeVal}><span style={{ color: "#f5a623" }}>2h </span><span style={{ color: "#2d3561", fontWeight: 900, fontSize: "1.6rem" }}>15m</span></p>
        </div>
      </div>
    </div>
  );
}

const s = {
  wrap: { flex: 1, overflowY: "auto", padding: "1.5rem 1rem 0" },
  greeting: { fontSize: "1.6rem", fontWeight: 900, margin: "0 0 1.25rem", fontFamily: "'Nunito', sans-serif" },
  card: { borderRadius: "16px", padding: "1.1rem 1.2rem", marginBottom: "1rem", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", gap: "1rem" },
  cardText: { flex: 1 },
  cardTitle: { margin: "0 0 0.2rem", fontWeight: 800, fontSize: "1rem" },
  cardSub: { margin: 0, fontSize: "0.85rem" },
  robotEmoji: { fontSize: "2rem" },
  bookEmoji: { fontSize: "1.8rem" },
  progressBar: { height: "6px", background: "#e0e0e0", borderRadius: "3px", margin: "0.5rem 0 0.3rem", overflow: "hidden" },
  progressFill: { width: "30%", height: "100%", background: "linear-gradient(90deg, #a8c0f0, #f0c060)", borderRadius: "3px" },
  taskRow: { display: "flex", alignItems: "center", gap: "0.5rem", margin: "0.3rem 0" },
  taskCheck: { color: "#5b9bd5", fontWeight: "bold" },
  bottomRow: { display: "flex", gap: "1rem", marginBottom: "1rem" },
  calCard: { flex: 1.4, borderRadius: "16px", padding: "0.8rem", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" },
  calHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" },
  calGrid: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px" },
  dayLabel: { textAlign: "center", fontSize: "0.65rem", fontWeight: 600, padding: "2px 0" },
  dayCell: { textAlign: "center", fontSize: "0.7rem", padding: "4px 2px", borderRadius: "50%", cursor: "default" },
  dayToday: { background: "#f5a623", color: "#fff", fontWeight: 700 },
  dayStudied: { background: "#d0e8ff", borderRadius: "50%" },
  timeCard: { flex: 1, borderRadius: "16px", padding: "1rem 0.75rem", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" },
  clockEmoji: { fontSize: "2rem", marginBottom: "0.5rem" },
  timeVal: { margin: 0, textAlign: "center" },
};
