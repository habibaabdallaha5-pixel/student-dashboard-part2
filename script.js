// Student Dashboard, Part 2 - Feature 1: theme and name.
// This is the version of script.js for the branch feature/theme-and-name.

const THEME_KEY = "student-dashboard:theme";
const NAME_KEY = "student-dashboard:name";
const TASKS_KEY = "student-dashboard:tasks";

const themeButton = document.querySelector("#theme-toggle");
const greetingText = document.querySelector("#greeting");
const nameInput = document.querySelector("#name-input");
const saveNameButton = document.querySelector("#save-name");
const forgetNameButton = document.querySelector("#forget-name");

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

function startDashboard() {
  const savedTheme = readSavedTheme();
  applyTheme(savedTheme === null ? deviceTheme() : savedTheme);

  showGreeting(readSavedName());

  themeButton.addEventListener("click", toggleTheme);
  saveNameButton.addEventListener("click", saveName);
  forgetNameButton.addEventListener("click", forgetName);
  nameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      saveName();
    }
  });
}

startDashboard();
