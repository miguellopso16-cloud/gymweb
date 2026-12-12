const STORAGE_KEY = "gymapp_state_v1";

const defaultState = {
  activeRoutineId: "rutina-1",
  routines: [
    {
      id: "rutina-1",
      name: "Día A · Torso",
      exercises: [
        { id: "e1", name: "Press banca", sets: 4, reps: 8, weight: 60, done: false },
        { id: "e2", name: "Remo con barra", sets: 4, reps: 10, weight: 50, done: false }
      ]
    },
    {
      id: "rutina-2",
      name: "Día B · Pierna",
      exercises: [
        { id: "e3", name: "Sentadilla", sets: 4, reps: 8, weight: 80, done: false }
      ]
    }
  ]
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.routines) || parsed.routines.length === 0) {
      return structuredClone(defaultState);
    }
    return parsed;
  } catch {
    return structuredClone(defaultState);
  }
}

let state = loadState();

const routineSelect = document.getElementById("routine-select");
const addRoutineBtn = document.getElementById("add-routine-btn");
const routineTitle = document.getElementById("routine-title");
const progressBadge = document.getElementById("progress-badge");
const exerciseList = document.getElementById("exercise-list");
const emptyState = document.getElementById("empty-state");
const exerciseForm = document.getElementById("exercise-form");

const timerDisplay = document.getElementById("timer-display");
const timerToggleBtn = document.getElementById("timer-toggle-btn");
const timerResetBtn = document.getElementById("timer-reset-btn");
const timerPreset = document.getElementById("timer-preset");

let remainingSeconds = Number(timerPreset.value);
let timerId = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getActiveRoutine() {
  return (
    state.routines.find((r) => r.id === state.activeRoutineId) || state.routines[0]
  );
}

function formatTime(totalSec) {
  const safe = Math.max(0, totalSec);
  const mins = String(Math.floor(safe / 60)).padStart(2, "0");
  const secs = String(safe % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function renderTimer() {
  timerDisplay.textContent = formatTime(remainingSeconds);
  timerToggleBtn.textContent = timerId ? "Pausar" : "Iniciar";
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

timerToggleBtn.addEventListener("click", () => {
  if (timerId) {
    stopTimer();
    renderTimer();
    return;
  }

  if (remainingSeconds <= 0) {
    remainingSeconds = Number(timerPreset.value);
  }

  timerId = setInterval(() => {
    remainingSeconds -= 1;
    if (remainingSeconds <= 0) {
      remainingSeconds = 0;
      stopTimer();
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    }
    renderTimer();
  }, 1000);

  renderTimer();
});

timerResetBtn.addEventListener("click", () => {
  stopTimer();
  remainingSeconds = Number(timerPreset.value);
  renderTimer();
});

timerPreset.addEventListener("change", () => {
  stopTimer();
  remainingSeconds = Number(timerPreset.value);
  renderTimer();
});

function renderRoutinesSelect() {
  routineSelect.innerHTML = "";
  state.routines.forEach((routine) => {
    const option = document.createElement("option");
    option.value = routine.id;
    option.textContent = routine.name;
    option.selected = routine.id === getActiveRoutine().id;
    routineSelect.appendChild(option);
  });
}

function renderExercises() {
  const routine = getActiveRoutine();
  state.activeRoutineId = routine.id;
  routineTitle.textContent = routine.name;

  const doneCount = routine.exercises.filter((e) => e.done).length;
  progressBadge.textContent = `${doneCount} / ${routine.exercises.length} hechos`;

  exerciseList.innerHTML = "";
  emptyState.style.display = routine.exercises.length === 0 ? "block" : "none";

  routine.exercises.forEach((ex) => {
    const li = document.createElement("li");
    li.className = `exercise-item ${ex.done ? "done" : ""}`;

    const mainDiv = document.createElement("div");
    mainDiv.className = "exercise-main";
    mainDiv.addEventListener("click", () => {
      ex.done = !ex.done;
      saveState();
      renderExercises();
    });

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "check-btn";
    checkBtn.setAttribute("aria-label", "Marcar ejercicio como completado");
    checkBtn.textContent = ex.done ? "✓" : "";

    const infoDiv = document.createElement("div");
    const titleSpan = document.createElement("span");
    titleSpan.className = "exercise-title";
    titleSpan.textContent = ex.name;

    const metaSpan = document.createElement("span");
    metaSpan.className = "exercise-meta";
    const weightText = ex.weight ? ` · ${ex.weight} kg` : "";
    metaSpan.textContent = `${ex.sets} series × ${ex.reps} reps${weightText}`;

    infoDiv.append(titleSpan, metaSpan);
    mainDiv.append(checkBtn, infoDiv);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.setAttribute("aria-label", "Eliminar ejercicio");
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      routine.exercises = routine.exercises.filter((item) => item.id !== ex.id);
      saveState();
      renderExercises();
    });

    li.append(mainDiv, delBtn);
    exerciseList.appendChild(li);
  });
}

routineSelect.addEventListener("change", () => {
  state.activeRoutineId = routineSelect.value;
  saveState();
  renderExercises();
});

addRoutineBtn.addEventListener("click", () => {
  const name = prompt("Nombre de la nueva rutina (ej. Día C · Pull):");
  if (!name || !name.trim()) return;

  const newRoutine = {
    id: `rutina-${Date.now()}`,
    name: name.trim(),
    exercises: []
  };

  state.routines.push(newRoutine);
  state.activeRoutineId = newRoutine.id;
  saveState();
  renderRoutinesSelect();
  renderExercises();
});

exerciseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameInput = document.getElementById("exercise-name");
  const setsInput = document.getElementById("exercise-sets");
  const repsInput = document.getElementById("exercise-reps");
  const weightInput = document.getElementById("exercise-weight");

  const name = nameInput.value.trim();
  const sets = Number(setsInput.value);
  const reps = Number(repsInput.value);
  const weight = weightInput.value ? Number(weightInput.value) : null;

  if (!name || sets < 1 || reps < 1) return;

  const routine = getActiveRoutine();
  routine.exercises.push({
    id: `ex-${Date.now()}`,
    name,
    sets,
    reps,
    weight,
    done: false
  });

  saveState();
  renderExercises();
  exerciseForm.reset();
  nameInput.focus();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

renderRoutinesSelect();
renderExercises();
renderTimer();