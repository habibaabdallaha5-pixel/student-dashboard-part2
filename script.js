// Student Dashboard, Part 2 - Features 1 and 2: theme, name and the task list.
// This is the version of script.js for the branch feature/tasks.

const THEME_KEY = "student-dashboard:theme";
const NAME_KEY = "student-dashboard:name";
const TASKS_KEY = "student-dashboard:tasks";

const themeButton = document.querySelector("#theme-toggle");
const greetingText = document.querySelector("#greeting");
const nameInput = document.querySelector("#name-input");
const saveNameButton = document.querySelector("#save-name");
const forgetNameButton = document.querySelector("#forget-name");
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskEmptyMessage = document.querySelector("#task-empty");

// The task list always lives in this variable.
let tasks = [];

// ---------------------------------------------------------------------------
// Storage helpers: every read and write of stored data goes through these two.
// ---------------------------------------------------------------------------

function loadJSON(key, fallback) {
  try {
    const rawValue = localStorage.getItem(key);
    return rawValue === null ? fallback : JSON.parse(rawValue);
  } catch (error) {
    console.warn("Could not read " + key + " from localStorage.", error);
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Could not save " + key + " to localStorage.", error);
  }
}

// The theme and the name are plain text, so they are read and written directly.
function readText(key, fallback) {
  try {
    const rawValue = localStorage.getItem(key);
    return rawValue === null ? fallback : rawValue;
  } catch (error) {
    console.warn("Could not read " + key + " from localStorage.", error);
    return fallback;
  }
}

function saveText(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn("Could not save " + key + " to localStorage.", error);
  }
}

function removeStored(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.warn("Could not remove " + key + " from localStorage.", error);
  }
}

// ---------------------------------------------------------------------------
// Feature 1: theme and name
// ---------------------------------------------------------------------------

function readSavedTheme() {
  const savedTheme = readText(THEME_KEY, "");
  return savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
}

function deviceTheme() {
  const devicePrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return devicePrefersDark ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "Switch to light" : "Switch to dark";
}

function toggleTheme() {
  const currentTheme = document.documentElement.dataset.theme;
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  saveText(THEME_KEY, nextTheme);
}

function readSavedName() {
  return readText(NAME_KEY, "");
}

function showGreeting(name) {
  greetingText.textContent = name === "" ? "Welcome, student!" : "Welcome back, " + name + "!";
}

function saveName() {
  const name = nameInput.value.trim();
  if (name === "") {
    return;
  }
  saveText(NAME_KEY, name);
  showGreeting(name);
  nameInput.value = "";
}

function forgetName() {
  if (readSavedName() === "") {
    return;
  }
  const confirmed = window.confirm("Forget your saved name?");
  if (!confirmed) {
    return;
  }
  removeStored(NAME_KEY);
  showGreeting("");
  nameInput.value = "";
}

// ---------------------------------------------------------------------------
// Feature 2: the task list
// ---------------------------------------------------------------------------

// A new task needs an id that no other task has, and the current time in
// milliseconds is a good start. If two tasks land in the same millisecond,
// the second one takes the next number.
function makeTaskId(currentTasks) {
  const timestamp = Date.now();
  const timestampIsTaken = currentTasks.some((task) => task.id === timestamp);
  return timestampIsTaken ? timestamp + 1 : timestamp;
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    return;
  }
  const newTask = { id: makeTaskId(tasks), text: text, done: false };
  tasks = [...tasks, newTask];
  saveJSON(TASKS_KEY, tasks);
  taskInput.value = "";
  renderTasks();
}

function toggleTask(taskId) {
  tasks = tasks.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task));
  saveJSON(TASKS_KEY, tasks);
  renderTasks();
}

function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveJSON(TASKS_KEY, tasks);
  renderTasks();
}

// ---------------------------------------------------------------------------
// Drawing the task list
// ---------------------------------------------------------------------------

function createTaskItem(task) {
  const item = document.createElement("li");
  item.className = "task-item";
  if (task.done) {
    item.classList.add("is-done");
  }

  const doneCheckbox = document.createElement("input");
  doneCheckbox.type = "checkbox";
  doneCheckbox.className = "task-checkbox";
  doneCheckbox.checked = task.done;
  doneCheckbox.setAttribute("aria-label", "Mark done: " + task.text);
  doneCheckbox.addEventListener("change", () => toggleTask(task.id));

  // The task text is always put on the page as plain text, never as HTML.
  const taskText = document.createElement("span");
  taskText.className = "task-text";
  taskText.textContent = task.text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "button button-delete";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => deleteTask(task.id));

  item.append(doneCheckbox, taskText, deleteButton);
  return item;
}

function renderTasks() {
  taskList.replaceChildren(...tasks.map(createTaskItem));

  if (tasks.length === 0) {
    taskEmptyMessage.textContent = "No tasks yet.";
    taskEmptyMessage.hidden = false;
  } else {
    taskEmptyMessage.hidden = true;
  }
}

// ---------------------------------------------------------------------------
// Starting the page
// ---------------------------------------------------------------------------

function startDashboard() {
  const savedTheme = readSavedTheme();
  applyTheme(savedTheme === null ? deviceTheme() : savedTheme);

  showGreeting(readSavedName());

  const savedTasks = loadJSON(TASKS_KEY, []);
  tasks = Array.isArray(savedTasks) ? savedTasks : [];
  renderTasks();

  themeButton.addEventListener("click", toggleTheme);
  saveNameButton.addEventListener("click", saveName);
  forgetNameButton.addEventListener("click", forgetName);
  nameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      saveName();
    }
  });

  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask();
  });
}

startDashboard();
