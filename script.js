function addTask() {
  const input = document.getElementById("taskInput");
  const priority = document.getElementById("prioritySelect").value;
  const text = input.value.trim();
  if (!text || !priority) return;

  const task = document.createElement("div");
  task.className = "task " + priority;
  task.setAttribute("data-status", "todo");
  task.setAttribute("data-priority", priority);
  task.innerHTML = '<span style="color: #ef4444;">•</span> ' + text;
  task.onclick = () => cycleStatus(task);

  const container = document.getElementById("todo");
  insertByPriority(container, task, priority);

  input.value = "";
  document.getElementById("prioritySelect").selectedIndex = 0;
}

function insertByPriority(column, task, priority) {
  const priorities = { high: 3, medium: 2, low: 1 };
  const tasks = Array.from(column.querySelectorAll(".task"));
  const idx = tasks.findIndex(t => priorities[t.getAttribute("data-priority")] < priorities[priority]);
  if (idx === -1) {
    column.appendChild(task);
  } else {
    column.insertBefore(task, tasks[idx]);
  }
}

function cycleStatus(task) {
  const current = task.getAttribute("data-status");
  if (current === "done") return; // can't undo done

  task.remove();

  if (current === "todo") {
    task.setAttribute("data-status", "inProgress");
    task.querySelector("span").style.color = "#facc15";
    document.getElementById("inProgress").appendChild(task);
  } else if (current === "inProgress") {
    task.setAttribute("data-status", "done");
    task.querySelector("span").style.color = "#22c55e";
    task.onclick = null;
    document.getElementById("done").appendChild(task);
  }
}

function searchTasks() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const tasks = document.querySelectorAll(".task");

  tasks.forEach(task => {
    const text = task.textContent.toLowerCase();
    task.style.display = text.includes(search) ? "block" : "none";
  });
}