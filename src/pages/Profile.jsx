export default function Profile({ user, setUser, darkMode, setDarkMode, onLogout }) {
  const bg = darkMode ? "#3d4060" : "#fff";
  const textColor = darkMode ? "#eee" : "#2d3561";
  const cardBg = darkMode ? "#2d2d44" : "#fff";
  const subColor = darkMode ? "#aaa" : "#888";

  return (
    <div style={{ ...s.wrap, background: bg, paddingBottom: "80px" }}>
      <div style={{ ...s.header, borderColor: darkMode ? "#555" : "#eee" }}>
        <span style={{ color: textColor, fontSize: "1.2rem" }}>←</span>
        <h2 style={{ color: textColor, margin: 0, fontSize: "1.1rem" }}>Profile</h2>
        <div style={{ width: 24 }} />
      </div>

      <div style={s.avatarSection}>
        <div style={s.avatarCircle}>
          <div style={s.avatarInner}>👩</div>
        </div>
        <div style={s.nameRow}>
          <span style={{ ...s.name, color: textColor }}>{user.name || "Jane Brown"}</span>
          <span style={s.editIcon}>✏️</span>
        </div>
        <div style={s.emailBadge}>
          <span>✉️</span>
          <span style={{ color: subColor, fontSize: "0.85rem" }}>{user.email || "janebrown@gmail.com"}</span>
          <span style={s.editIcon}>✏️</span>
        </div>
      </div>

      <div style={{ padding: "0 1rem" }}>
        <div style={{ ...s.goalCard }}>
          <span style={{ fontSize: "1.5rem" }}>📝</span>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontWeight: 800, color: "#2d3561", fontSize: "1rem" }}>Learning Goals</p>
            <p style={{ margin: 0, color: "#888", fontSize: "0.85rem" }}>{user.goal ? `${user.goal.charAt(0).toUpperCase() + user.goal.slice(1).replace("_", " ")}` : "Improve my Math skills"}</p>
          </div>
          <span style={{ color: "#888" }}>✏️</span>
        </div>

        <div style={{ ...s.settingRow, background: cardBg, borderColor: darkMode ? "#555" : "#eee" }}>
          <span style={{ fontSize: "1.2rem" }}>🇺🇸</span>
          <span style={{ ...s.settingLabel, color: textColor }}>Language</span>
          <span style={{ color: subColor }}>›</span>
        </div>

        <div style={{ ...s.settingRow, background: cardBg, borderColor: darkMode ? "#555" : "#eee" }} onClick={() => setDarkMode(d => !d)}>
          <span style={{ fontSize: "1.2rem" }}>🌙</span>
          <span style={{ ...s.settingLabel, color: textColor }}>Dark Mode</span>
          <div style={{ ...s.toggle, background: darkMode ? "#5b9bd5" : "#ccc" }}>
            <div style={{ ...s.toggleDot, transform: darkMode ? "translateX(20px)" : "translateX(2px)" }} />
          </div>
        </div>

        <button style={s.logoutBtn} onClick={onLogout}>Log Out</button>
      </div>
    </div>
  );
}

const s = {
  wrap: { flex: 1, overflowY: "auto" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 1.2rem", borderBottom: "1px solid" },
  avatarSection: { display: "flex", flexDirection: "column", alignItems: "center", padding: "1.5rem 1rem 1rem" },
  avatarCircle: { width: "100px", height: "100px", background: "#e8d5f8", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.75rem" },
  avatarInner: { fontSize: "3rem" },
  nameRow: { display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" },
  name: { fontSize: "1.2rem", fontWeight: 800 },
  editIcon: { cursor: "pointer", fontSize: "0.9rem" },
  emailBadge: { display: "flex", alignItems: "center", gap: "0.5rem", background: "#c8e0f8", borderRadius: "20px", padding: "0.4rem 0.9rem" },
  goalCard: { display: "flex", alignItems: "center", gap: "0.75rem", background: "#fffbe8", borderRadius: "16px", padding: "1rem 1.2rem", marginBottom: "1rem", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" },
  settingRow: { display: "flex", alignItems: "center", gap: "0.75rem", border: "1px solid", borderRadius: "16px", padding: "1rem 1.2rem", marginBottom: "0.75rem", cursor: "pointer" },
  settingLabel: { flex: 1, fontWeight: 600, fontSize: "1rem" },
  toggle: { width: "44px", height: "24px", borderRadius: "12px", position: "relative", transition: "background 0.2s" },
  toggleDot: { position: "absolute", top: "2px", width: "20px", height: "20px", background: "#fff", borderRadius: "50%", transition: "transform 0.2s" },
  logoutBtn: { width: "100%", background: "#e74c3c", border: "none", borderRadius: "30px", padding: "1rem", fontSize: "1.1rem", fontWeight: 700, color: "#fff", cursor: "pointer", marginTop: "0.5rem" },
};
