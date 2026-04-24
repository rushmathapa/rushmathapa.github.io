import { useState, useEffect } from "react";

const API_BASE = "http://localhost:8080/api";

const EXERCISE_TYPES = ["Running", "Cycling", "Swimming", "Weightlifting", "Yoga", "HIIT", "Walking", "Pilates", "CrossFit", "Boxing"];

const theme = {
  bg: "#0a0a0f",
  card: "#12121a",
  cardBorder: "#1e1e2e",
  accent: "#00e5a0",
  accentDim: "#00e5a022",
  accentMid: "#00e5a044",
  text: "#e8e8f0",
  muted: "#6b6b88",
  danger: "#ff4d6d",
  warning: "#ffd166",
  purple: "#a78bfa",
};

const styles = {
  app: {
    minHeight: "100vh",
    background: theme.bg,
    color: theme.text,
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    padding: "0",
  },
  header: {
    padding: "28px 40px 20px",
    borderBottom: `1px solid ${theme.cardBorder}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: `${theme.card}cc`,
    backdropFilter: "blur(10px)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    fontSize: "22px",
    fontWeight: "800",
    letterSpacing: "-0.5px",
    color: theme.accent,
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  nav: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  btn: (variant = "primary", size = "md") => ({
    padding: size === "sm" ? "8px 16px" : "12px 24px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: size === "sm" ? "13px" : "14px",
    transition: "all 0.2s",
    ...(variant === "primary" && {
      background: theme.accent,
      color: "#0a0a0f",
    }),
    ...(variant === "ghost" && {
      background: "transparent",
      color: theme.muted,
      border: `1px solid ${theme.cardBorder}`,
    }),
    ...(variant === "active" && {
      background: theme.accentDim,
      color: theme.accent,
      border: `1px solid ${theme.accent}44`,
    }),
    ...(variant === "danger" && {
      background: "#ff4d6d22",
      color: theme.danger,
      border: `1px solid #ff4d6d44`,
    }),
  }),
  main: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "40px 24px",
  },
  sectionTitle: {
    fontSize: "28px",
    fontWeight: "800",
    letterSpacing: "-0.5px",
    marginBottom: "6px",
  },
  sectionSub: {
    color: theme.muted,
    fontSize: "14px",
    marginBottom: "32px",
  },
  grid: (cols = 2) => ({
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, 1fr)`,
    gap: "16px",
  }),
  card: {
    background: theme.card,
    border: `1px solid ${theme.cardBorder}`,
    borderRadius: "16px",
    padding: "24px",
  },
  statCard: {
    background: theme.card,
    border: `1px solid ${theme.cardBorder}`,
    borderRadius: "16px",
    padding: "24px",
    position: "relative",
    overflow: "hidden",
  },
  statValue: {
    fontSize: "36px",
    fontWeight: "800",
    color: theme.accent,
    letterSpacing: "-1px",
  },
  statLabel: {
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: theme.muted,
    marginTop: "4px",
  },
  formGroup: {
    marginBottom: "18px",
  },
  label: {
    display: "block",
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: theme.muted,
    marginBottom: "8px",
    fontWeight: "600",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    background: "#0a0a0f",
    border: `1px solid ${theme.cardBorder}`,
    borderRadius: "10px",
    color: theme.text,
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  select: {
    width: "100%",
    padding: "12px 16px",
    background: "#0a0a0f",
    border: `1px solid ${theme.cardBorder}`,
    borderRadius: "10px",
    color: theme.text,
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    cursor: "pointer",
  },
  modal: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.75)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 200,
    backdropFilter: "blur(4px)",
  },
  modalBox: {
    background: theme.card,
    border: `1px solid ${theme.cardBorder}`,
    borderRadius: "20px",
    padding: "32px",
    width: "100%",
    maxWidth: "440px",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  progressBar: (pct, color = theme.accent) => ({
    height: "8px",
    background: theme.cardBorder,
    borderRadius: "99px",
    overflow: "hidden",
    marginTop: "10px",
  }),
  progressFill: (pct, color = theme.accent) => ({
    height: "100%",
    width: `${Math.min(pct, 100)}%`,
    background: pct >= 100 ? theme.accent : pct >= 70 ? theme.warning : theme.purple,
    borderRadius: "99px",
    transition: "width 0.6s cubic-bezier(0.16,1,0.3,1)",
  }),
  logItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 0",
    borderBottom: `1px solid ${theme.cardBorder}`,
  },
  badge: (color = theme.accent) => ({
    padding: "4px 10px",
    background: `${color}22`,
    color: color,
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "600",
  }),
  toastContainer: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    zIndex: 300,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  toast: (type = "success") => ({
    padding: "14px 20px",
    background: type === "success" ? "#00e5a0" : theme.danger,
    color: "#0a0a0f",
    borderRadius: "12px",
    fontWeight: "600",
    fontSize: "14px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    animation: "slideIn 0.3s ease",
  }),
};

// Toast Component
function Toast({ toasts }) {
  return (
    <div style={styles.toastContainer}>
      {toasts.map((t) => (
        <div key={t.id} style={styles.toast(t.type)}>
          {t.message}
        </div>
      ))}
    </div>
  );
}

// Progress Indicator
function GoalProgress({ goal, achieved }) {
  const pct = goal.targetDuration > 0 ? (achieved / goal.targetDuration) * 100 : 0;
  const remaining = Math.max(0, goal.targetDuration - achieved);
  return (
    <div style={{ marginBottom: "20px", padding: "16px", background: theme.accentDim, borderRadius: "12px", border: `1px solid ${theme.accent}33` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: "700", fontSize: "14px" }}>🎯 Goal: {goal.exerciseType}</span>
        <span style={styles.badge(pct >= 100 ? theme.accent : theme.purple)}>
          {pct >= 100 ? "✓ Achieved!" : `${remaining} min left`}
        </span>
      </div>
      <div style={{ color: theme.muted, fontSize: "12px", marginTop: "4px" }}>
        {achieved} / {goal.targetDuration} min · {goal.period}
      </div>
      <div style={styles.progressBar(pct)}>
        <div style={styles.progressFill(pct)} />
      </div>
      <div style={{ textAlign: "right", fontSize: "12px", color: theme.muted, marginTop: "6px" }}>{Math.round(pct)}%</div>
    </div>
  );
}

// Add Exercise Modal
function AddExerciseModal({ onClose, onSave, goals, achievements }) {
  const [form, setForm] = useState({ date: new Date().toISOString().slice(0, 10), duration: "", exerciseType: EXERCISE_TYPES[0], notes: "" });

  const matchingGoal = goals.find((g) => g.exerciseType === form.exerciseType);
  const achieved = matchingGoal ? (achievements[`${matchingGoal.exerciseType}_${matchingGoal.period}`] || 0) : 0;
  const remaining = matchingGoal ? Math.max(0, matchingGoal.targetDuration - achieved) : null;

  const submit = () => {
    if (!form.duration || isNaN(form.duration) || +form.duration <= 0) return;
    onSave({ ...form, duration: +form.duration });
  };

  return (
    <div style={styles.modal} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={styles.modalBox}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Log Exercise</h2>
          <button style={{ background: "none", border: "none", color: theme.muted, fontSize: "20px", cursor: "pointer" }} onClick={onClose}>✕</button>
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Date</label>
          <input type="date" style={styles.input} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Exercise Type</label>
          <select style={styles.select} value={form.exerciseType} onChange={(e) => setForm({ ...form, exerciseType: e.target.value })}>
            {EXERCISE_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Duration (minutes)</label>
          <input type="number" min="1" style={styles.input} placeholder="e.g. 45" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Notes (optional)</label>
          <input type="text" style={styles.input} placeholder="How did it go?" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>
        {matchingGoal && (
          <div style={{ margin: "16px 0", padding: "14px 16px", background: "#a78bfa22", borderRadius: "12px", border: "1px solid #a78bfa33" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", color: theme.purple }}>🎯 Active Goal: {matchingGoal.exerciseType}</div>
            <div style={{ fontSize: "13px", color: theme.muted, marginTop: "4px" }}>
              {achieved}/{matchingGoal.targetDuration} min done ·{" "}
              <strong style={{ color: remaining === 0 ? theme.accent : theme.warning }}>
                {remaining === 0 ? "Goal Achieved! 🎉" : `${remaining} min remaining`}
              </strong>
            </div>
          </div>
        )}
        <button style={{ ...styles.btn("primary"), width: "100%", marginTop: "8px" }} onClick={submit}>
          Save Exercise
        </button>
      </div>
    </div>
  );
}

// Goal Setting Modal
function GoalModal({ onClose, onSave, existingGoals }) {
  const [form, setForm] = useState({ exerciseType: EXERCISE_TYPES[0], targetDuration: "", period: "WEEKLY" });

  const submit = () => {
    if (!form.targetDuration || isNaN(form.targetDuration) || +form.targetDuration <= 0) return;
    onSave({ ...form, targetDuration: +form.targetDuration });
  };

  return (
    <div style={styles.modal} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={styles.modalBox}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Set Goal</h2>
          <button style={{ background: "none", border: "none", color: theme.muted, fontSize: "20px", cursor: "pointer" }} onClick={onClose}>✕</button>
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Exercise Type</label>
          <select style={styles.select} value={form.exerciseType} onChange={(e) => setForm({ ...form, exerciseType: e.target.value })}>
            {EXERCISE_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Target Duration (minutes)</label>
          <input type="number" min="1" style={styles.input} placeholder="e.g. 150" value={form.targetDuration} onChange={(e) => setForm({ ...form, targetDuration: e.target.value })} />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Period</label>
          <select style={styles.select} value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })}>
            <option value="WEEKLY">Weekly</option>
            <option value="MONTHLY">Monthly</option>
          </select>
        </div>

        {existingGoals.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <div style={styles.label}>Existing Goals</div>
            {existingGoals.map((g) => (
              <div key={g.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", background: "#0a0a0f", borderRadius: "8px", marginBottom: "8px", fontSize: "13px" }}>
                <span>{g.exerciseType}</span>
                <span style={{ color: theme.muted }}>{g.targetDuration}min · {g.period}</span>
              </div>
            ))}
          </div>
        )}

        <button style={{ ...styles.btn("primary"), width: "100%" }} onClick={submit}>Save Goal</button>
      </div>
    </div>
  );
}

// Totals View
function TotalsView({ period, logs }) {
  const now = new Date();
  const filtered = logs.filter((l) => {
    const d = new Date(l.date);
    if (period === "WEEKLY") {
      const weekAgo = new Date(now);
      weekAgo.setDate(now.getDate() - 7);
      return d >= weekAgo;
    } else {
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }
  });

  const totalMin = filtered.reduce((s, l) => s + l.duration, 0);
  const byType = filtered.reduce((acc, l) => { acc[l.exerciseType] = (acc[l.exerciseType] || 0) + l.duration; return acc; }, {});
  const types = Object.entries(byType).sort((a, b) => b[1] - a[1]);
  const maxVal = types[0]?.[1] || 1;

  return (
    <div>
      <div style={{ ...styles.grid(3), marginBottom: "24px" }}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalMin}</div>
          <div style={styles.statLabel}>Total Minutes</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{filtered.length}</div>
          <div style={styles.statLabel}>Sessions</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{types.length}</div>
          <div style={styles.statLabel}>Activity Types</div>
        </div>
      </div>
      {types.length > 0 ? (
        <div style={styles.card}>
          <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "20px", color: theme.muted, textTransform: "uppercase", letterSpacing: "1px" }}>By Activity</div>
          {types.map(([type, mins]) => (
            <div key={type} style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "6px" }}>
                <span style={{ fontWeight: "600" }}>{type}</span>
                <span style={{ color: theme.muted }}>{mins} min</span>
              </div>
              <div style={styles.progressBar()}>
                <div style={{ ...styles.progressFill((mins / maxVal) * 100), background: theme.accent }} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ ...styles.card, textAlign: "center", color: theme.muted, padding: "48px" }}>
          No exercise data for this {period === "WEEKLY" ? "week" : "month"}.
        </div>
      )}
    </div>
  );
}

// Main App
export default function App() {
  const [view, setView] = useState("dashboard");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [totalsMode, setTotalsMode] = useState(null);
  const [logs, setLogs] = useState([]);
  const [goals, setGoals] = useState([]);
  const [achievements, setAchievements] = useState({});
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch(`${API_BASE}/exercises`);
      const data = await res.json();
      setLogs(data);
    } catch {
      // Use mock data if API unavailable
      setLogs([
        { id: 1, date: new Date().toISOString().slice(0, 10), exerciseType: "Running", duration: 30, notes: "Morning run" },
        { id: 2, date: new Date().toISOString().slice(0, 10), exerciseType: "Yoga", duration: 45, notes: "Evening yoga" },
      ]);
    }
  };

  const fetchGoals = async () => {
    try {
      const res = await fetch(`${API_BASE}/goals`);
      const data = await res.json();
      setGoals(data);
      // Compute achievements per goal
      const ach = {};
      data.forEach((g) => {
        const key = `${g.exerciseType}_${g.period}`;
        ach[key] = 0;
      });
      setAchievements(ach);
    } catch {
      setGoals([]);
    }
  };

  useEffect(() => {
    fetchLogs();
    fetchGoals();
    // Compute achievements from logs + goals
  }, []);

  useEffect(() => {
    if (goals.length && logs.length) {
      const ach = {};
      const now = new Date();
      goals.forEach((g) => {
        const key = `${g.exerciseType}_${g.period}`;
        const relevant = logs.filter((l) => {
          if (l.exerciseType !== g.exerciseType) return false;
          const d = new Date(l.date);
          if (g.period === "WEEKLY") {
            const weekAgo = new Date(now);
            weekAgo.setDate(now.getDate() - 7);
            return d >= weekAgo;
          } else {
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
          }
        });
        ach[key] = relevant.reduce((s, l) => s + l.duration, 0);
      });
      setAchievements(ach);
    }
  }, [goals, logs]);

  const handleSaveExercise = async (data) => {
    try {
      await fetch(`${API_BASE}/exercises`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      // fallback - add locally
    }
    setLogs((prev) => [...prev, { ...data, id: Date.now() }]);
    setShowAddModal(false);
    addToast("Exercise logged! 💪");
  };

  const handleSaveGoal = async (data) => {
    try {
      await fetch(`${API_BASE}/goals`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {}
    setGoals((prev) => [...prev.filter((g) => !(g.exerciseType === data.exerciseType && g.period === data.period)), { ...data, id: Date.now() }]);
    setShowGoalModal(false);
    addToast("Goal saved! 🎯");
  };

  const recentLogs = [...logs].reverse().slice(0, 10);

  return (
    <div style={styles.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        input[type=date]::-webkit-calendar-picker-indicator { filter: invert(0.5); }
        @keyframes slideIn { from { opacity:0; transform: translateX(20px); } to { opacity:1; transform: translateX(0); } }
        button:hover { opacity: 0.85; transform: translateY(-1px); }
        button:active { transform: translateY(0); }
      `}</style>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <span>⚡</span>
          <span>FitTrack</span>
        </div>
        <nav style={styles.nav}>
          <button style={styles.btn(totalsMode === "WEEKLY" ? "active" : "ghost")} onClick={() => { setTotalsMode("WEEKLY"); setView("totals"); }}>
            Weekly
          </button>
          <button style={styles.btn(totalsMode === "MONTHLY" ? "active" : "ghost")} onClick={() => { setTotalsMode("MONTHLY"); setView("totals"); }}>
            Monthly
          </button>
          <button style={styles.btn("ghost")} onClick={() => { setView("dashboard"); setTotalsMode(null); }}>Dashboard</button>
          <button style={styles.btn("ghost")} onClick={() => setShowGoalModal(true)}>🎯 Goals</button>
          <button style={styles.btn("primary")} onClick={() => setShowAddModal(true)}>+ Log Exercise</button>
        </nav>
      </header>

      <main style={styles.main}>
        {view === "totals" && totalsMode ? (
          <>
            <div style={styles.sectionTitle}>{totalsMode === "WEEKLY" ? "Weekly" : "Monthly"} Totals</div>
            <div style={styles.sectionSub}>{totalsMode === "WEEKLY" ? "Last 7 days" : "This month"}</div>
            <TotalsView period={totalsMode} logs={logs} />
          </>
        ) : (
          <>
            <div style={styles.sectionTitle}>Dashboard</div>
            <div style={styles.sectionSub}>Keep moving. Every minute counts.</div>

            {/* Goals Progress */}
            {goals.length > 0 && (
              <div style={{ marginBottom: "32px" }}>
                <div style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: theme.muted, marginBottom: "14px" }}>Active Goals</div>
                <div style={styles.grid(goals.length === 1 ? 1 : 2)}>
                  {goals.map((g) => {
                    const key = `${g.exerciseType}_${g.period}`;
                    return <GoalProgress key={g.id} goal={g} achieved={achievements[key] || 0} />;
                  })}
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div style={{ ...styles.grid(4), marginBottom: "32px" }}>
              {[
                { label: "Today", value: logs.filter((l) => l.date === new Date().toISOString().slice(0, 10)).reduce((s, l) => s + l.duration, 0), unit: "min" },
                { label: "This Week", value: logs.filter((l) => new Date(l.date) >= new Date(Date.now() - 7 * 86400000)).reduce((s, l) => s + l.duration, 0), unit: "min" },
                { label: "Sessions", value: logs.length, unit: "total" },
                { label: "Goals Set", value: goals.length, unit: "active" },
              ].map((s) => (
                <div key={s.label} style={styles.statCard}>
                  <div style={styles.statValue}>{s.value}</div>
                  <div style={styles.statLabel}>{s.label} · {s.unit}</div>
                </div>
              ))}
            </div>

            {/* Recent Logs */}
            <div style={styles.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div style={{ fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: theme.muted }}>Recent Activity</div>
                <button style={styles.btn("primary", "sm")} onClick={() => setShowAddModal(true)}>+ Add</button>
              </div>
              {recentLogs.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px", color: theme.muted }}>
                  No activity yet. Start by logging your first exercise!
                </div>
              ) : (
                recentLogs.map((l) => (
                  <div key={l.id} style={styles.logItem}>
                    <div>
                      <div style={{ fontWeight: "600", fontSize: "15px" }}>{l.exerciseType}</div>
                      <div style={{ color: theme.muted, fontSize: "13px", marginTop: "2px" }}>{l.date}{l.notes ? ` · ${l.notes}` : ""}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={styles.badge()}>{l.duration} min</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </main>

      {showAddModal && (
        <AddExerciseModal
          onClose={() => setShowAddModal(false)}
          onSave={handleSaveExercise}
          goals={goals}
          achievements={achievements}
        />
      )}
      {showGoalModal && (
        <GoalModal
          onClose={() => setShowGoalModal(false)}
          onSave={handleSaveGoal}
          existingGoals={goals}
        />
      )}
      <Toast toasts={toasts} />
    </div>
  );
}
