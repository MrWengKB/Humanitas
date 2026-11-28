/* Humanitas — local saves, settings, export and import. Everything lives in this browser's localStorage. */
(function () {
  "use strict";
  const H = window.H;
  const PREFIX = "humanitas.save.";
  const SETTINGS = "humanitas.settings";
  H.SLOTS = ["auto", "1", "2", "3", "4", "5", "6"];

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }

  // ---------------- settings
  const DEFAULTS = { lang: null, music: true, volume: 0.5, textSize: "m", hints: "full", images: true, autosave: true, anim: true };
  H.settings = Object.assign({}, DEFAULTS);
  H.loadSettings = function () {
    try { Object.assign(H.settings, JSON.parse(get(SETTINGS) || "{}")); } catch (e) { /* ignore */ }
    if (!H.settings.lang) H.settings.lang = H.detectLang();
    H.lang = H.settings.lang;
  };
  H.saveSettings = function () { set(SETTINGS, JSON.stringify(H.settings)); };

  // ---------------- saves
  function meta(s) {
    return { era: s.era, turn: s.turn, year: s.year, people: s.people, env: s.env, pop: s.pop, over: s.over || null, t: Date.now() };
  }
  H.writeSave = function (slot, s) {
    const ok = set(PREFIX + slot, JSON.stringify({ v: H.SAVE_VERSION, meta: meta(s), state: s }));
    return ok;
  };
  H.readSave = function (slot) {
    const raw = get(PREFIX + slot);
    if (!raw) return null;
    try { const o = JSON.parse(raw); return o && o.state ? o : null; } catch (e) { return null; }
  };
  H.deleteSave = function (slot) { del(PREFIX + slot); };
  H.listSaves = function () {
    return H.SLOTS.map(slot => ({ slot, save: H.readSave(slot) }));
  };
  H.latestSave = function () {
    let best = null;
    H.listSaves().forEach(x => { if (x.save && !x.save.meta.over && (!best || x.save.meta.t > best.save.meta.t)) best = x; });
    return best;
  };

  // ---------------- export / import
  H.exportAll = function () {
    const saves = {};
    H.SLOTS.forEach(slot => { const s = H.readSave(slot); if (s) saves[slot] = s; });
    return JSON.stringify({ app: "humanitas", format: 1, exported: new Date().toISOString(), saves }, null, 0);
  };
  H.importAll = function (text) {
    let o;
    try { o = JSON.parse(text); } catch (e) { return -1; }
    if (!o || o.app !== "humanitas" || !o.saves) return -1;
    let n = 0;
    Object.keys(o.saves).forEach(slot => {
      if (!H.SLOTS.includes(slot)) return;
      const sv = o.saves[slot];
      if (sv && sv.state && typeof sv.state.turn === "number") { set(PREFIX + slot, JSON.stringify(sv)); n++; }
    });
    return n;
  };
  H.resetAll = function () {
    H.SLOTS.forEach(slot => del(PREFIX + slot));
    del(SETTINGS);
    del("humanitas.music");
  };
})();
