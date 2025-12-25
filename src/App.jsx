import React, { useState, useEffect, useRef } from "react";

// ✅ Sentences pool
const sentences = [
  "React makes building UI fun and easy.",
  "Typing fast improves productivity.",
  "JavaScript is the language of the web.",
  "Practice coding every day for progress.",
  "Speed and accuracy both matter in typing."
];

export default function TypingGame() {
  const [text, setText] = useState("");
  const [currentSentence, setCurrentSentence] = useState("");
  const [timeLeft, setTimeLeft] = useState(60); // 1 minute
  const [isRunning, setIsRunning] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [leaderboard, setLeaderboard] = useState([]);
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  // 🔹 Start Game
  const startGame = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    const randomSentence =
      sentences[Math.floor(Math.random() * sentences.length)];

    setCurrentSentence(randomSentence);
    setText("");
    setTimeLeft(60);
    setWpm(0);
    setAccuracy(0);
    setIsRunning(true);
    inputRef.current?.focus();

    // 🔹 Timer logic (1 second interval)
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          endGame(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // 🔹 End Game (Auto or Manual)
  const endGame = (auto = false) => {
    if (!isRunning) return;

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setIsRunning(false);

    // 🔹 Calculate WPM (words per minute)
    const wordsTyped = text.trim().split(/\s+/).filter(Boolean).length;
    const calculatedWPM = Math.round((wordsTyped / (60 - timeLeft)) * 60);
    setWpm(calculatedWPM);

    // 🔹 Calculate Accuracy
    let correctChars = 0;
    for (let i = 0; i < text.length; i++) {
      if (text[i] === currentSentence[i]) correctChars++;
    }
    const acc = currentSentence.length
      ? ((correctChars / currentSentence.length) * 100).toFixed(2)
      : 0;
    setAccuracy(acc);

    // 🔹 Update Leaderboard (Top 5)
    const newScore = {
      wpm: calculatedWPM,
      accuracy: acc,
      date: new Date().toLocaleTimeString()
    };
    setLeaderboard((prev) =>
      [...prev, newScore].sort((a, b) => b.wpm - a.wpm).slice(0, 5)
    );
  };

  // 🔹 Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // 🔹 Badge Colors
  const rankColors = ["#FFD700", "#C0C0C0", "#CD7F32", "#0072ff", "#00c6ff"];

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.overlay}>
        <div style={styles.container}>
          <h1 style={styles.title}>⌨ Typing Speed Challenge</h1>
          <p style={styles.timer}>⏳ Time Left: {timeLeft}s</p>

          <div style={styles.sentenceBox}>
            {currentSentence || "👉 Press Start to Begin!"}
          </div>

          <textarea
            ref={inputRef}
            disabled={!isRunning}
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={styles.textarea}
            placeholder="Start typing here..."
          />

          <div style={styles.buttonGroup}>
            <button
              onClick={startGame}
              style={{ ...styles.button, background: "linear-gradient(45deg,#00c6ff,#0072ff)" }}
            >
              ▶ Start Game
            </button>
            <button
              onClick={endGame}
              style={{ ...styles.button, background: "linear-gradient(45deg,#ff416c,#ff4b2b)" }}
              disabled={!isRunning}
            >
              ⏹ End Game
            </button>
          </div>

          <div style={styles.resultBox}>
            <p>
              <strong>⚡ WPM:</strong> <span style={{ color: "#0072ff" }}>{wpm}</span>
            </p>
            <p>
              <strong>🎯 Accuracy:</strong> <span style={{ color: "#00c853" }}>{accuracy}%</span>
            </p>
          </div>

          <div style={styles.leaderboard}>
            <h2 style={styles.leaderboardTitle}>🏆 Leaderboard (Top 5)</h2>
            {leaderboard.length === 0 ? (
              <p style={{ color: "#777" }}>No scores yet. Play and set a record!</p>
            ) : (
              <ul style={styles.list}>
                {leaderboard.map((score, index) => (
                  <li key={index} style={styles.listItem}>
                    <span style={{ ...styles.rankBadge, background: rankColors[index] }}>
                      #{index + 1}
                    </span>{" "}
                    <b>{score.wpm} WPM</b> — {score.accuracy}% Acc{" "}
                    <em style={{ color: "#666" }}>({score.date})</em>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 🎨 Styles (Same as previous, ready for use)
const styles = {
  pageWrapper: {
    minHeight: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1950&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  overlay: {
    width: "100%",
    minHeight: "100vh",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  },
  container: {
    fontFamily: "Segoe UI, sans-serif",
    textAlign: "center",
    padding: "25px",
    maxWidth: "700px",
    width: "100%",
    background: "rgba(255, 255, 255, 0.95)",
    borderRadius: "16px",
    boxShadow: "0 6px 25px rgba(0,0,0,0.2)"
  },
  title: { fontSize: "32px", marginBottom: "10px", background: "linear-gradient(45deg, #0072ff, #00c6ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: "bold" },
  timer: { fontSize: "18px", marginBottom: "20px", color: "#444" },
  sentenceBox: { fontSize: "18px", margin: "20px 0", padding: "15px", background: "#fff", border: "1px solid #ddd", borderRadius: "10px", fontStyle: "italic", boxShadow: "inset 0 3px 6px rgba(0,0,0,0.05)" },
  textarea: { width: "100%", height: "120px", fontSize: "16px", padding: "12px", borderRadius: "10px", border: "1px solid #ccc", marginBottom: "15px", outline: "none", resize: "none", transition: "0.3s", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.08)" },
  buttonGroup: { marginBottom: "20px" },
  button: { margin: "8px", padding: "12px 24px", fontSize: "16px", border: "none", borderRadius: "30px", color: "white", cursor: "pointer", fontWeight: "bold", boxShadow: "0 4px 12px rgba(0,0,0,0.3)", transition: "all 0.2s" },
  resultBox: { marginTop: "20px", fontSize: "18px", background: "#fff", border: "1px solid #eee", borderRadius: "12px", padding: "12px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" },
  leaderboard: { marginTop: "30px", textAlign: "left", background: "#fff", padding: "15px", borderRadius: "12px", border: "1px solid #ddd", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" },
  leaderboardTitle: { fontSize: "22px", marginBottom: "12px", color: "#222", borderBottom: "2px solid #eee", paddingBottom: "5px" },
  list: { listStyle: "none", padding: 0, margin: 0 },
  listItem: { padding: "10px", fontSize: "16px", borderBottom: "1px solid #f0f0f0" },
  rankBadge: { display: "inline-block", color: "#fff", fontWeight: "bold", padding: "4px 10px", borderRadius: "20px", marginRight: "8px" }
};
