/* Humanitas — background music (the same track as ELAdventure: music/bgm.mp3), looped.
 * Browsers block autoplay, so playback starts on the player's first interaction. */
(function () {
  "use strict";
  const H = window.H;
  let audio = null, started = false;

  function ensure() {
    if (!audio) {
      audio = new Audio("music/bgm.mp3");
      audio.loop = true;
      audio.preload = "auto";
    }
    audio.volume = Math.max(0, Math.min(1, H.settings.volume));
    return audio;
  }
  H.music = {
    apply: function () {
      const a = ensure();
      if (H.settings.music && started) a.play().catch(() => { /* blocked until interaction */ });
      else a.pause();
    },
    kick: function () {
      if (started) return;
      started = true;
      H.music.apply();
    }
  };
  ["pointerdown", "keydown", "touchstart"].forEach(ev => window.addEventListener(ev, () => H.music.kick(), { once: false, passive: true }));
  document.addEventListener("visibilitychange", () => {
    if (!audio) return;
    if (document.hidden) audio.pause(); else if (H.settings.music && started) audio.play().catch(() => { /* ignore */ });
  });
})();
