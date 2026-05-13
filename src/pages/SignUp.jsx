import { useState } from "react";

export default function SignUp({ onSignUp, onSignIn, user, setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const handle = () => {
    setUser(u => ({ ...u, name: name || "Jane", email: email || "janebrown@gmail.com" }));
    onSignUp();
  };

  return (
    <div style={s.wrap}>
      <h1 style={s.title}>Welcome to<br />Thinkly!</h1>
      <p style={s.sub}>Create Account</p>
      <div style={s.form}>
        <div style={s.inputRow}><span style={s.icon}>👤</span><input style={s.input} value={name} onChange={e => setName(e.target.value)} placeholder="Name Surname" /></div>
        <div style={s.inputRow}><span style={s.icon}>✉️</span><input style={s.input} value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" /></div>
        <div style={s.inputRow}><span style={s.icon}>🔒</span><input style={s.input} type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="Password" /></div>
        <div style={s.inputRow}><span style={s.icon}>🔒</span><input style={s.input} type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Confirm Password" /></div>
        <button style={s.btnPrimary} onClick={handle}>Sign Up</button>
        <p style={s.orText}>OR<br /><span style={s.orSub}>If you already have an account</span></p>
        <button style={s.btnSecondary} onClick={onSignIn}>Sign In</button>
      </div>
    </div>
  );
}

const s = {
  wrap: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "3rem 2rem", background: "#fff" },
  title: { fontSize: "2.4rem", fontWeight: 900, color: "#2d3561", margin: "0 0 0.5rem", textAlign: "center", lineHeight: 1.2, fontFamily: "'Nunito', sans-serif" },
  sub: { color: "#5b9bd5", fontWeight: 600, fontSize: "1.1rem", margin: "0 0 2rem" },
  form: { width: "100%", maxWidth: "360px" },
  inputRow: { display: "flex", alignItems: "center", background: "#f5f5f5", borderRadius: "30px", padding: "0.75rem 1.2rem", marginBottom: "1rem", gap: "0.75rem" },
  icon: { fontSize: "1.1rem" },
  input: { border: "none", background: "transparent", outline: "none", fontSize: "1rem", flex: 1, color: "#333" },
  btnPrimary: { width: "100%", background: "linear-gradient(135deg, #d4a8f0, #a8c8f0)", border: "none", borderRadius: "30px", padding: "1rem", fontSize: "1.1rem", fontWeight: 700, color: "#2d3561", cursor: "pointer", marginTop: "0.5rem" },
  orText: { textAlign: "center", color: "#aaa", fontSize: "0.9rem", margin: "1rem 0 0.5rem", lineHeight: 1.4 },
  orSub: { fontSize: "0.8rem", textDecoration: "underline", color: "#888" },
  btnSecondary: { width: "100%", background: "#c8e0f8", border: "none", borderRadius: "30px", padding: "1rem", fontSize: "1.1rem", fontWeight: 700, color: "#2d3561", cursor: "pointer" },
};
