const $ = (selector) => document.querySelector(selector);
const API = "/api";

$("#today").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
});

$("#menuButton").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link =>
  link.addEventListener("click", () => $("#sidebar").classList.remove("open"))
);

async function request(url, options = {}) {
  const response = await fetch(API + url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

function renderTasks(tasks) {
  const list = $("#taskList");
  list.replaceChildren();
  if (!tasks.length) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No tasks yet. Add your first task above.";
    list.append(empty);
  }
  tasks.forEach(task => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("done");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", async () => {
      try {
        await request(`/tasks/${task.id}`, {
          method: "PATCH", body: JSON.stringify({ completed: checkbox.checked })
        });
        await loadDashboard();
      } catch (error) { alert(error.message); }
    });
    const span = document.createElement("span");
    span.textContent = task.title;
    label.append(checkbox, span);
    const remove = document.createElement("button");
    remove.className = "delete-task";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Delete task");
    remove.addEventListener("click", async () => {
      try {
        await request(`/tasks/${task.id}`, { method: "DELETE" });
        await loadDashboard();
      } catch (error) { alert(error.message); }
    });
    li.append(label, remove);
    list.append(li);
  });
}

function renderAttendance(data) {
  $("#attendanceValue").textContent = data.attendance + "%";
  $("#ringValue").textContent = data.attendance + "%";
  $("#attendanceBar").style.width = data.attendance + "%";
  $("#attendanceRing").style.background =
    `conic-gradient(#7569e8 0 ${data.attendance}%, #eeeff5 ${data.attendance}% 100%)`;
  $("#presentCount").textContent = `${data.attended} / ${data.totalClasses} classes`;
  $("#attended").value = data.attended;
  $("#total").value = data.totalClasses;
  $("#attendanceStatus").textContent = data.attendance >= 75 ? "You're on track!" : "Attendance needs attention";
}

async function loadDashboard() {
  const data = await request("/dashboard");
  renderAttendance(data);
  renderTasks(data.tasks);
  $("#pendingValue").textContent = String(data.pendingTasks).padStart(2, "0");
  $("#taskCount").textContent = `${data.tasks.length} tasks`;
}

$("#taskForm").addEventListener("submit", async event => {
  event.preventDefault();
  const input = $("#taskInput");
  const title = input.value.trim();
  if (!title) return;
  try {
    await request("/tasks", { method: "POST", body: JSON.stringify({ title }) });
    input.value = "";
    await loadDashboard();
  } catch (error) { alert(error.message); }
});

$("#attendanceForm").addEventListener("submit", async event => {
  event.preventDefault();
  const attended = Number($("#attended").value);
  const total = Number($("#total").value);
  try {
    const result = await request("/attendance", {
      method: "PUT", body: JSON.stringify({ attended, total })
    });
    $("#attendanceFeedback").textContent = `Attendance updated successfully: ${result.percentage}%.`;
    await loadDashboard();
  } catch (error) {
    $("#attendanceFeedback").textContent = error.message;
  }
});

$("#addNote").addEventListener("click", () => {
  alert("Notes upload and database storage will be added in the next development phase.");
});

loadDashboard().catch(error => {
  $("#taskList").innerHTML = '<li class="empty">Could not connect to the backend. Start the server and refresh.</li>';
  $("#attendanceFeedback").textContent = error.message;
});
