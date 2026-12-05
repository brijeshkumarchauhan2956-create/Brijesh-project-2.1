const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data", "db.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function readDB() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch {
    return { tasks: [
      { id: 1, title: "Revise linked lists", completed: false },
      { id: 2, title: "Complete HTML assignment", completed: false },
      { id: 3, title: "Practice C++ problems", completed: true }
    ], attendance: { attended: 41, total: 50 } };
  }
}
function writeDB(db) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
}

app.get("/api/health", (_req, res) => res.json({ status: "ok", project: "Smart Campus API" }));

app.get("/api/dashboard", (_req, res) => {
  const db = readDB();
  const completed = db.tasks.filter(t => t.completed).length;
  const attendance = db.attendance.total
    ? Math.round((db.attendance.attended / db.attendance.total) * 100) : 0;
  res.json({
    attendance,
    attended: db.attendance.attended,
    totalClasses: db.attendance.total,
    tasks: db.tasks,
    pendingTasks: db.tasks.length - completed,
    completedTasks: completed
  });
});

app.get("/api/tasks", (_req, res) => res.json(readDB().tasks));

app.post("/api/tasks", (req, res) => {
  const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
  if (!title) return res.status(400).json({ error: "Task title is required." });
  const db = readDB();
  const task = { id: Date.now(), title: title.slice(0, 120), completed: false };
  db.tasks.unshift(task);
  writeDB(db);
  res.status(201).json(task);
});

app.patch("/api/tasks/:id", (req, res) => {
  const db = readDB();
  const task = db.tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found." });
  task.completed = Boolean(req.body.completed);
  writeDB(db);
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const db = readDB();
  const before = db.tasks.length;
  db.tasks = db.tasks.filter(t => t.id !== Number(req.params.id));
  if (db.tasks.length === before) return res.status(404).json({ error: "Task not found." });
  writeDB(db);
  res.json({ success: true });
});

app.put("/api/attendance", (req, res) => {
  const attended = Number(req.body.attended);
  const total = Number(req.body.total);
  if (!Number.isInteger(attended) || !Number.isInteger(total) || total <= 0 || attended < 0 || attended > total) {
    return res.status(400).json({ error: "Enter valid whole numbers. Attended classes cannot exceed total classes." });
  }
  const db = readDB();
  db.attendance = { attended, total };
  writeDB(db);
  res.json({ ...db.attendance, percentage: Math.round(attended / total * 100) });
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, () => console.log(`Smart Campus running at http://localhost:${PORT}`));
