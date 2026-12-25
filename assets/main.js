(function () {
  "use strict";

  /* ========================================================================
     1. Reading Progress & Sticky Nav Scroll-Spy
     ======================================================================== */
  var progressEl = document.getElementById("readProgress");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[href^='#']"));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  var scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      var doc = document.documentElement;
      var maxScroll = doc.scrollHeight - window.innerHeight;
      if (progressEl && maxScroll > 0) {
        var pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
        progressEl.style.width = pct.toFixed(2) + "%";
      }

      var currentId = sections.length ? sections[0].id : "";
      var marker = window.scrollY + 130;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= marker) {
          currentId = sections[i].id;
        }
      }
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 24 && sections.length) {
        currentId = sections[sections.length - 1].id;
      }
      navLinks.forEach(function (a) {
        var active = a.getAttribute("href") === "#" + currentId;
        a.classList.toggle("active", active);
        if (active) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      scrollTicking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ========================================================================
     2. Interactive Simulation Benchmark Chart (numbers: assets/bench-data.js)
        One 0–100% scale across all views for strict comparability
     ======================================================================== */
  var BENCH = window.BENCH || {};
  var CHART_GROUPS = [
    { title: "OpenWAM", wam: "openwam" },
    { title: "InternW0", wam: "internw0" },
    { title: "LeanWAM", wam: "leanwam" },
    { title: "Other methods", rows: [
      { key: "pi05",   label: "\u03c0", sub: "0.5", full: "\u03c0\u2080.\u2085", cls: "is-other" },
      { key: "demo",   label: "DemoDiff.*", full: "DemoDiffusion + \u03c0\u2080.\u2085*", cls: "is-other" },
      { key: "rigvid", label: "RIGVid*", full: "RIGVid*", cls: "is-other" }
    ] }
  ];
  CHART_GROUPS.forEach(function (g) {
    if (!g.wam) return;
    g.rows = [
      { key: g.wam + "_vanilla",  label: "Vanilla",  full: "Vanilla " + g.title, cls: "is-vanilla" },
      { key: g.wam + "_minimax",  label: "MiniMax",  full: g.title + " + Ours (MiniMax)", cls: "is-minimax" },
      { key: g.wam + "_seedance", label: "Seedance", full: g.title + " + Ours (Seedance)", cls: "is-seedance" }
    ];
  });

  var CHART_VIEWS = {
    overview: [["overall", "Overall"], ["ood", "LIBERO-OOD"], ["pro", "LIBERO-PRO"]],
    ood: [["spatial", "OOD \u00b7 Spatial"], ["goal", "OOD \u00b7 Goal"], ["object", "OOD \u00b7 Object"]],
    pro: [["pick", "PRO \u00b7 Pick-&-Place"], ["art", "PRO \u00b7 Articulated"]]
  };

  var chartGrid = document.getElementById("simChartGrid");
  var chartTabs = Array.prototype.slice.call(document.querySelectorAll("[data-chart-view]"));

  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function chartRow(row, split) {
    var c = BENCH[row.key][split];
    var val = parseFloat(c[2]);
    var se = parseFloat(c[3]);
    var el = make("div", "bar-row " + row.cls);
    el.setAttribute("role", "img");
    el.tabIndex = 0;
    el.setAttribute("aria-label", row.full + ": " + c[2] + "% ± " + c[3] + ", " + c[0] + " of " + c[1] + " episodes");
    el.dataset.name = row.full;
    el.dataset.count = c[0] + " / " + c[1];
    var name = make("span", "bar-name", row.label);
    if (row.sub) name.appendChild(make("sub", "", row.sub));
    el.appendChild(name);
    var track = make("span", "bar-track");
    var fill = make("span", "bar-fill");
    fill.style.width = val + "%";
    track.appendChild(fill);
    if (se > 0) {
      var lo = Math.max(0, val - se);
      var w = make("span", "bar-whisker");
      w.style.left = lo + "%";
      w.style.width = (Math.min(100, val + se) - lo) + "%";
      track.appendChild(w);
    }
    el.appendChild(track);
    var v = make("span", "bar-val", c[2]);
    v.appendChild(make("span", "se", " ±" + c[3]));
    el.appendChild(v);
    return el;
  }

  function renderChart(viewKey) {
    var view = CHART_VIEWS[viewKey];
    if (!chartGrid || !view || !window.BENCH) return;
    chartGrid.classList.toggle("cols-2", view.length === 2);
    chartGrid.textContent = "";
    view.forEach(function (p) {
      var panel = make("div", "chart-panel");
      var head = make("div", "chart-panel-head");
      head.appendChild(make("span", "chart-panel-title", p[1]));
      head.appendChild(make("span", "chart-panel-n", "n = " + BENCH.pi05[p[0]][1]));
      panel.appendChild(head);
      CHART_GROUPS.forEach(function (g) {
        var box = make("div", "bar-group" + (g.wam ? "" : " is-others"));
        box.appendChild(make("div", "bar-group-title", g.title));
        g.rows.forEach(function (r) { box.appendChild(chartRow(r, p[0])); });
        panel.appendChild(box);
      });
      var axis = make("div", "chart-axis");
      axis.setAttribute("aria-hidden", "true");
      [0, 25, 50, 75, 100].forEach(function (t) {
        var s = make("span", "", t === 100 ? "100%" : String(t));
        s.style.left = t + "%";
        axis.appendChild(s);
      });
      panel.appendChild(axis);
      chartGrid.appendChild(panel);
    });
  }

  // Tooltip: full method name and raw success count
  var tip = make("div", "chart-tip");
  tip.setAttribute("aria-hidden", "true");
  document.body.appendChild(tip);
  function showTip(e) {
    var row = e.target.closest ? e.target.closest(".bar-row") : null;
    if (!row) { tip.classList.remove("show"); return; }
    tip.textContent = "";
    tip.appendChild(make("strong", "", row.dataset.count));
    tip.appendChild(make("span", "", row.dataset.name));
    var r = row.getBoundingClientRect();
    tip.classList.add("show");
    var x = Math.min(window.innerWidth - tip.offsetWidth - 8, Math.max(8, r.left + r.width / 2 - tip.offsetWidth / 2));
    var y = r.top - tip.offsetHeight - 6;
    tip.style.left = x + "px";
    tip.style.top = (y < 8 ? r.bottom + 6 : y) + "px";
  }
  function hideTip() { tip.classList.remove("show"); }
  if (chartGrid) {
    chartGrid.addEventListener("pointermove", showTip);
    chartGrid.addEventListener("focusin", showTip);
    chartGrid.addEventListener("pointerleave", hideTip);
    chartGrid.addEventListener("focusout", hideTip);
    window.addEventListener("scroll", hideTip, { passive: true });
  }

  chartTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-chart-view");
      chartTabs.forEach(function (t) {
        t.setAttribute("aria-selected", t === btn ? "true" : "false");
      });
      renderChart(key);
    });
  });

  renderChart("overview");

  /* ========================================================================
     3. Video Playback, Visibility Management, Progress & Sync Controls
     ======================================================================== */
  var allVideos = Array.prototype.slice.call(document.querySelectorAll(".clip-media video"));

  function safePlay(v) {
    var p = v.play();
    if (p && typeof p.catch === "function") p.catch(function () {});
  }

  function updatePausedVisual(video) {
    var media = video.closest(".clip-media");
    if (media) media.classList.toggle("is-paused", video.paused);
  }

  allVideos.forEach(function (video) {
    var media = video.closest(".clip-media");
    var bar = media ? media.querySelector(".v-progress > i") : null;

    video.addEventListener("play", function () { updatePausedVisual(video); });
    video.addEventListener("pause", function () { updatePausedVisual(video); });
    video.addEventListener("timeupdate", function () {
      if (bar && video.duration && isFinite(video.duration)) {
        bar.style.width = ((video.currentTime / video.duration) * 100).toFixed(1) + "%";
      }
    });

    if (media) {
      media.addEventListener("click", function (e) {
        if (e.target.closest(".v-expand")) return;
        if (video.paused) {
          video.dataset.userPaused = "false";
          safePlay(video);
        } else {
          video.dataset.userPaused = "true";
          video.pause();
        }
      });
    }
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          if (v.dataset.userPaused !== "true") safePlay(v);
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.18 });
    allVideos.forEach(function (v) { io.observe(v); });
  }

  // Per-scenario sync restart & pause/play row
  var groups = Array.prototype.slice.call(document.querySelectorAll("[data-video-group]"));
  var PAUSE_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg><span>Pause</span>';
  var PLAY_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>Play</span>';

  groups.forEach(function (group) {
    var vids = Array.prototype.slice.call(group.querySelectorAll("video"));
    var restartBtn = group.querySelector("[data-group-restart]");
    var toggleBtn = group.querySelector("[data-group-toggle]");

    if (restartBtn) {
      restartBtn.addEventListener("click", function () {
        vids.forEach(function (v) {
          v.dataset.userPaused = "false";
          try { v.currentTime = 0; } catch (err) {}
          safePlay(v);
        });
        if (toggleBtn) {
          toggleBtn.setAttribute("aria-pressed", "false");
          toggleBtn.innerHTML = PAUSE_ICON;
        }
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var anyPlaying = vids.some(function (v) { return !v.paused; });
        if (anyPlaying) {
          vids.forEach(function (v) {
            v.dataset.userPaused = "true";
            v.pause();
          });
          toggleBtn.setAttribute("aria-pressed", "true");
          toggleBtn.innerHTML = PLAY_ICON;
        } else {
          vids.forEach(function (v) {
            v.dataset.userPaused = "false";
            safePlay(v);
          });
          toggleBtn.setAttribute("aria-pressed", "false");
          toggleBtn.innerHTML = PAUSE_ICON;
        }
      });
    }
  });

  /* ========================================================================
     4. Accessible Lightbox for Figures & Videos
     ======================================================================== */
  var lightbox = document.getElementById("lightbox");
  var lightboxPanel = document.getElementById("lightboxPanel");
  var lightboxMedia = document.getElementById("lightboxMedia");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  var lastFocused = null;

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxMedia.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function openImageLightbox(src, caption, alt) {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    lightboxPanel.classList.remove("dark");
    lightboxMedia.innerHTML = "";
    var img = document.createElement("img");
    img.src = src;
    img.alt = alt || caption || "Figure preview";
    lightboxMedia.appendChild(img);
    lightboxCaption.textContent = caption || "";
    lightboxCaption.style.display = caption ? "" : "none";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function openVideoLightbox(src, caption) {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    lightboxPanel.classList.add("dark");
    lightboxMedia.innerHTML = "";
    var vid = document.createElement("video");
    vid.src = src;
    vid.controls = true;
    vid.autoplay = true;
    vid.loop = true;
    vid.muted = true;
    vid.playsInline = true;
    lightboxMedia.appendChild(vid);
    lightboxCaption.textContent = caption || "";
    lightboxCaption.style.display = caption ? "" : "none";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    safePlay(vid);
    lightboxClose.focus();
  }

  document.querySelectorAll("[data-lightbox-img]").forEach(function (el) {
    el.addEventListener("click", function () {
      var img = el.querySelector("img");
      openImageLightbox(
        el.getAttribute("data-lightbox-img"),
        el.getAttribute("data-lightbox-caption"),
        img ? img.alt : ""
      );
    });
  });

  document.querySelectorAll("[data-lightbox-video]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      openVideoLightbox(
        btn.getAttribute("data-lightbox-video"),
        btn.getAttribute("data-lightbox-caption")
      );
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /* ========================================================================
     5. Copy BibTeX to Clipboard
     ======================================================================== */
  var copyBtn = document.getElementById("copyBibtex");
  var bibCode = document.getElementById("bibtexCode");
  if (copyBtn && bibCode) {
    var defaultBtnHtml = copyBtn.innerHTML;
    var copiedHtml = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><span>Copied!</span>';

    copyBtn.addEventListener("click", function () {
      var text = bibCode.textContent;
      function markCopied() {
        copyBtn.classList.add("copied");
        copyBtn.innerHTML = copiedHtml;
        window.setTimeout(function () {
          copyBtn.classList.remove("copied");
          copyBtn.innerHTML = defaultBtnHtml;
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); markCopied(); } catch (err) {}
        document.body.removeChild(ta);
      }
    });
  }
})();
