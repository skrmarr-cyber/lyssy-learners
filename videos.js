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
  const stateSelect = document.getElementById("state-select");

  if (!screen || !list || !filters) {
    return;
  }

  let activeCategory = "all";
  let playingId = null;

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
      return "UK — United Kingdom";
    }
    if (video.state && STATE_NAMES[video.state]) {
      return video.state + " — " + STATE_NAMES[video.state];
    }
    if (video.location) {
      return video.location.replace("Australia — ", "AU — ");
    }
    return "AU — Australia";
  }

  function kindLabel(video) {
    if (isRecreation(video)) {
      return "Re-creation, not a real test";
    }
    if (isMock(video)) {
      return "Mock test, not a real test";
    }
    if (isUnconfirmedReal(video)) {
      return "Driving school example, not confirmed as a real test";
    }
    if (video.category === "Real test fails") {
      return "Real test footage";
    }
    if (video.category === "Official guide") {
      return "Official guide";
    }
    return "Instructor explanation";
  }

  function kindClass(video) {
    if (isRecreation(video) || isMock(video) || isUnconfirmedReal(video)) {
      return "videos-kind videos-kind-caution";
    }
    if (video.category === "Real test fails") {
      return "videos-kind videos-kind-real";
    }
    return "videos-kind";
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
        ? '<div class="videos-thumb-fallback">Thumbnail needs the internet</div>'
        : '<img class="videos-thumb" src="' +
          escapeHtml(thumbnailUrl(video)) +
          '" alt="" width="480" height="360" loading="lazy" decoding="async">';
      return (
        '<div class="videos-player" data-player="' +
        video.id +
        '">' +
        thumb +
        '<button type="button" class="videos-play" data-play="' +
        video.id +
        '">Play video</button>' +
        "</div>"
      );
    }

    if (isOffline()) {
      return (
        '<div class="videos-player videos-player-offline" data-player="' +
        video.id +
        '">' +
        '<p class="videos-offline-card">You are offline, so this video cannot play here. Connect to the internet, then tap Play video again. You can still read the title and summary.</p>' +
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
    const ukNote = isUk(video)
      ? '<p class="videos-uk-note">This video is from the UK. Road rules and test marking differ from Australia, so use it as a general example and check your own state or territory rules.</p>'
      : "";
    const extraNote = video.notes
      ? '<p class="videos-extra-note">' + escapeHtml(video.notes) + "</p>"
      : "";
    return (
      '<article class="videos-card" data-video-id="' +
      video.id +
      '">' +
      playerHtml(video) +
      '<div class="videos-tags">' +
      '<span class="videos-tag videos-tag-place' +
      (isUk(video) ? " videos-tag-uk" : "") +
      '">' +
      escapeHtml(locationTag(video)) +
      "</span>" +
      '<span class="' +
      kindClass(video) +
      '">' +
      escapeHtml(kindLabel(video)) +
      "</span>" +
      (kindLabel(video) === video.category
        ? ""
        : '<span class="videos-tag">' + escapeHtml(video.category) + "</span>") +
      "</div>" +
      "<h2>" +
      escapeHtml(video.title) +
      "</h2>" +
      '<p class="videos-meta">' +
      escapeHtml(video.channel) +
      " · " +
      escapeHtml(video.length) +
      "</p>" +
      '<p class="videos-summary">' +
      escapeHtml(video.summary) +
      "</p>" +
      ukNote +
      extraNote +
      '<a class="videos-open" href="' +
      escapeHtml(video.url) +
      '" target="_blank" rel="noopener noreferrer">Open in YouTube</a>' +
      "</article>"
    );
  }

  function renderFilters() {
    const cats = ["all"].concat(data.categories || []);
    filters.innerHTML = cats
      .map(function (cat) {
        const label = cat === "all" ? "All videos" : cat;
        const pressed = activeCategory === cat ? "true" : "false";
        return (
          '<button type="button" class="videos-filter" data-category="' +
          escapeHtml(cat) +
          '" aria-pressed="' +
          pressed +
          '">' +
          escapeHtml(label) +
          "</button>"
        );
      })
      .join("");
  }

  function render() {
    const state = currentState();
    const videos = visibleVideos();
    const stateName = STATE_NAMES[state] || state;
    const localCount = (data.videos || []).filter(function (video) {
      return video.state === state;
    }).length;

    if (checked) {
      checked.textContent = "Last checked: " + (data.lastChecked || "unknown");
    }
    if (creatorNote) {
      creatorNote.textContent = data.creatorNote || "";
    }
    if (unofficialNote) {
      unofficialNote.textContent = data.unofficialNote || "";
    }
    if (lede) {
      if (localCount === 0) {
        lede.textContent =
          "There are no " +
          stateName +
          "-specific videos in this library yet. Australian videos are shown first, then UK videos.";
      } else {
        lede.textContent =
          "Showing " +
          stateName +
          " videos first, because that is the state or territory picked on the home screen. Mock tests and re-creations are labelled so they are not mistaken for real tests.";
      }
    }
    if (offlineBanner) {
      offlineBanner.hidden = !isOffline();
    }

    renderFilters();

    if (!videos.length) {
      list.innerHTML = '<p class="videos-empty">No videos in this category yet.</p>';
      return;
    }

    list.innerHTML = videos.map(cardHtml).join("");

    list.querySelectorAll(".videos-thumb").forEach(function (img) {
      img.addEventListener("error", function () {
        const fallback = document.createElement("div");
        fallback.className = "videos-thumb-fallback";
        fallback.setAttribute("aria-hidden", "true");
        fallback.textContent = "Thumbnail unavailable";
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
    render();
  });

  list.addEventListener("click", function (event) {
    const button = event.target.closest("[data-play]");
    if (!button) {
      return;
    }
    playVideo(Number(button.getAttribute("data-play")));
  });

  if (stateSelect) {
    stateSelect.addEventListener("change", function () {
      playingId = null;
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
