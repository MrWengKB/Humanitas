/* Humanitas — entry point. */
(function () {
  "use strict";
  const H = window.H;
  H.VERSION = "0.9.0";
  H.loadSettings();
  H.ui.applySettings();
  H.ui.renderTitle();
})();
