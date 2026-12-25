/* Real-robot switcher: Task buttons swap the five clips of the representative real-robot row.
   Only the selected clips are ever requested (the src is set on click). */
(function () {
  "use strict";
  var card = document.querySelector("[data-real-switcher]");
  var DATA = window.REAL_TRIALS;
  if (!card || !DATA) return;

  var DIR = "assets/video/real/";
  var SHOWCASE = {
    pen:   { title: "Put the green pen in the box", layout: "L1", trialIdx: 1 },
    cup:   { title: "Put the cup in the box", layout: "L2", trialIdx: 2 },
    stack: { title: "Stack the open box on the other box", layout: "L1", trialIdx: 0 }
  };
  var METHODS = { ours: "Ours", pi05: "π₀.₅", openwam: "Vanilla OpenWAM" };
  var title = card.querySelector("[data-real-title]");

  function slot(name) { return card.querySelector('[data-real-slot="' + name + '"]'); }

  function setClip(fig, file, caption) {
    var video = fig.querySelector("video");
    var src = DIR + file + ".mp4";
    var expand = fig.querySelector(".v-expand");
    if (expand) {
      expand.setAttribute("data-lightbox-video", src);
      expand.setAttribute("data-lightbox-caption", caption);
    }
    if (video.getAttribute("src") === src) return;
    var bar = fig.querySelector(".v-progress > i");
    if (bar) bar.style.width = "0%";
    video.setAttribute("poster", DIR + file + ".jpg");
    video.setAttribute("src", src);
    video.load();
    if (video.dataset.userPaused !== "true") {
      var p = video.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    }
  }

  function setOutcome(fig, trial) {
    var ok = trial.ok;
    var badge = fig.querySelector(".v-status");
    if (badge) {
      badge.className = "v-status " + (ok ? "ok" : "bad");
      badge.setAttribute("aria-label", ok ? "Success" : "Fail");
      badge.innerHTML = ok ? "&#10003;" : "&#10007;";
    }
  }

  function render(task) {
    var cfg = SHOWCASE[task];
    var cell = DATA[task + "_" + cfg.layout];
    if (title) title.textContent = cfg.title;
    setClip(slot("human"), task + "_human", "Human demo");
    setClip(slot("plan"), task + "_" + cfg.layout.toLowerCase() + "_plan", "Generated video plan");
    Object.keys(METHODS).forEach(function (m) {
      var t = cell[m][cfg.trialIdx];
      var fig = slot(m);
      var outcome = t.detail || (t.ok ? "success" : "failure");
      setClip(fig, t.f, METHODS[m] + " · " + outcome + " · 2×");
      setOutcome(fig, t);
    });
    card.querySelectorAll("[data-real-task]").forEach(function (btn) {
      btn.setAttribute("aria-selected", btn.getAttribute("data-real-task") === task ? "true" : "false");
    });
  }

  card.querySelectorAll("[data-real-task]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      render(btn.getAttribute("data-real-task"));
    });
  });
})();
