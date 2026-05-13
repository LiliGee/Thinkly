import { useState, useRef, useEffect } from "react";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";

async function askGroq(apiKey, messages) {
  const res = await fetch(GROQ_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
    body: JSON.stringify({ model: MODEL, max_tokens: 800, messages }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "Groq API error");
  return data.choices[0].message.content;
}

const SYSTEM = `You are Thinkly, a friendly and smart student learning assistant. 
Give clear, engaging explanations with examples. Use emojis occasionally to keep it fun. 
Keep responses focused and educational. When asked to give a quiz, generate exactly 5 multiple choice questions in this JSON format:
{"quiz": [{"q": "question", "options": ["A", "B", "C", "D"], "answer": 0}]}
where answer is the index of the correct option.`;

export default function AiChat({ user, groqKey, onSaveKey, darkMode }) {
  const [messages, setMessages] = useState([{ role: "assistant", content: "Hello! How can I assist you today? 👋" }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [keyInput, setKeyInput] = useState("");
  const [showKeySetup, setShowKeySetup] = useState(!groqKey);
  const [quizData, setQuizData] = useState(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const bottomRef = useRef(null);

  const bg = darkMode ? "#1e1e30" : "#fff";
  const textColor = darkMode ? "#eee" : "#2d3561";
  const cardBg = darkMode ? "#2d2d44" : "#f8f8f8";
  const subColor = darkMode ? "#aaa" : "#888";

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const quickActions = ["Explain topic", "Give an example", "Simplify topic"];

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");
    const newMessages = [...messages, { role: "user", content: msg }];
    setMessages(newMessages);
    setLoading(true);
    try {
      const reply = await askGroq(groqKey, [
        { role: "system", content: SYSTEM },
        ...newMessages.map(m => ({ role: m.role, content: m.content })),
      ]);
      try {
        const parsed = JSON.parse(reply);
        if (parsed.quiz) { setQuizData(parsed.quiz); setQuizIndex(0); setQuizAnswers([]); setSelectedOption(null); setShowResult(false); }
        else setMessages(prev => [...prev, { role: "assistant", content: reply }]);
      } catch { setMessages(prev => [...prev, { role: "assistant", content: reply }]); }
    } catch (e) { setMessages(prev => [...prev, { role: "assistant", content: `Error: ${e.message}` }]); }
    setLoading(false);
  };

  const handleAnswer = (idx) => {
    setSelectedOption(idx);
    const correct = quizData[quizIndex].answer;
    setTimeout(() => {
      const newAnswers = [...quizAnswers, { selected: idx, correct }];
      setQuizAnswers(newAnswers);
      if (quizIndex + 1 >= quizData.length) setShowResult(true);
      else { setQuizIndex(i => i + 1); setSelectedOption(null); }
    }, 800);
  };

  if (showKeySetup) return (
    <div style={{ ...s.wrap, background: bg, justifyContent: "center", alignItems: "center" }}>
      <div style={{ padding: "2rem", width: "100%", maxWidth: "340px" }}>
        <h2 style={{ color: textColor, textAlign: "center", marginBottom: "0.5rem" }}>🔑 Groq API Key</h2>
        <p style={{ color: subColor, textAlign: "center", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
          Get your free key at <strong>console.groq.com</strong> → API Keys
        </p>
        <input style={{ ...s.keyInput, background: cardBg, color: textColor }} type="password" placeholder="gsk_..." value={keyInput} onChange={e => setKeyInput(e.target.value)} />
        <button style={s.keyBtn} onClick={() => { onSaveKey(keyInput.trim()); setShowKeySetup(false); }} disabled={!keyInput.trim()}>
          Start Learning →
        </button>
      </div>
    </div>
  );

  if (showResult) {
    const score = quizAnswers.filter(a => a.selected === a.correct).length;
    return (
      <div style={{ ...s.wrap, background: bg, justifyContent: "center", alignItems: "center", padding: "2rem" }}>
        <h2 style={{ color: textColor, textAlign: "center" }}>Quiz Result</h2>
        <div style={{ fontSize: "4rem", textAlign: "center", margin: "1rem 0" }}>🏆</div>
        <p style={{ fontSize: "1.8rem", fontWeight: 900, color: "#f5a623", textAlign: "center" }}>Score: {score} / {quizData.length}</p>
        <p style={{ color: subColor, textAlign: "center", marginBottom: "2rem" }}>
          {score >= 4 ? "Great job! You're almost there, keep it up for a perfect score!" : score >= 2 ? "Good effort! Keep practicing!" : "Keep studying, you'll get there!"}
        </p>
        <div style={{ display: "flex", gap: "1rem", width: "100%" }}>
          <button style={s.retryBtn} onClick={() => { setQuizIndex(0); setQuizAnswers([]); setSelectedOption(null); setShowResult(false); }}>↺ Retry</button>
          <button style={s.askBtn} onClick={() => { setQuizData(null); setShowResult(false); }}>✦ Ask AI</button>
        </div>
        <button style={s.homeBtn} onClick={() => { setQuizData(null); setShowResult(false); }}>🏠 Back to Home</button>
      </div>
    );
  }

  if (quizData) {
    const q = quizData[quizIndex];
    const progress = ((quizIndex + 1) / quizData.length) * 100;
    return (
      <div style={{ ...s.wrap, background: bg, padding: "1rem 1rem 6rem" }}>
        <div style={s.quizHeader}>
          <span style={{ cursor: "pointer", fontSize: "1.2rem", color: textColor }}>←</span>
          <h2 style={{ color: textColor, margin: 0, fontSize: "1.1rem" }}>AI Quiz</h2>
          <div style={s.avatar}>👤</div>
        </div>
        <div style={s.progressRow}>
          <span style={{ fontSize: "1.2rem" }}>☀️</span>
          <span style={{ color: subColor, fontSize: "0.85rem" }}>{quizIndex + 1}/{quizData.length}</span>
          <div style={s.progressBar}><div style={{ ...s.progressFill, width: `${progress}%` }} /></div>
          <span style={{ fontSize: "1.2rem" }}>❓</span>
        </div>
        <div style={{ ...s.qCard, background: cardBg }}>
          <p style={{ color: textColor, fontWeight: 600, fontSize: "1rem", margin: 0 }}>{q.q}</p>
        </div>
        {q.options.map((opt, i) => {
          let optStyle = s.option;
          if (selectedOption !== null) {
            if (i === q.answer) optStyle = { ...s.option, ...s.optionCorrect };
            else if (i === selectedOption) optStyle = { ...s.option, ...s.optionWrong };
          }
          return (
            <div key={i} style={optStyle} onClick={() => selectedOption === null && handleAnswer(i)}>
              <div style={{ ...s.radio, ...(i === q.answer && selectedOption !== null ? s.radioCorrect : i === selectedOption && selectedOption !== null ? s.radioWrong : {}) }}>
                {i === q.answer && selectedOption !== null ? "✓" : i === selectedOption && selectedOption !== null ? "✗" : ""}
              </div>
              <span style={{ color: textColor, fontSize: "0.95rem" }}>{opt}</span>
            </div>
          );
        })}
        <button style={s.nextBtn} onClick={() => { if (selectedOption !== null) { if (quizIndex + 1 >= quizData.length) setShowResult(true); else { setQuizIndex(i => i + 1); setSelectedOption(null); } } }}>
          Next
        </button>
      </div>
    );
  }

  return (
    <div style={{ ...s.wrap, background: bg }}>
      <div style={s.header}>
        <span style={{ color: textColor, fontSize: "1.2rem" }}>←</span>
        <h2 style={{ color: textColor, margin: 0, fontSize: "1.1rem" }}>Ask AI</h2>
        <div style={s.avatar}>👤</div>
      </div>
      <div style={s.messages}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: "0.75rem" }}>
            <div style={{ ...(m.role === "user" ? s.userBubble : s.aiBubble), maxWidth: "80%", ...(darkMode && m.role !== "user" ? { background: "#3d3d5c", color: "#eee" } : {}) }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && <div style={{ ...s.aiBubble, display: "inline-block" }}>...</div>}
        <div ref={bottomRef} />
      </div>
      <div style={{ ...s.quickRow, background: bg }}>
        {quickActions.map(a => (
          <button key={a} style={s.quickBtn} onClick={() => send(a)}>{a === "Explain topic" ? "⭐" : a === "Give an example" ? "✦" : "📖"} {a}</button>
        ))}
      </div>
      <div style={{ ...s.inputRow, background: bg }}>
        <input style={{ ...s.input, background: cardBg, color: textColor }} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Ask me anything..." />
        <button style={s.sendBtn} onClick={() => send()}>➤</button>
      </div>
    </div>
  );
}

const s = {
  wrap: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 1.2rem", borderBottom: "1px solid #eee" },
  avatar: { fontSize: "1.5rem" },
  messages: { flex: 1, overflowY: "auto", padding: "1rem" },
  aiBubble: { background: "#fff", border: "1px solid #eee", borderRadius: "16px 16px 16px 4px", padding: "0.75rem 1rem", color: "#333", fontSize: "0.9rem", lineHeight: 1.6, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" },
  userBubble: { background: "#c8d8f0", borderRadius: "16px 16px 4px 16px", padding: "0.75rem 1rem", color: "#2d3561", fontSize: "0.9rem", lineHeight: 1.6 },
  quickRow: { display: "flex", gap: "0.5rem", padding: "0.5rem 1rem", overflowX: "auto" },
  quickBtn: { whiteSpace: "nowrap", background: "#f5f5f5", border: "none", borderRadius: "20px", padding: "0.5rem 1rem", fontSize: "0.8rem", color: "#555", cursor: "pointer" },
  inputRow: { display: "flex", gap: "0.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #eee", paddingBottom: "80px" },
  input: { flex: 1, border: "none", borderRadius: "20px", padding: "0.65rem 1rem", fontSize: "0.9rem", outline: "none" },
  sendBtn: { background: "#5b9bd5", border: "none", borderRadius: "50%", width: "42px", height: "42px", color: "#fff", fontSize: "1rem", cursor: "pointer" },
  keyInput: { width: "100%", border: "1px solid #ddd", borderRadius: "10px", padding: "0.75rem", fontSize: "0.95rem", outline: "none", marginBottom: "1rem", boxSizing: "border-box" },
  keyBtn: { width: "100%", background: "#5b9bd5", color: "#fff", border: "none", borderRadius: "10px", padding: "0.75rem", fontSize: "1rem", fontWeight: 700, cursor: "pointer" },
  quizHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.5rem 0 1rem" },
  progressRow: { display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" },
  progressBar: { flex: 1, height: "8px", background: "#e0e0e0", borderRadius: "4px", overflow: "hidden" },
  progressFill: { height: "100%", background: "#5b9bd5", borderRadius: "4px", transition: "width 0.3s" },
  qCard: { borderRadius: "16px", padding: "1.25rem", marginBottom: "1rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  option: { display: "flex", alignItems: "center", gap: "0.75rem", background: "#f8f8f8", border: "1.5px solid #eee", borderRadius: "30px", padding: "0.75rem 1rem", marginBottom: "0.6rem", cursor: "pointer", transition: "all 0.2s" },
  optionCorrect: { border: "1.5px solid #27ae60", background: "#eafaf1" },
  optionWrong: { border: "1.5px solid #e74c3c", background: "#fdf0f0" },
  radio: { width: "24px", height: "24px", borderRadius: "50%", border: "2px solid #c8d8f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: "bold", flexShrink: 0 },
  radioCorrect: { background: "#27ae60", border: "2px solid #27ae60", color: "#fff" },
  radioWrong: { background: "#e74c3c", border: "2px solid #e74c3c", color: "#fff" },
  nextBtn: { width: "100%", background: "#c8e0f8", border: "none", borderRadius: "16px", padding: "1rem", fontSize: "1.1rem", fontWeight: 700, color: "#2d3561", cursor: "pointer", marginTop: "0.5rem" },
  retryBtn: { flex: 1, background: "#f0d0f8", border: "none", borderRadius: "16px", padding: "0.9rem", fontWeight: 700, color: "#7c3fa0", cursor: "pointer", fontSize: "1rem" },
  askBtn: { flex: 1, background: "#c8e8f8", border: "none", borderRadius: "16px", padding: "0.9rem", fontWeight: 700, color: "#2d6ea0", cursor: "pointer", fontSize: "1rem" },
  homeBtn: { width: "100%", background: "#f8f8f8", border: "none", borderRadius: "16px", padding: "0.9rem", fontWeight: 700, color: "#2d3561", cursor: "pointer", marginTop: "0.75rem", fontSize: "1rem" },
};
