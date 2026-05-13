export default function SplashScreen({ onSwipe }) {
  return (
    <div style={s.wrap}>
      <div style={s.content}>
        <h1 style={s.title}>Hello Jane!</h1>
        <p style={s.sub}>Start learning now!</p>
        <div style={s.shapes}>
          <div style={{ ...s.shape, background: "#e8b4f8", borderRadius: "3px", width: 20, height: 20, transform: "rotate(45deg) translateX(-50%)", top: 20, left: "30%" }} />
          <div style={{ ...s.shape, background: "#e8b4f8", borderRadius: "50%", width: 18, height: 18, top: 30, right: "20%" }} />
          <div style={{ ...s.shape, background: "#d4a8f0", width: 16, height: 16, borderRadius: "3px", top: 90, right: "18%" }} />
        </div>
        <div style={s.illustration}>
          <div style={s.circle} />
          <div style={s.figureWrap}>
            <div style={s.head} />
            <div style={s.body} />
            <div style={s.book} />
          </div>
          <div style={s.redBox} />
        </div>
      </div>
      <div style={s.swipeArea} onClick={onSwipe}>
        <div style={s.swipeBtn}>↑</div>
        <span style={s.swipeText}>Swipe Up</span>
      </div>
    </div>
  );
}

const s = {
  wrap: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "3rem 2rem 0", position: "relative", overflow: "hidden" },
  content: { position: "relative" },
  title: { fontSize: "2.8rem", fontWeight: 900, color: "#2d3561", margin: "0 0 0.3rem", fontFamily: "'Nunito', sans-serif" },
  sub: { fontSize: "1.1rem", color: "#666", margin: 0 },
  shapes: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none" },
  shape: { position: "absolute" },
  illustration: { display: "flex", justifyContent: "center", alignItems: "flex-end", marginTop: "3rem", position: "relative", height: "260px" },
  circle: { position: "absolute", width: "180px", height: "180px", background: "#3d3d6b", borderRadius: "50%", bottom: "30px", left: "50%", transform: "translateX(-50%)" },
  figureWrap: { position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center" },
  head: { width: "45px", height: "45px", background: "#f5c5a3", borderRadius: "50%", marginBottom: "4px" },
  body: { width: "70px", height: "90px", background: "#5b9bd5", borderRadius: "8px 8px 0 0" },
  book: { width: "60px", height: "40px", background: "#e74c3c", borderRadius: "4px", position: "absolute", bottom: "60px", left: "50%", transform: "translateX(-10px) rotate(-10deg)" },
  redBox: { position: "absolute", width: "30px", height: "30px", background: "#e74c3c", borderRadius: "4px", bottom: "30px", left: "55%" },
  swipeArea: { background: "#c8e0f8", borderRadius: "50px 50px 0 0", padding: "1.2rem", display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", marginTop: "auto" },
  swipeBtn: { width: "44px", height: "44px", background: "#5b9bd5", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "1.3rem", fontWeight: "bold", marginBottom: "0.5rem" },
  swipeText: { fontWeight: 700, color: "#2d3561", fontSize: "1rem" },
};
