const STORAGE_KEY = "gymapp_seed_v1";

function makeSets(count, reps, weight) {
  return Array.from({ length: count }, (_, idx) => ({
    id: `s-${idx}-${Math.random().toString(36).slice(2, 7)}`,
    reps,
    weight,
    done: false
  }));
}

function buildInitialState() {
  // Ejercicios compartidos / reutilizados tal como en Seed.kt
  const pressMilitar = {
    key: "pressMilitar",
    name: "Press militar banco inclinado",
    group: "Hombro",
    notes: "",
    sets: [
      { id: "pm-1", reps: 12, weight: 16.0, done: false },
      { id: "pm-2", reps: 10, weight: 18.0, done: false },
      { id: "pm-3", reps: 8, weight: 20.0, done: false }
    ]
  };

  const poleaTrasNuca = {
    key: "poleaTrasNuca",
    name: "Polea tras nuca al 7 de altura",
    group: "Tríceps",
    notes: "",
    sets: [
      { id: "ptn-1", reps: 12, weight: 13.5, done: false },
      { id: "ptn-2", reps: 8, weight: 15.8, done: false },
      { id: "ptn-3", reps: 8, weight: 15.8, done: false }
    ]
  };

  const facePull = {
    key: "facePull",
    name: "Face pull (altura 15)",
    group: "Espalda",
    notes: "",
    sets: makeSets(3, 10, 20.3)
  };

  const armCurl = {
    key: "armCurl",
    name: "Arm curl (máquina)",
    group: "Bíceps",
    notes: "",
    sets: makeSets(3, 10, 23.0)
  };

  const bicepsPolea = {
    key: "bicepsPolea",
    name: "Bíceps en doble polea",
    group: "Bíceps",
    notes: "",
    sets: makeSets(3, 8, 9.0)
  };

  const martillo = {
    key: "martillo",
    name: "Curl martillo (mancuernas)",
    group: "Bíceps",
    notes: "",
    sets: makeSets(3, 10, 8.0)
  };

  const day1Exercises = [
    {
      key: "pressPlano",
      name: "Press en banco plano",
      group: "Pecho",
      notes: "",
      sets: makeSets(3, 10, 16.0)
    },
    {
      key: "pressInclinado",
      name: "Press en banco inclinado",
      group: "Pecho",
      notes: "",
      sets: makeSets(3, 12, 14.0)
    },
    {
      key: "crucePoleas18",
      name: "Cruce de poleas al 18 de altura",
      group: "Pecho",
      notes: "",
      sets: [
        { id: "cp18-1", reps: 10, weight: 6.8, done: false },
        { id: "cp18-2", reps: 10, weight: 6.8, done: false },
        { id: "cp18-3", reps: 10, weight: 9.0, done: false }
      ]
    },
    {
      key: "crucePoleas2",
      name: "Cruce de poleas al 2 de altura",
      group: "Pecho",
      notes: "",
      sets: makeSets(3, 10, 4.5)
    },
    {
      key: "polea18",
      name: "Polea al 18 de altura (tríceps)",
      group: "Tríceps",
      notes: "",
      sets: [
        { id: "p18-1", reps: 12, weight: 20.3, done: false },
        { id: "p18-2", reps: 10, weight: 22.5, done: false },
        { id: "p18-3", reps: 10, weight: 22.5, done: false }
      ]
    },
    poleaTrasNuca,
    {
      key: "seatedTriceps",
      name: "Seated triceps press (alternativa)",
      group: "Tríceps",
      notes: "",
      sets: makeSets(3, 10, 45.0)
    },
    {
      key: "elevLateral",
      name: "Elevación lateral en polea altura 7",
      group: "Hombro",
      notes: "",
      sets: [
        { id: "el-1", reps: 12, weight: 4.5, done: false },
        { id: "el-2", reps: 12, weight: 4.5, done: false },
        { id: "el-3", reps: 8, weight: 6.8, done: false }
      ]
    },
    pressMilitar,
    {
      key: "shoulderPress",
      name: "Shoulder press (alternativa)",
      group: "Hombro",
      notes: "",
      sets: makeSets(3, 10, 27.0)
    }
  ];

  const day2Exercises = [
    {
      key: "jalon",
      name: "Jalón al pecho",
      group: "Espalda",
      notes: "",
      sets: makeSets(3, 10, 45.0)
    },
    {
      key: "remoUni",
      name: "Remo horizontal unilateral",
      group: "Espalda",
      notes: "+ el rulo",
      sets: makeSets(3, 10, 39.0)
    },
    {
      key: "remoJunto",
      name: "Remo horizontal junto",
      group: "Espalda",
      notes: "",
      sets: makeSets(3, 10, 52.0)
    },
    {
      key: "tirada",
      name: "Tirada vertical",
      group: "Espalda",
      notes: "",
      sets: [
        { id: "tv-1", reps: 12, weight: 70.0, done: false },
        { id: "tv-2", reps: 10, weight: 80.0, done: false },
        { id: "tv-3", reps: 10, weight: 80.0, done: false }
      ]
    },
    {
      key: "rearDelt",
      name: "Rear delt",
      group: "Espalda",
      notes: "",
      sets: makeSets(3, 10, 52.0)
    },
    facePull,
    armCurl,
    bicepsPolea,
    martillo,
    {
      key: "curlBanco",
      name: "Curl bíceps (mancuernas, banco al 3)",
      group: "Bíceps",
      notes: "",
      sets: makeSets(3, 10, 12.0)
    }
  ];

  const day3Exercises = [
    {
      key: "aduccion",
      name: "Aducción",
      group: "Pierna",
      notes: "",
      sets: makeSets(3, 12, 55.4)
    },
    {
      key: "abduccion",
      name: "Abducción",
      group: "Pierna",
      notes: "",
      sets: makeSets(3, 10, 59.0)
    },
    {
      key: "curlPierna",
      name: "Curl de pierna",
      group: "Pierna",
      notes: "",
      sets: makeSets(3, 8, 61.3)
    },
    {
      key: "pressPierna",
      name: "Press de pierna",
      group: "Pierna",
      notes: "",
      sets: makeSets(3, 10, 83.6)
    },
    {
      key: "curlProno",
      name: "Curl de pierna prono (tumbado boca abajo)",
      group: "Pierna",
      notes: "",
      sets: makeSets(3, 10, 50.0)
    },
    {
      key: "extensionPiernas",
      name: "Extensión de piernas",
      group: "Pierna",
      notes: "",
      sets: makeSets(3, 10, 59.0)
    },
    {
      key: "maquinaAbdominales",
      name: "Máquina abdominales",
      group: "Abdominales",
      notes: "",
      sets: makeSets(3, 10, 64.0)
    }
  ];

  const day4Exercises = [
    pressMilitar,
    {
      key: "elevLateralD4",
      name: "Elevación lateral en polea altura 7",
      group: "Hombro",
      notes: "",
      sets: [
        { id: "eld4-1", reps: 12, weight: 4.5, done: false },
        { id: "eld4-2", reps: 12, weight: 4.5, done: false },
        { id: "eld4-3", reps: 8, weight: 6.8, done: false }
      ]
    },
    facePull,
    {
      key: "tricepsPolea",
      name: "Tríceps (polea)",
      group: "Tríceps",
      notes: "",
      sets: [
        { id: "tp-1", reps: 8, weight: 6.8, done: false },
        { id: "tp-2", reps: 8, weight: 6.8, done: false },
        { id: "tp-3", reps: 8, weight: 4.5, done: false }
      ]
    },
    poleaTrasNuca,
    bicepsPolea,
    armCurl,
    martillo
  ];

  return {
    activeDayId: "dia-1",
    days: [
      {
        id: "dia-1",
        short: "Día 1",
        name: "Día 1 · Pecho, hombro, tríceps",
        focus: "Pecho, hombro, tríceps",
        exercises: day1Exercises
      },
      {
        id: "dia-2",
        short: "Día 2",
        name: "Día 2 · Espalda, bíceps",
        focus: "Espalda, bíceps",
        exercises: day2Exercises
      },
      {
        id: "dia-3",
        short: "Día 3",
        name: "Día 3 · Pierna",
        focus: "Pierna y abdominales",
        exercises: day3Exercises
      },
      {
        id: "dia-4",
        short: "Día 4",
        name: "Día 4 · Brazo",
        focus: "Brazo",
        exercises: day4Exercises
      }
    ]
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildInitialState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.days) || parsed.days.length === 0) {
      return buildInitialState();
    }
    return parsed;
  } catch {
    return buildInitialState();
  }
}

let state = loadState();

const daysBar = document.getElementById("days-bar");
const editFocusBtn = document.getElementById("edit-focus-btn");
const dayTitle = document.getElementById("day-title");
const dayFocus = document.getElementById("day-focus");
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

function getActiveDay() {
  return state.days.find((d) => d.id === state.activeDayId) || state.days[0];
}

function isExerciseDone(ex) {
  return Array.isArray(ex.sets) && ex.sets.length > 0 && ex.sets.every((s) => s.done);
}

function summarizeSets(sets) {
  if (!sets || sets.length === 0) return "";
  const groups = [];
  for (const s of sets) {
    const last = groups[groups.length - 1];
    if (last && last.reps === s.reps && last.weight === s.weight) {
      last.count += 1;
    } else {
      groups.push({ count: 1, reps: s.reps, weight: s.weight });
    }
  }
  return groups
    .map((g) => `${g.count}×${g.reps}${g.weight > 0 ? ` @ ${g.weight} kg` : ""}`)
    .join(" + ");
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

function renderDaysBar() {
  const activeDay = getActiveDay();
  daysBar.innerHTML = "";

  state.days.forEach((day) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `day-pill ${day.id === activeDay.id ? "active" : ""}`;
    btn.textContent = day.short;
    btn.addEventListener("click", () => {
      state.activeDayId = day.id;
      saveState();
      renderDaysBar();
      renderExercises();
    });
    daysBar.appendChild(btn);
  });
}

function renderExercises() {
  const day = getActiveDay();
  state.activeDayId = day.id;
  dayTitle.textContent = day.name;
  dayFocus.textContent = day.focus;

  const doneCount = day.exercises.filter((e) => isExerciseDone(e)).length;
  progressBadge.textContent = `${doneCount} / ${day.exercises.length} hechos`;

  exerciseList.innerHTML = "";
  emptyState.style.display = day.exercises.length === 0 ? "block" : "none";

  day.exercises.forEach((ex, exIdx) => {
    const allDone = isExerciseDone(ex);
    const li = document.createElement("li");
    li.className = `exercise-item ${allDone ? "done" : ""}`;
    li.style.flexDirection = "column";
    li.style.alignItems = "stretch";

    const topRow = document.createElement("div");
    topRow.style.display = "flex";
    topRow.style.justifyContent = "space-between";
    topRow.style.alignItems = "center";
    topRow.style.gap = "10px";

    const mainDiv = document.createElement("div");
    mainDiv.className = "exercise-main";
    mainDiv.addEventListener("click", () => {
      const targetState = !allDone;
      ex.sets.forEach((s) => {
        s.done = targetState;
      });
      saveState();
      renderExercises();
    });

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "check-btn";
    checkBtn.setAttribute("aria-label", "Marcar todas las series");
    checkBtn.textContent = allDone ? "✓" : "";

    const infoDiv = document.createElement("div");
    const titleSpan = document.createElement("span");
    titleSpan.className = "exercise-title";
    titleSpan.textContent = ex.name;

    const metaSpan = document.createElement("span");
    metaSpan.className = "exercise-meta";
    const notePart = ex.notes ? ` · ${ex.notes}` : "";
    metaSpan.textContent = `${ex.group} · ${summarizeSets(ex.sets)}${notePart}`;

    infoDiv.append(titleSpan, metaSpan);
    mainDiv.append(checkBtn, infoDiv);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.setAttribute("aria-label", "Eliminar ejercicio");
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      day.exercises.splice(exIdx, 1);
      saveState();
      renderExercises();
    });

    topRow.append(mainDiv, delBtn);

    const setsWrap = document.createElement("div");
    setsWrap.style.display = "flex";
    setsWrap.style.flexWrap = "wrap";
    setsWrap.style.gap = "6px";
    setsWrap.style.marginTop = "10px";

    ex.sets.forEach((s, idx) => {
      const sBtn = document.createElement("button");
      sBtn.type = "button";
      sBtn.textContent = `S${idx + 1}: ${s.reps}r · ${s.weight}kg`;
      sBtn.style.padding = "6px 10px";
      sBtn.style.fontSize = "0.8rem";
      sBtn.style.borderRadius = "999px";
      sBtn.style.background = s.done ? "var(--accent)" : "var(--surface-2)";
      sBtn.style.color = s.done ? "var(--accent-text)" : "var(--text)";
      sBtn.addEventListener("click", () => {
        s.done = !s.done;
        saveState();
        renderExercises();
      });
      setsWrap.appendChild(sBtn);
    });

    li.append(topRow, setsWrap);
    exerciseList.appendChild(li);
  });
}

editFocusBtn.addEventListener("click", () => {
  const day = getActiveDay();
  const nextFocus = prompt(`Descripción para ${day.name}:`, day.focus);
  if (nextFocus && nextFocus.trim()) {
    day.focus = nextFocus.trim();
    saveState();
    renderExercises();
  }
});

exerciseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameInput = document.getElementById("exercise-name");
  const setsInput = document.getElementById("exercise-sets");
  const repsInput = document.getElementById("exercise-reps");
  const weightInput = document.getElementById("exercise-weight");

  const name = nameInput.value.trim();
  const setsCount = Number(setsInput.value);
  const reps = Number(repsInput.value);
  const weight = weightInput.value ? Number(weightInput.value) : 0;

  if (!name || setsCount < 1 || reps < 1) return;

  const day = getActiveDay();
  day.exercises.push({
    key: `ex-${Date.now()}`,
    name,
    group: day.focus,
    notes: "",
    sets: makeSets(setsCount, reps, weight)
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

renderDaysBar();
renderExercises();
renderTimer();