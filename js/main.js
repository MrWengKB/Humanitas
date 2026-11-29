/* Humanitas — entry point. */
(function () {
  "use strict";
  const H = window.H;
  H.VERSION = "0.3.1";
  H.loadSettings();
  H.ui.applySettings();
  H.ui.renderTitle();
})();
