(function () {
  const STATES = ["QLD", "NSW", "VIC", "SA", "WA", "TAS", "NT", "ACT"];
  const STATE_NAMES = {
    QLD: "Queensland",
    NSW: "New South Wales",
    VIC: "Victoria",
    SA: "South Australia",
    WA: "Western Australia",
    TAS: "Tasmania",
    NT: "Northern Territory",
    ACT: "Australian Capital Territory",
  };
  const FILTERS = [
    { id: "all", label: "All" },
    { id: "Real test fails", label: "Fails" },
    { id: "Examiner explains", label: "Explained" },
    { id: "Mock test with instructor", label: "Mock tests" },
    { id: "Official guide", label: "Official" },
  ];
  const data = window.LYSSY_VIDEOS_DATA || {
    lastChecked: "",
    unofficialNote: "",
    creatorNote: "",
    categories: [],
    videos: [],
  };

  const screen = document.getElementById("screen-videos");
  const list = document.getElementById("videos-list");
  const filters = document.getElementById("videos-filters");
  const lede = document.getElementById("videos-lede");
  const checked = document.getElementById("videos-checked");
  const creatorNote = document.getElementById("videos-creator-note");
  const unofficialNote = document.getElementById("videos-unofficial-note");
  const offlineBanner = document.getElementById("videos-offline");
  const aboutBtn = document.getElementById("videos-about-btn");
  const aboutPanel = document.getElementById("videos-about-panel");
  const stateSelect = document.getElementById("state-select");

  if (!screen || !list || !filters) {
    return;
  }

  let activeCategory = "all";
  let playingId = null;
  let openDetailsId = null;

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

  function isOffline() {
    return navigator.onLine === false;
  }

  function isUk(video) {
    return video.country === "United Kingdom";
  }

  function isMock(video) {
    return /mock/i.test(video.contentType || "") || video.category === "Mock test with instructor";
  }

  function isRecreation(video) {
    return /re-creation|recreation/i.test(video.contentType || "") || /recreat/i.test(video.notes || "");
  }

  function isUnconfirmedReal(video) {
    return /does not confirm whether this is original footage/i.test(video.notes || "");
  }

  function locationTag(video) {
    if (isUk(video)) {
      return "UK";
    }
    if (video.state) {
      return video.state;
    }
    return "AU";
  }

  function extraLabels(video) {
    const labels = [];
    if (isRecreation(video)) {
      labels.push({ text: "Re-creation", kind: "caution" });
    } else if (isMock(video)) {
      labels.push({ text: "Mock test", kind: "caution" });
    } else if (isUnconfirmedReal(video)) {
      labels.push({ text: "Not confirmed real", kind: "caution" });
    }
    if (isUk(video)) {
      labels.push({ text: "Rules differ", kind: "uk" });
    }
    return labels;
  }

  function sortVideos(videos, state) {
    return videos.slice().sort(function (a, b) {
      const rank = function (video) {
        if (video.state === state) {
          return 0;
        }
        if (!isUk(video) && !video.state) {
          return 1;
        }
        if (!isUk(video)) {
          return 2;
        }
        return 3;
      };
      const diff = rank(a) - rank(b);
      if (diff !== 0) {
        return diff;
      }
      return a.id - b.id;
    });
  }

  function visibleVideos() {
    const state = currentState();
    const filtered = (data.videos || []).filter(function (video) {
      return activeCategory === "all" || video.category === activeCategory;
    });
    return sortVideos(filtered, state);
  }

  function thumbnailUrl(video) {
    return "https://i.ytimg.com/vi/" + encodeURIComponent(video.youtubeId) + "/hqdefault.jpg";
  }

  function embedUrl(video) {
    return (
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(video.youtubeId) +
      "?rel=0&modestbranding=1"
    );
  }

  function playerHtml(video) {
    if (playingId !== video.id) {
      const thumb = isOffline()
        ? '<div class="videos-thumb-fallback">Needs internet</div>'
        : '<img class="videos-thumb" src="' +
          escapeHtml(thumbnailUrl(video)) +
          '" alt="" width="480" height="360" loading="lazy" decoding="async">';
      return (
        '<div class="videos-player" data-player="' +
        video.id +
        '">' +
        thumb +
        '<span class="videos-length">' +
        escapeHtml(video.length) +
        "</span>" +
        (isOffline()
          ? ""
          : '<button type="button" class="videos-play" data-play="' +
            video.id +
            '" aria-label="Play ' +
            escapeHtml(video.title) +
            '">Play</button>') +
        "</div>"
      );
    }

    if (isOffline()) {
      return (
        '<div class="videos-player videos-player-offline" data-player="' +
        video.id +
        '">' +
        '<p class="videos-offline-card">You’re offline. Connect, then tap Play again.</p>' +
        "</div>"
      );
    }

    return (
      '<div class="videos-player videos-player-live" data-player="' +
      video.id +
      '">' +
      '<iframe src="' +
      escapeHtml(embedUrl(video)) +
      '" title="' +
      escapeHtml(video.title) +
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
      "</div>"
    );
  }

  function cardHtml(video) {
    const labels = extraLabels(video)
      .map(function (label) {
        return (
          '<span class="videos-mini videos-mini-' +
          label.kind +
          '">' +
          escapeHtml(label.text) +
          "</span>"
        );
      })
      .join("");
    const detailsOpen = openDetailsId === video.id;
    const ukNote = isUk(video)
      ? '<p class="videos-uk-note">UK video. Rules and test marking differ from Australia.</p>'
      : "";
    const extraNote = video.notes
      ? '<p class="videos-extra-note">' + escapeHtml(video.notes) + "</p>"
      : "";
    return (
      '<article class="videos-card" data-video-id="' +
      video.id +
      '">' +
      playerHtml(video) +
      '<div class="videos-body">' +
      '<div class="videos-row">' +
      '<span class="videos-tag' +
      (isUk(video) ? " videos-tag-uk" : "") +
      '">' +
      escapeHtml(locationTag(video)) +
      "</span>" +
      labels +
      "</div>" +
      "<h2>" +
      escapeHtml(video.title) +
      "</h2>" +
      '<button type="button" class="videos-more" data-more="' +
      video.id +
      '" aria-expanded="' +
      (detailsOpen ? "true" : "false") +
      '">' +
      (detailsOpen ? "Less" : "More") +
      "</button>" +
      '<div class="videos-details"' +
      (detailsOpen ? "" : " hidden") +
      ">" +
      '<p class="videos-summary">' +
      escapeHtml(video.summary) +
      "</p>" +
      '<p class="videos-meta">' +
      escapeHtml(video.channel) +
      "</p>" +
      ukNote +
      extraNote +
      '<a class="videos-open" href="' +
      escapeHtml(video.url) +
      '" target="_blank" rel="noopener noreferrer">Open in YouTube</a>' +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderFilters() {
    filters.innerHTML = FILTERS.map(function (filter) {
      const pressed = activeCategory === filter.id ? "true" : "false";
      return (
        '<button type="button" class="videos-filter" data-category="' +
        escapeHtml(filter.id) +
        '" aria-pressed="' +
        pressed +
        '">' +
        escapeHtml(filter.label) +
        "</button>"
      );
    }).join("");
  }

  function renderAbout() {
    if (checked) {
      checked.textContent = "Last checked: " + (data.lastChecked || "unknown");
    }
    if (creatorNote) {
      creatorNote.textContent = data.creatorNote || "";
    }
    if (unofficialNote) {
      unofficialNote.textContent = data.unofficialNote || "";
    }
  }

  function render() {
    const state = currentState();
    const videos = visibleVideos();
    const stateName = STATE_NAMES[state] || state;
    const localCount = (data.videos || []).filter(function (video) {
      return video.state === state;
    }).length;

    renderAbout();
    if (lede) {
      lede.textContent = localCount
        ? stateName + " first"
        : "No " + stateName + " clips yet · Australia first";
    }
    if (offlineBanner) {
      offlineBanner.hidden = !isOffline();
    }

    renderFilters();

    if (!videos.length) {
      list.innerHTML = '<p class="videos-empty">No videos here yet.</p>';
      return;
    }

    list.innerHTML = videos.map(cardHtml).join("");

    list.querySelectorAll(".videos-thumb").forEach(function (img) {
      img.addEventListener("error", function () {
        const fallback = document.createElement("div");
        fallback.className = "videos-thumb-fallback";
        fallback.setAttribute("aria-hidden", "true");
        fallback.textContent = "No thumbnail";
        img.replaceWith(fallback);
      });
    });
  }

  function playVideo(id) {
    playingId = id;
    render();
    const card = list.querySelector('[data-video-id="' + id + '"]');
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  filters.addEventListener("click", function (event) {
    const button = event.target.closest("[data-category]");
    if (!button) {
      return;
    }
    activeCategory = button.getAttribute("data-category") || "all";
    playingId = null;
    openDetailsId = null;
    render();
  });

  list.addEventListener("click", function (event) {
    const play = event.target.closest("[data-play]");
    if (play) {
      playVideo(Number(play.getAttribute("data-play")));
      return;
    }
    const offlinePlayer = event.target.closest(".videos-player");
    if (offlinePlayer && isOffline()) {
      playVideo(Number(offlinePlayer.getAttribute("data-player")));
      return;
    }
    const more = event.target.closest("[data-more]");
    if (!more) {
      return;
    }
    const id = Number(more.getAttribute("data-more"));
    openDetailsId = openDetailsId === id ? null : id;
    render();
  });

  if (aboutBtn && aboutPanel) {
    aboutBtn.addEventListener("click", function () {
      const open = aboutPanel.hidden;
      aboutPanel.hidden = !open;
      aboutBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (stateSelect) {
    stateSelect.addEventListener("change", function () {
      playingId = null;
      openDetailsId = null;
      render();
    });
  }

  window.addEventListener("hashchange", function () {
    if ((location.hash || "") === "#videos") {
      render();
    } else {
      playingId = null;
    }
  });

  window.addEventListener("online", function () {
    render();
  });

  window.addEventListener("offline", function () {
    render();
  });

  render();
})();
