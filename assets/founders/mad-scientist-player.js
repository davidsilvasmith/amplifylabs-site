(function initMadScientistPlayer() {
  "use strict";
  var video = document.getElementById("mad-scientist-video");
  var wrap = document.getElementById("mad-scientist-controls");
  var playBtn = document.getElementById("mad-scientist-play");
  var muteBtn = document.getElementById("mad-scientist-mute");
  var note = document.getElementById("mad-scientist-note");
  if (!video || !wrap || !playBtn || !muteBtn) return;

  var reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var userPaused = false;
  var userUnmuted = false;

  video.loop = true;
  video.playsInline = true;
  video.muted = true;
  wrap.hidden = false;

  function syncUI() {
    var playing = !video.paused && !video.ended;
    playBtn.textContent = playing ? "Pause loop" : "Play loop";
    playBtn.setAttribute("aria-pressed", String(playing));
    playBtn.setAttribute("aria-label", playing ? "Pause AI Mad Scientist video" : "Play AI Mad Scientist video");

    var unmuted = !video.muted;
    muteBtn.textContent = unmuted ? "Mute audio" : "Unmute audio";
    muteBtn.setAttribute("aria-pressed", String(unmuted));
    muteBtn.setAttribute("aria-label", unmuted ? "Mute AI Mad Scientist video" : "Unmute AI Mad Scientist video");
  }

  function tryPlay(allowNativeFallback) {
    if (!video.muted && !userUnmuted) video.muted = true;
    var p;
    try {
      p = video.play();
    } catch (_) {
      if (allowNativeFallback) video.controls = true;
      syncUI();
      return;
    }
    if (p && typeof p.then === "function") {
      p.then(function () {
        if (!reducedMotion) video.controls = false;
        syncUI();
      }, function () {
        if (allowNativeFallback) video.controls = true;
        if (note) {
          note.textContent = "Autoplay is unavailable in this browser. Press Play loop or use the video controls to watch.";
        }
        syncUI();
      });
    } else {
      if (!reducedMotion) video.controls = false;
      syncUI();
    }
  }

  playBtn.addEventListener("click", function () {
    if (video.paused || video.ended) {
      userPaused = false;
      tryPlay(true);
    } else {
      userPaused = true;
      video.pause();
      syncUI();
    }
  });

  muteBtn.addEventListener("click", function () {
    userUnmuted = video.muted;
    video.muted = !video.muted;
    if (!video.muted && video.volume === 0) video.volume = 1;
    syncUI();
  });

  video.addEventListener("click", function () {
    if (video.controls) return;
    playBtn.click();
  });

  video.addEventListener("play", syncUI);
  video.addEventListener("pause", syncUI);
  video.addEventListener("volumechange", syncUI);

  if (reducedMotion) {
    video.pause();
    video.controls = true;
    if (note) {
      note.textContent = "Reduced motion is enabled, so autoplay is off. Press Play loop whenever you would like to watch.";
    }
    syncUI();
    return;
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (!userPaused) tryPlay(true);
        } else if (!video.paused) {
          video.pause();
        }
      });
    }, { threshold: 0.35 });
    io.observe(video);
  } else {
    tryPlay(true);
  }

  syncUI();
})();
