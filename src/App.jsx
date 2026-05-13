import { useState } from "react";
import SplashScreen from "./pages/SplashScreen";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import GoalSelection from "./pages/GoalSelection";
import SubjectSelection from "./pages/SubjectSelection";
import Home from "./pages/Home";
import AiChat from "./pages/AiChat";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";
import BottomNav from "./components/BottomNav";

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [user, setUser] = useState({ name: "Jane", email: "janebrown@gmail.com", goal: "", subjects: [] });
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [groqKey, setGroqKey] = useState(() => localStorage.getItem("thinkly_groq_key") || "");

  const saveGroqKey = (key) => {
    localStorage.setItem("thinkly_groq_key", key);
    setGroqKey(key);
  };

  const navigate = (s) => {
    setScreen(s);
    if (["home", "chat", "progress", "profile"].includes(s)) setActiveTab(s);
  };

  const showNav = ["home", "chat", "progress", "profile"].includes(screen);

  return (
    <div style={{ ...styles.app, ...(darkMode ? styles.darkBg : {}) }}>
      <div style={styles.phone}>
        {screen === "splash" && <SplashScreen onSwipe={() => navigate("signin")} />}
        {screen === "signin" && <SignIn onSignIn={() => navigate("goal")} onSignUp={() => navigate("signup")} user={user} setUser={setUser} />}
        {screen === "signup" && <SignUp onSignUp={() => navigate("goal")} onSignIn={() => navigate("signin")} user={user} setUser={setUser} />}
        {screen === "goal" && <GoalSelection onContinue={(goal) => { setUser(u => ({ ...u, goal })); navigate("subjects"); }} />}
        {screen === "subjects" && <SubjectSelection onContinue={(subjects) => { setUser(u => ({ ...u, subjects })); navigate("home"); }} />}
        {screen === "home" && <Home user={user} onAskAI={() => navigate("chat")} darkMode={darkMode} />}
        {screen === "chat" && <AiChat user={user} groqKey={groqKey} onSaveKey={saveGroqKey} darkMode={darkMode} />}
        {screen === "progress" && <Progress darkMode={darkMode} />}
        {screen === "profile" && <Profile user={user} setUser={setUser} darkMode={darkMode} setDarkMode={setDarkMode} onLogout={() => navigate("signin")} />}
        {showNav && <BottomNav active={activeTab} onNavigate={navigate} darkMode={darkMode} />}
      </div>
    </div>
  );
}

const styles = {
  app: { minHeight: "100vh", background: "#e8eaf0", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Nunito', 'Segoe UI', sans-serif" },
  darkBg: { background: "#1a1a2e" },
  phone: { width: "100%", maxWidth: "430px", minHeight: "100vh", background: "#fff", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" },
};
