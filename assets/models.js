/* Cross-model card: the WAM tabs swap the three rollouts. Both video plans stay the same.
   The three rollouts of one WAM share a start state and seed. Each arm: [success, successes over the 8 seeds of this scene]. */
(function () {
  "use strict";
  var card = document.querySelector("[data-model-switcher]");
  if (!card) return;

  var DIR = "assets/video/models/";
  var WAMS = {
    openwam:  { name: "OpenWAM",  minimax: [true, 4], seedance: [true, 5], vanilla: [false, 0] },
    internw0: { name: "InternW0", minimax: [true, 8], seedance: [true, 7], vanilla: [true, 8] },
    leanwam:  { name: "LeanWAM",  minimax: [true, 8], seedance: [true, 6], vanilla: [false, 0] }
  };
  var SOURCE = { minimax: "MiniMax plan", seedance: "Seedance plan", vanilla: "no plan" };

  function render(key) {
    var wam = WAMS[key];
    Object.keys(SOURCE).forEach(function (arm) {
      var fig = card.querySelector('[data-model-slot="' + arm + '"]');
      var ok = wam[arm][0];
      var file = DIR + key + "_" + arm;
      var video = fig.querySelector("video");
      var expand = fig.querySelector(".v-expand");
      var badge = fig.querySelector(".v-status");
      var label = arm === "vanilla" ? "Vanilla " + wam.name : wam.name;

      expand.setAttribute("data-lightbox-video", file + ".mp4");
      expand.setAttribute("data-lightbox-caption", label + " · " + SOURCE[arm] + " · " + (ok ? "success · 1×" : "failure · 4×"));
      expand.setAttribute("aria-label", "Expand " + label + " clip, " + SOURCE[arm]);
      fig.querySelector(".v-speed").textContent = ok ? "1×" : "4×";
      badge.className = "v-status " + (ok ? "ok" : "bad");
      badge.setAttribute("aria-label", ok ? "Success" : "Fail");
      badge.innerHTML = ok ? "&#10003;" : "&#10007;";
      fig.querySelector(".tag").textContent = label;
      fig.querySelector(".clip-count").textContent = wam[arm][1] + "/8";

      if (video.getAttribute("src") !== file + ".mp4") {
        fig.querySelector(".v-progress > i").style.width = "0%";
        video.setAttribute("poster", file + ".jpg");
        video.setAttribute("src", file + ".mp4");
        video.load();
        if (video.dataset.userPaused !== "true") {
          var p = video.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
        }
      }
    });
    card.querySelectorAll("[data-model-wam]").forEach(function (btn) {
      btn.setAttribute("aria-selected", btn.getAttribute("data-model-wam") === key ? "true" : "false");
    });
  }

  card.querySelectorAll("[data-model-wam]").forEach(function (btn) {
    btn.addEventListener("click", function () { render(btn.getAttribute("data-model-wam")); });
  });
})();
