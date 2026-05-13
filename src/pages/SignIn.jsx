import { useState } from "react";

export default function SignIn({ onSignIn, onSignUp, user, setUser }) {
  const [name, setName] = useState(user.name || "");
  const [pass, setPass] = useState("password123");

  return (
    <div style={s.wrap}>
      <h1 style={s.title}>Thinkly</h1>
      <p style={s.sub}>Smart help, when you need it.</p>
      <div style={s.illustration}>
        <div style={s.purpleCircle} />
        <div style={s.figRow}>
          <div style={s.fig}>
            <div style={s.head} /><div style={s.body1} />
          </div>
          <div style={s.fig}>
            <div style={s.head2} /><div style={s.body2} />
          </div>
        </div>
      </div>
      <div style={s.form}>
        <div style={s.inputRow}>
          <span style={s.icon}>👤</span>
          <input style={s.input} value={name} onChange={e => { setName(e.target.value); setUser(u => ({ ...u, name: e.target.value })); }} placeholder="Jane Brown" />
        </div>
        <div style={s.inputRow}>
          <span style={s.icon}>🔒</span>
          <input style={s.input} type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" />
        </div>
        <p style={s.forgot}>Forgot your password?</p>
        <button style={s.btn} onClick={onSignIn}>Sign In →</button>
        <p style={s.bottom}>Don't you have an account yet? <span style={s.link} onClick={onSignUp}>Sign Up</span></p>
      </div>
    </div>
  );
}

const s = {
  wrap: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "2.5rem 2rem", background: "#fff" },
  title: { fontSize: "2.2rem", fontWeight: 900, color: "#2d3561", margin: "0 0 0.3rem", fontFamily: "'Nunito', sans-serif" },
  sub: { color: "#888", margin: "0 0 1.5rem", fontSize: "1rem" },
  illustration: { position: "relative", width: "200px", height: "180px", marginBottom: "1.5rem" },
  purpleCircle: { position: "absolute", width: "180px", height: "180px", background: "#e8d5f8", borderRadius: "50%", top: 0, left: "50%", transform: "translateX(-50%)" },
  figRow: { position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", display: "flex", gap: "1rem", alignItems: "flex-end" },
  fig: { display: "flex", flexDirection: "column", alignItems: "center" },
  head: { width: "35px", height: "35px", background: "#f5c5a3", borderRadius: "50%" },
  body1: { width: "50px", height: "60px", background: "#5b9bd5", borderRadius: "6px 6px 0 0" },
  head2: { width: "35px", height: "35px", background: "#f5c5a3", borderRadius: "50%" },
  body2: { width: "50px", height: "60px", background: "#2d3561", borderRadius: "6px 6px 0 0" },
  form: { width: "100%", maxWidth: "360px" },
  inputRow: { display: "flex", alignItems: "center", background: "#f5f5f5", borderRadius: "30px", padding: "0.75rem 1.2rem", marginBottom: "1rem", gap: "0.75rem" },
  icon: { fontSize: "1.1rem" },
  input: { border: "none", background: "transparent", outline: "none", fontSize: "1rem", flex: 1, color: "#333" },
  forgot: { textAlign: "right", color: "#5b9bd5", fontSize: "0.85rem", margin: "0 0 1.5rem", cursor: "pointer" },
  btn: { width: "100%", background: "#c8e0f8", border: "none", borderRadius: "30px", padding: "1rem", fontSize: "1.1rem", fontWeight: 700, color: "#2d3561", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" },
  bottom: { textAlign: "center", color: "#888", fontSize: "0.85rem", marginTop: "1.5rem" },
  link: { color: "#e74c3c", fontWeight: 700, cursor: "pointer" },
};
