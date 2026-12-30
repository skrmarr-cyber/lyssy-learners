(function () {
  const STATES = ["QLD", "NSW", "VIC", "SA", "WA", "TAS", "NT", "ACT"];
  const tipsData = window.LYSSY_TIPS || { items: [], lastChecked: "", note: "", unofficialNote: "" };
  const mistakesData = window.LYSSY_MISTAKES || { items: [], lastChecked: "", note: "", unofficialNote: "", stateNames: {}, stateDifferences: {} };

  const tipsRoot = document.getElementById("tips-list");
  const mistakesRoot = document.getElementById("mistakes-list");
  const tipsIntro = document.getElementById("tips-intro");
  const mistakesIntro = document.getElementById("mistakes-intro");
  const stateSelect = document.getElementById("state-select");

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function currentState() {
    const value = stateSelect ? stateSelect.value : "QLD";
    return STATES.indexOf(value) === -1 ? "QLD" : value;
  }

  function stateName(code) {
    return (mistakesData.stateNames && mistakesData.stateNames[code]) || code;
  }

  function sourceList(sources, lastChecked) {
    const links = (sources || [])
      .map(function (source) {
        return (
          '<a href="' +
          escapeHtml(source.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(source.name) +
          "</a>"
        );
      })
      .join("<br>");
    return (
      '<p class="card-sources">Sources: ' +
      (links || "See official test guides.") +
      '</p><p class="card-checked">Last checked: ' +
      escapeHtml(lastChecked) +
      "</p>"
    );
  }

  function labelClass(label) {
    const key = String(label || "").toLowerCase();
    if (key.indexOf("instant") !== -1) return "label-instant";
    if (key.indexOf("minor") !== -1) return "label-minor";
    if (key.indexOf("add up") !== -1) return "label-addup";
    if (key.indexOf("stop") !== -1) return "label-stop";
    if (key.indexOf("fail") !== -1) return "label-fail";
    return "label-note";
  }

  function renderIntro(node, data, state) {
    if (!node) return;
    node.innerHTML =
      '<p class="guide-state">Showing notes for ' +
      escapeHtml(stateName(state)) +
      " (" +
      escapeHtml(state) +
      ").</p>" +
      '<p class="guide-note">' +
      escapeHtml(data.note) +
      "</p>" +
      '<p class="guide-note">' +
      escapeHtml(data.unofficialNote) +
      "</p>" +
      '<p class="guide-checked">Last checked: ' +
      escapeHtml(data.lastChecked) +
      "</p>";
  }

  function otherStateNotes(notes, state) {
    const entries = Object.keys(notes || {}).filter(function (code) {
      return code !== state && notes[code];
    });
    if (!entries.length) {
      return "";
    }
    return (
      '<details class="other-notes">' +
      "<summary>Notes for other states</summary>" +
      entries
        .map(function (code) {
          return (
            '<p><strong>' +
            escapeHtml(code) +
            ":</strong> " +
            escapeHtml(notes[code]) +
            "</p>"
          );
        })
        .join("") +
      "</details>"
    );
  }

  function renderTips() {
    if (!tipsRoot) return;
    const state = currentState();
    renderIntro(tipsIntro, tipsData, state);
    tipsRoot.innerHTML = (tipsData.items || [])
      .map(function (item, index) {
        const ownNote = item.stateNotes && item.stateNotes[state];
        const otherNotes = item.stateNotes || {};
        return (
          '<article class="tip-card">' +
          '<p class="tip-number" aria-hidden="true">' +
          (index + 1) +
          "</p>" +
          "<h2>" +
          escapeHtml(item.title) +
          "</h2>" +
          "<p>" +
          escapeHtml(item.body) +
          "</p>" +
          (ownNote
            ? '<p class="state-note"><strong>' +
              escapeHtml(state) +
              " note:</strong> " +
              escapeHtml(ownNote) +
              "</p>"
            : "") +
          otherStateNotes(otherNotes, state) +
          sourceList(item.sources, tipsData.lastChecked) +
          "</article>"
        );
      })
      .join("");
  }

  function renderMistakes() {
    if (!mistakesRoot) return;
    const state = currentState();
    renderIntro(mistakesIntro, mistakesData, state);

    const overview = mistakesData.stateDifferences && mistakesData.stateDifferences[state];
    const overviewHtml = overview
      ? '<article class="state-overview">' +
        '<p class="guide-kicker">How ' +
        escapeHtml(state) +
        " marks the test</p>" +
        "<h2>" +
        escapeHtml(overview.title) +
        "</h2>" +
        "<p>" +
        escapeHtml(overview.body) +
        "</p>" +
        sourceList(overview.sources, mistakesData.lastChecked) +
        "</article>"
      : "";

    const cards = (mistakesData.items || [])
      .map(function (item) {
        const labels = (item.labels && item.labels[state]) || [];
        const ownNote = item.stateNotes && item.stateNotes[state];
        const avoidExtra = item.avoidByState && item.avoidByState[state];
        const labelHtml = labels.length
          ? '<p class="mistake-labels">' +
            labels
              .map(function (label) {
                return '<span class="mistake-label ' + labelClass(label) + '">' + escapeHtml(label) + "</span>";
              })
              .join("") +
            "</p>"
          : '<p class="mistake-labels"><span class="mistake-label label-note">Common mistake</span></p>';

        return (
          '<details class="mistake-card">' +
          "<summary>" +
          labelHtml +
          "<h2>" +
          escapeHtml(item.title) +
          "</h2>" +
          "<p>" +
          escapeHtml(item.looksLike) +
          "</p>" +
          '<span class="expand-hint">Tap to see how to avoid it</span>' +
          "</summary>" +
          '<div class="mistake-body">' +
          "<h3>How to avoid it</h3>" +
          "<p>" +
          escapeHtml(item.avoid) +
          "</p>" +
          (avoidExtra ? "<p>" + escapeHtml(avoidExtra) + "</p>" : "") +
          (item.generalNote ? "<p>" + escapeHtml(item.generalNote) + "</p>" : "") +
          (ownNote
            ? '<p class="state-note"><strong>' +
              escapeHtml(state) +
              ":</strong> " +
              escapeHtml(ownNote) +
              "</p>"
            : '<p class="state-note muted-note">The checked guides for this mistake do not list a special ' +
              escapeHtml(stateName(state)) +
              " marking rule. The general advice still applies. Check your current official test guide.</p>") +
          otherStateNotes(item.stateNotes, state) +
          sourceList(item.sources, mistakesData.lastChecked) +
          "</div>" +
          "</details>"
        );
      })
      .join("");

    mistakesRoot.innerHTML = overviewHtml + cards;
  }

  function renderAll() {
    renderTips();
    renderMistakes();
  }

  renderAll();

  if (stateSelect) {
    stateSelect.addEventListener("change", renderAll);
  }

  window.addEventListener("hashchange", function () {
    const hash = (location.hash || "").replace("#", "");
    if (hash === "tips" || hash === "mistakes") {
      renderAll();
    }
  });
})();
