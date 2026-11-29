/* Humanitas — entry point. */
(function () {
  "use strict";
  const H = window.H;
  H.VERSION = "0.5.0";
  H.loadSettings();
  H.ui.applySettings();
  H.ui.renderTitle();
})();
