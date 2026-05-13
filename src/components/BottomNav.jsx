export default function BottomNav({ active, onNavigate, darkMode }) {
  const bg = darkMode ? "#2d2d44" : "#fff";
  const textColor = darkMode ? "#aaa" : "#888";
  const activeColor = "#5b9bd5";

  const tabs = [
    { id: "home", label: "Home", emoji: "🏠" },
    { id: "chat", label: "AI Chat", emoji: "💬" },
    { id: "progress", label: "Progress", emoji: "📈" },
    { id: "profile", label: "Profile", emoji: "👤" },
  ];

  return (
    <div style={{ ...s.nav, background: bg, borderTopColor: darkMode ? "#444" : "#eee" }}>
      {tabs.map(t => (
        <div key={t.id} style={s.tab} onClick={() => onNavigate(t.id)}>
          <span style={{ fontSize: "1.4rem", filter: active === t.id ? "none" : "grayscale(0.5)" }}>{t.emoji}</span>
          <span style={{ ...s.label, color: active === t.id ? activeColor : textColor }}>{t.label}</span>
        </div>
      ))}
    </div>
  );
}

const s = {
  nav: { position: "absolute", bottom: 0, left: 0, right: 0, display: "flex", borderTop: "1px solid", padding: "0.5rem 0", zIndex: 100 },
  tab: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", cursor: "pointer", padding: "0.25rem 0" },
  label: { fontSize: "0.7rem", fontWeight: 600 },
};
