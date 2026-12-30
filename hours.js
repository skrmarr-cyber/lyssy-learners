(function () {
  const KEY = "lyssy.hours";
  const STATES = ["QLD", "NSW", "VIC", "SA", "WA", "TAS", "NT", "ACT"];
  const data = window.LYSSY_HOURS_DATA || { lastChecked: "", unofficialNote: "", nightNote: "", states: {} };

  const screen = document.getElementById("screen-hours");
  const stateLabel = document.getElementById("hours-state");
  const lede = document.getElementById("hours-lede");
  const note = document.getElementById("hours-note");
  const progress = document.getElementById("hours-progress");
  const form = document.getElementById("hours-form");
  const formTitle = document.getElementById("hours-form-title");
  const dateInput = document.getElementById("hours-date");
  const hoursInput = document.getElementById("hours-hours");
  const minutesInput = document.getElementById("hours-minutes");
  const noteInput = document.getElementById("hours-drive-note");
  const dayBtn = document.getElementById("hours-day");
  const nightBtn = document.getElementById("hours-night");
  const saveBtn = document.getElementById("hours-save");
  const cancelBtn = document.getElementById("hours-cancel");
  const saveMsg = document.getElementById("hours-save-msg");
  const list = document.getElementById("hours-list");
  const checked = document.getElementById("hours-checked");
  const unofficial = document.getElementById("hours-unofficial");
  const sources = document.getElementById("hours-sources");
  const stateSelect = document.getElementById("state-select");

  if (!screen || !form || !list) {
    return;
  }

  let editingId = "";
  let pendingRemoveId = "";
  let when = "day";
  let memoryDrives = null;

  function readStore() {
    try {
      return localStorage.getItem(KEY);
    } catch (err) {
      return null;
    }
  }

  function writeStore(value) {
    try {
      localStorage.setItem(KEY, value);
      return true;
    } catch (err) {
      return false;
    }
  }

  function todayIso() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function isIsoDate(value) {
    return /^\d{4}-\d{2}-\d{2}$/.test(String(value || ""));
  }

  function cleanNote(value) {
    return String(value || "").replace(/\s+/g, " ").trim().slice(0, 80);
  }

  function makeId() {
    return "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function normalizeDrive(item) {
    if (!item || typeof item !== "object") {
      return null;
    }
    const minutes = Number(item.minutes);
    if (!isIsoDate(item.date) || !Number.isFinite(minutes) || minutes <= 0 || minutes > 12 * 60) {
      return null;
    }
    const night = item.when === "night";
    return {
      id: String(item.id || makeId()),
      date: item.date,
      minutes: Math.round(minutes),
      when: night ? "night" : "day",
      note: cleanNote(item.note),
    };
  }

  function loadDrives() {
    if (memoryDrives) {
      return memoryDrives.slice();
    }
    const raw = readStore();
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.map(normalizeDrive).filter(Boolean);
    } catch (err) {
      return [];
    }
  }

  function saveDrives(drives) {
    const saved = writeStore(JSON.stringify(drives));
    memoryDrives = saved ? null : drives.slice();
    return saved;
  }

  function currentState() {
    const value = stateSelect ? stateSelect.value : "QLD";
    return STATES.indexOf(value) === -1 ? "QLD" : value;
  }

  function stateInfo() {
    return data.states[currentState()] || data.states.QLD || {
      name: "Queensland",
      required: true,
      totalHours: 100,
      nightHours: 10,
      summary: "Under 25: 100 hours, including 10 at night.",
      note: "",
      source: "",
    };
  }

  function formatDuration(totalMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    if (hours && minutes) {
      return hours + " hr " + minutes + " min";
    }
    if (hours) {
      return hours + (hours === 1 ? " hour" : " hours");
    }
    return minutes + " min";
  }

  function formatDate(iso) {
    const parts = iso.split("-");
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(date.getTime())) {
      return iso;
    }
    return date.toLocaleDateString("en-AU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function totals(drives) {
    return drives.reduce(
      function (sum, drive) {
        sum.total += drive.minutes;
        if (drive.when === "night") {
          sum.night += drive.minutes;
        }
        return sum;
      },
      { total: 0, night: 0 }
    );
  }

  function percent(done, goalMinutes) {
    if (!goalMinutes) {
      return 0;
    }
    return Math.max(0, Math.min(100, Math.round((done / goalMinutes) * 100)));
  }

  function setWhen(next) {
    when = next === "night" ? "night" : "day";
    dayBtn.setAttribute("aria-pressed", when === "day" ? "true" : "false");
    nightBtn.setAttribute("aria-pressed", when === "night" ? "true" : "false");
  }

  function resetForm() {
    editingId = "";
    formTitle.textContent = "Add a drive";
    saveBtn.textContent = "Save drive";
    cancelBtn.hidden = true;
    dateInput.value = todayIso();
    dateInput.max = todayIso();
    hoursInput.value = "1";
    minutesInput.value = "0";
    noteInput.value = "";
    setWhen("day");
    saveMsg.textContent = "";
  }

  function fillForm(drive) {
    editingId = drive.id;
    formTitle.textContent = "Edit this drive";
    saveBtn.textContent = "Save changes";
    cancelBtn.hidden = false;
    dateInput.value = drive.date;
    dateInput.max = todayIso();
    hoursInput.value = String(Math.floor(drive.minutes / 60));
    minutesInput.value = String(drive.minutes % 60);
    noteInput.value = drive.note;
    setWhen(drive.when);
    saveMsg.textContent = "";
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    dateInput.focus();
  }

  function readForm() {
    const hours = Number(hoursInput.value);
    const minutes = Number(minutesInput.value);
    if (!isIsoDate(dateInput.value)) {
      return { error: "Pick a date for this drive." };
    }
    if (dateInput.value > todayIso()) {
      return { error: "Use today or an earlier date." };
    }
    if (!Number.isFinite(hours) || !Number.isFinite(minutes) || hours < 0 || minutes < 0 || minutes > 59) {
      return { error: "Enter hours and minutes for this drive." };
    }
    const total = Math.round(hours) * 60 + Math.round(minutes);
    if (total <= 0) {
      return { error: "Add at least 1 minute of driving." };
    }
    if (total > 12 * 60) {
      return { error: "Keep one drive to 12 hours or less." };
    }
    return {
      drive: {
        id: editingId || makeId(),
        date: dateInput.value,
        minutes: total,
        when: when,
        note: cleanNote(noteInput.value),
      },
    };
  }

  function renderProgress(drives) {
    const info = stateInfo();
    const sum = totals(drives);
    if (stateLabel) {
      stateLabel.textContent = currentState() + " · " + info.name;
    }
    if (lede) {
      lede.textContent = info.summary || "";
    }
    if (note) {
      note.textContent = info.note || "";
      note.hidden = !info.note;
    }

    if (!info.required) {
      progress.innerHTML =
        "<h2>Your practice so far</h2>" +
        '<div class="hours-totals">' +
        '<div class="hours-total-card"><strong>' +
        escapeHtml(formatDuration(sum.total)) +
        "</strong><span>Total practice</span></div>" +
        '<div class="hours-total-card"><strong>' +
        escapeHtml(formatDuration(sum.night)) +
        "</strong><span>Night driving</span></div>" +
        "</div>";
      return;
    }

    const totalGoal = info.totalHours * 60;
    const nightGoal = info.nightHours * 60;
    progress.innerHTML =
      "<h2>Your progress</h2>" +
      '<div class="hours-meters">' +
      '<div class="hours-meter">' +
      '<div class="hours-meter-top"><span class="hours-meter-label">Total hours</span>' +
      '<span class="hours-meter-value">' +
      escapeHtml(formatDuration(sum.total)) +
      " / " +
      info.totalHours +
      " hours</span></div>" +
      '<div class="hours-bar" aria-hidden="true"><span style="width:' +
      percent(sum.total, totalGoal) +
      '%"></span></div>' +
      "</div>" +
      '<div class="hours-meter">' +
      '<div class="hours-meter-top"><span class="hours-meter-label">Night hours</span>' +
      '<span class="hours-meter-value">' +
      escapeHtml(formatDuration(sum.night)) +
      " / " +
      info.nightHours +
      " hours</span></div>" +
      '<div class="hours-bar" aria-hidden="true"><span style="width:' +
      percent(sum.night, nightGoal) +
      '%"></span></div>' +
      "</div>" +
      "</div>";
  }

  function renderList(drives) {
    if (!drives.length) {
      list.innerHTML =
        '<p class="hours-empty">No drives yet. Add your first practice drive above.</p>';
      return;
    }

    const ordered = drives.slice().sort(function (a, b) {
      if (a.date === b.date) {
        return a.id < b.id ? 1 : -1;
      }
      return a.date < b.date ? 1 : -1;
    });

    list.innerHTML = ordered
      .map(function (drive) {
        const confirming = pendingRemoveId === drive.id;
        return (
          '<article class="hours-drive" data-drive-id="' +
          escapeHtml(drive.id) +
          '">' +
          '<div class="hours-drive-top">' +
          '<p class="hours-drive-date">' +
          escapeHtml(formatDate(drive.date)) +
          "</p>" +
          '<span class="hours-pill">' +
          (drive.when === "night" ? "Night" : "Day") +
          "</span>" +
          "</div>" +
          '<p class="hours-drive-meta">' +
          escapeHtml(formatDuration(drive.minutes)) +
          "</p>" +
          (drive.note ? '<p class="hours-drive-note">' + escapeHtml(drive.note) + "</p>" : "") +
          (confirming
            ? '<div class="hours-confirm"><p>Remove this drive?</p><div class="hours-drive-actions">' +
              '<button type="button" class="hours-keep" data-keep>Keep</button>' +
              '<button type="button" class="hours-remove" data-confirm-remove>Remove</button>' +
              "</div></div>"
            : '<div class="hours-drive-actions">' +
              '<button type="button" class="hours-edit" data-edit>Edit</button>' +
              '<button type="button" class="hours-remove" data-remove>Remove</button>' +
              "</div>") +
          "</article>"
        );
      })
      .join("");
  }

  function renderAbout() {
    const info = stateInfo();
    if (checked) {
      checked.textContent = "Last checked: " + (data.lastChecked || "unknown");
    }
    if (unofficial) {
      unofficial.textContent = data.unofficialNote || "";
    }
    if (sources) {
      const links = STATES.map(function (code) {
        const state = data.states[code];
        if (!state || !state.source) {
          return "";
        }
        return (
          '<a href="' +
          escapeHtml(state.source) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(state.name) +
          "</a>"
        );
      }).join("");
      sources.innerHTML = links;
    }
    if (info.source && sources && !sources.innerHTML) {
      sources.innerHTML =
        '<a href="' +
        escapeHtml(info.source) +
        '" target="_blank" rel="noopener noreferrer">Official hours page</a>';
    }
  }

  function render() {
    const drives = loadDrives();
    renderProgress(drives);
    renderList(drives);
    renderAbout();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const result = readForm();
    if (result.error) {
      saveMsg.textContent = result.error;
      return;
    }
    const drives = loadDrives();
    const next = editingId
      ? drives.map(function (drive) {
          return drive.id === editingId ? result.drive : drive;
        })
      : drives.concat([result.drive]);
    if (!saveDrives(next)) {
      saveMsg.textContent = "This phone could not save the drive. You can still see it until you close the app.";
      renderProgress(next);
      renderList(next);
      return;
    }
    pendingRemoveId = "";
    resetForm();
    render();
    saveMsg.textContent = "Saved on this phone.";
  });

  cancelBtn.addEventListener("click", function () {
    resetForm();
  });

  dayBtn.addEventListener("click", function () {
    setWhen("day");
  });

  nightBtn.addEventListener("click", function () {
    setWhen("night");
  });

  list.addEventListener("click", function (event) {
    const card = event.target.closest("[data-drive-id]");
    if (!card) {
      return;
    }
    const id = card.getAttribute("data-drive-id");
    const drives = loadDrives();
    const drive = drives.filter(function (item) {
      return item.id === id;
    })[0];
    if (!drive) {
      return;
    }
    if (event.target.closest("[data-edit]")) {
      pendingRemoveId = "";
      fillForm(drive);
      renderList(drives);
      return;
    }
    if (event.target.closest("[data-remove]")) {
      pendingRemoveId = id;
      renderList(drives);
      return;
    }
    if (event.target.closest("[data-keep]")) {
      pendingRemoveId = "";
      renderList(drives);
      return;
    }
    if (event.target.closest("[data-confirm-remove]")) {
      const next = drives.filter(function (item) {
        return item.id !== id;
      });
      saveDrives(next);
      pendingRemoveId = "";
      if (editingId === id) {
        resetForm();
      }
      render();
    }
  });

  if (stateSelect) {
    stateSelect.addEventListener("change", function () {
      pendingRemoveId = "";
      render();
    });
  }

  window.addEventListener("hashchange", function () {
    if ((location.hash || "") === "#hours") {
      render();
    }
  });

  resetForm();
  render();
})();
