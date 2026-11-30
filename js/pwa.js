/* Humanitas — install as an app: the "Install app" link on the title screen and the install offer when the page opens.
   Android phones get the APK; other browsers get the web app (PWA). Nothing shows inside the Android app or an installed PWA. */
(function () {
  const H = window.H;
  const APK_URL = "https://github.com/MrWengKB/Humanitas/releases/download/apk-latest/Humanitas.apk";
  const DISMISS_KEY = "humanitas.installDismissed";
  const DISMISS_DAYS = 30;
  const ua = navigator.userAgent || "";
  const inAndroidApp = location.hostname === "appassets.androidplatform.net" || !!window.HumanitasAndroid;
  const standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let deferred = null;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  function track(name) { try { if (window.gtag) window.gtag("event", name); } catch (e) { /* ignore */ } }

  H.pwa = {
    // Whether to show "Install app" next to the version number
    available: () => !inAndroidApp && !standalone,
    install() {
      track("install_click");
      if (isAndroid) { location.href = APK_URL; return; }
      if (deferred) { const d = deferred; deferred = null; d.prompt(); d.userChoice.then(() => hideBanner()).catch(() => {}); return; }
      showBanner(true);
    }
  };

  if ("serviceWorker" in navigator && !inAndroidApp && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferred = e;
    if (!isAndroid) setTimeout(() => offer(), 1500);
  });
  window.addEventListener("appinstalled", () => { deferred = null; hideBanner(); track("pwa_installed"); });

  // Offer once when the page opens, unless dismissed in the last 30 days
  function offer() {
    if (!H.pwa.available()) return;
    const last = Number(get(DISMISS_KEY) || 0);
    if (last && Date.now() - last < DISMISS_DAYS * 864e5) return;
    showBanner(false);
  }
  window.addEventListener("load", () => {
    // Android phones are offered the APK; iPhone and iPad have no install prompt, so explain how
    if (isAndroid || isIOS) setTimeout(offer, 2500);
  });

  function hideBanner() { const b = document.querySelector(".install-banner"); if (b) b.remove(); }

  function showBanner(fromLink) {
    hideBanner();
    const t = H.t;
    let body, action;
    if (isAndroid) { body = t("installApk"); action = t("installDownload"); }
    else if (deferred) { body = t("installPwa"); action = t("installBtn"); }
    else if (isIOS) { body = t("installIos"); action = null; }
    else { body = t("installOther"); action = null; }
    const n = document.createElement("div");
    n.className = "install-banner";
    n.setAttribute("role", "dialog");
    n.innerHTML = `<img src="icons/icon-192.png" alt=""><div class="ib-text"><b>${t("installTitle")}</b><span>${body}</span></div>
      <div class="ib-btns">${action ? `<button class="btn small" data-i="go">${action}</button>` : ""}<button class="btn small ghost" data-i="no">${action ? t("notNow") : t("ok")}</button></div>`;
    document.body.appendChild(n);
    requestAnimationFrame(() => n.classList.add("show"));
    n.addEventListener("click", e => {
      const i = e.target.getAttribute("data-i");
      if (i === "go") { hideBanner(); H.pwa.install(); }
      if (i === "no") { hideBanner(); if (!fromLink) set(DISMISS_KEY, String(Date.now())); }
    });
  }
})();
