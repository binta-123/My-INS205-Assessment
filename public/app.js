const STORAGE_KEY = "ledger-tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const countOpen = document.getElementById("count-open");
const countDone = document.getElementById("count-done");
const clearDoneBtn = document.getElementById("clear-done");
const todayEl = document.getElementById("today");

let tasks = loadTasks();

todayEl.textContent = new Date().toLocaleDateString(undefined, {
  weekday: "short",
  month: "short",
  day: "numeric"
});

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";

  if (tasks.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";
    li.dataset.id = task.id;

    const check = document.createElement("div");
    check.className = "check";
    check.textContent = task.done ? "✓" : "";
    check.addEventListener("click", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;
    text.addEventListener("click", () => toggleTask(task.id));

    const remove = document.createElement("button");
    remove.className = "remove";
    remove.textContent = "✕";
    remove.type = "button";
    remove.addEventListener("click", () => removeTask(task.id));

    li.appendChild(check);
    li.appendChild(text);
    li.appendChild(remove);
    list.appendChild(li);
  });

  const openCount = tasks.filter((t) => !t.done).length;
  const doneCount = tasks.length - openCount;
  countOpen.textContent = `${openCount} open`;
  countDone.textContent = `${doneCount} done`;
}

function addTask(text) {
  tasks.unshift({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    text: text.trim(),
    done: false
  });
  saveTasks();
  render();
}

function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  saveTasks();
  render();
}

function removeTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function clearDone() {
  tasks = tasks.filter((t) => !t.done);
  saveTasks();
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  addTask(value);
  input.value = "";
  input.focus();
});

clearDoneBtn.addEventListener("click", clearDone);

render();
