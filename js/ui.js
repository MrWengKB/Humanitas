/* Humanitas — user interface: screens, HUD, chips, menus. */
(function () {
  "use strict";
  const H = window.H, L = H.L, t = H.t, tx = H.tx;
  const $ = sel => document.querySelector(sel);
  const app = () => $("#app");
  let S = null;               // current game state
  let overlay = null;         // current overlay name
  H.ui = {};

  // ------------------------------------------------------------ helpers
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  function el(html) { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }
  const pct = v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(Math.round(v * 100)) + "%";
  const sgn = (v, d) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(d || 0);
  function fmtNum(n) {
    n = Math.round(n);
    if (H.lang === "en") {
      if (n >= 1e9) return (n / 1e9).toFixed(n >= 1e10 ? 0 : 1) + " bn";
      if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + " m";
      return n.toLocaleString("en-US");
    }
    const yi = H.lang === "tw" ? "億" : "亿", wan = H.lang === "tw" ? "萬" : "万";
    if (n >= 1e8) return (n / 1e8).toFixed(n >= 1e9 ? 0 : 1) + " " + yi;
    if (n >= 1e4) return (n / 1e4).toFixed(n >= 1e5 ? 0 : 1) + " " + wan;
    return String(n);
  }
  H.fmtNum = fmtNum;
  function fmtYear(y) {
    y = Math.round(y);
    if (y < 0) { const a = -y; return t("bce", { y: a >= 10000 ? fmtNum(Math.round(a / 100) * 100) : a }); }
    return t("ce", { y });
  }
  H.fmtYear = fmtYear;
  const ROMAN = ["", "I", "II", "III"];

  const IMG_DIR = { A: "brand", B: "eras", C: "env", D: "icons", E: "cards", F: "milestones", G: "events", H: "events", I: "events", J: "events", K: "events" };
  function imgSrc(code) { return "img/" + IMG_DIR[code[0]] + "/" + code + ".webp"; }
  // An illustration with a painted placeholder if the file is not there yet.
  function pic(code, cls, label) {
    if (!code) return "";
    const lab = label ? esc(label) : "";
    if (!H.settings.images && code[0] !== "D") return "";
    return `<div class="pic ${cls || ""}" data-code="${code}"><img src="${imgSrc(code)}" alt="${lab}" loading="lazy" onerror="this.parentNode.classList.add('missing');this.remove()"><span class="ph">${lab}</span></div>`;
  }
  function icon(code, cls) { return `<img class="icon ${cls || ""}" src="${imgSrc(code)}" alt="" onerror="this.style.visibility='hidden'">`; }
  H.ui.pic = pic;

  function button(label, attrs, cls) { return `<button class="btn ${cls || ""}" ${attrs || ""}>${label}</button>`; }

  function toast(msg) {
    const n = el(`<div class="toast">${esc(msg)}</div>`);
    document.body.appendChild(n);
    setTimeout(() => n.classList.add("show"), 10);
    setTimeout(() => { n.classList.remove("show"); setTimeout(() => n.remove(), 400); }, 2200);
  }
  H.ui.toast = toast;

  function confirmBox(msg, onYes) {
    const n = el(`<div class="modal-back"><div class="modal"><p>${esc(msg)}</p><div class="row">${button(t("no"), 'data-a="no"', "ghost")}${button(t("yes"), 'data-a="yes"')}</div></div></div>`);
    document.body.appendChild(n);
    n.addEventListener("click", e => {
      const a = e.target.getAttribute("data-a");
      if (a === "yes") { n.remove(); onYes(); } else if (a === "no" || e.target === n) n.remove();
    });
  }

  function track(name, params) { try { if (window.gtag) window.gtag("event", name, params || {}); } catch (e) { /* ignore */ } }

  // ------------------------------------------------------------ chips (effects)
  const MOD_LABEL = {
    food: L("Food", "食物"), mil: L("Military", "军力"), health: L("Health", "健康"), growth: L("Growth", "人口增长"), K: L("Carrying capacity", "环境承载力"),
    def: L("Defence", "防御"), famine: L("Famine damage", "饥荒损失"), disaster: L("Disaster damage", "灾害损失"), research: L("Research", "研究"),
    landslide: L("Landslide damage", "滑坡损失"), fert: L("Fertility", "生育率"), tsunamiDmg: L("Tsunami damage", "海啸损失"), floodDmg: L("Flood damage", "洪水损失"), droughtDmg: L("Drought damage", "旱灾损失"), quakeDmg: L("Earthquake damage", "地震损失"), stormDmg: L("Storm damage", "风暴损失"), floodRisk: L("Flood risk", "洪水风险"), droughtRisk: L("Drought risk", "旱灾风险"), landslideRisk: L("Landslide risk", "滑坡风险"), fireRisk: L("Wildfire risk", "野火风险"), stormRisk: L("Storm risk", "风暴风险"),
    immPox: L("Pox immunity", "天花免疫"), immFever: L("Fever immunity", "热病免疫"), immPlague: L("Plague immunity", "瘟疫免疫"), immFlu: L("Influenza immunity", "流感免疫"),
    ecoT: L("Ecology", "生态"), stabT: L("Stability", "稳定度"), prospT: L("Prosperity", "繁荣度"), zealT: L("Zeal", "狂热"), decayT: L("Decay", "腐朽")
  };
  const goodWhenLow = { famine: 1, disaster: 1, landslide: 1, tsunamiDmg: 1, floodDmg: 1, droughtDmg: 1, quakeDmg: 1, stormDmg: 1, floodRisk: 1, droughtRisk: 1, landslideRisk: 1, fireRisk: 1, stormRisk: 1, decayT: 1 };
  const RESULT = {
    decisive: L("Decisive victory", "大获全胜"), win: L("Victory with losses", "惨胜"), stalemate: L("Stalemate", "僵持"), defeat: L("Defeat", "战败"),
    conquest: L("Conquered", "被征服"), tribute: L("Tribute paid; no battle", "缴纳贡品，避免了交战"), peace: L("Peace agreed", "达成和平"), fled: L("The people fled", "族人逃离了"),
    gambleWin: L("It works", "成功了"), gambleLose: L("It fails", "失败了")
  };
  // Realm size, identity and the state of the court (decay)
  const REALM_LEVELS = [[1, L("A homeland", "一片家园")], [2, L("A region", "一个地区")], [4, L("A kingdom", "一个王国")], [7, L("An empire", "一个帝国")], [11, L("An empire of many peoples", "多民族大帝国")]];
  const realmName = n => tx(REALM_LEVELS.filter(x => n >= x[0]).pop()[1]);
  const IDENTITY_LEVELS = [[70, L("Unbroken", "完整")], [40, L("Strained", "受到冲击")], [15, L("Fading", "正在消逝")], [0, L("Nearly lost", "几近消失")]];
  const DECAY_LEVELS = [[0, L("Healthy", "健康")], [45, L("Strained", "吃紧")], [65, L("Corrupt", "腐败")], [85, L("Crumbling", "摇摇欲坠")]];
  const levelOf = (arr, v, desc) => tx((desc ? arr.find(x => v >= x[0]) : arr.filter(x => v >= x[0]).pop())[1]);
  H.ui.realmName = realmName;
  const hierName = v => tx(v < 20 ? L("Flat: nearly equal", "扁平：几乎人人平等") : v < 40 ? L("A few ranks", "少数几个等级") : v < 60 ? L("Layered", "层级分明") : v < 80 ? L("Many-layered", "等级森严") : L("Rigid orders of birth", "世袭等级固化"));
  const tensionName = v => tx(v < 20 ? L("in harmony", "和谐") : v < 35 ? L("uneasy", "隐有不满") : v < 50 ? L("class tension", "阶级矛盾") : L("class struggle", "阶级斗争"));
  function chipText(c) {
    switch (c.k) {
      case "realm": return `${tx(L("Realm", "疆域"))} ${sgn(c.v)}${c.n != null ? " → " + realmName(c.n) : ""}`;
      case "identity": return `${tx(L("Identity", "认同"))} ${sgn(c.v)}`;
      case "decay": return `${tx(L("Decay", "腐朽"))} ${sgn(c.v)}`;
      case "reservation": return tx(L("Confined to a reserved land", "被限制在保留地内"));
      case "hier": return `${tx(L("Hierarchy", "等级"))} ${sgn(c.v)}`;
      case "loyalty": return `${tx(L("Lords' loyalty", "诸侯忠诚"))} ${sgn(c.v)}`;
      case "kinNew": return tx(L("A kin people goes its own way: {r}", "一支同族自立门户：{r}"), { r: H.rivalName(S.rivals[c.r]) });
      case "kinJoin": return tx(L("They join {r}", "他们投奔了{r}"), { r: H.rivalName(S.rivals[c.r]) });
      case "kinBack": return tx(L("{r} rejoin your people", "{r}重新回归你的族群"), { r: H.rivalName(S.rivals[c.r]) });
      case "merged": return tx(L("{r} joins the union", "{r}加入了联盟"), { r: H.rivalName(S.rivals[c.r]) });
      case "kinSplitP": return tx(L("Part of the people goes its own way", "一部分族人将自立门户"));
      case "reuniteP": return tx(L("Reunite with your kin", "与同族重新合一"));
      case "loseColonies": return tx(L("The colonies are lost", "失去殖民地"));
      case "free": return tx(L("Foreign rule ends", "外族统治结束"));
      case "gamble": return tx(L("Uncertain outcome ({p}% chance)", "结果难料（成功率 {p}%）"), { p: Math.round(c.p * 100) });
      case "pop": return c.a != null ? `${tx(H.UI.pPop)} ${fmtNum(c.a)} → ${fmtNum(c.b)} (${pct(c.v)})` : `${tx(H.UI.pPop)} ${c.r ? pct(c.r[0]) + " ~ " + pct(c.r[1]) : pct(c.v)}`;
      case "famine": return `${tx(L("Harvest lost", "收成损失"))} ${c.r ? Math.round(c.r[0] * 100) + "–" + Math.round(c.r[1] * 100) + "%" : Math.round(c.v * 100) + "%"}`;
      case "stab": return `${tx(H.UI.pStab)} ${c.r ? sgn(c.r[0]) + " ~ " + sgn(c.r[1]) : sgn(c.v)}`;
      case "prosp": return `${tx(H.UI.pProsp)} ${sgn(c.v, 2)}`;
      case "prospMul": return `${tx(H.UI.pProsp)} ×${c.v}`;
      case "eco": return `${tx(H.UI.pEco)} ${sgn(c.v)}`;
      case "zeal": return `${tx(H.UI.pZeal)} ${sgn(c.v)}`;
      case "mod": {
        const lab = tx(MOD_LABEL[c.m] || c.m);
        if (c.m === "ecoT" || c.m === "stabT" || c.m === "zealT") return `${lab} ${sgn(c.v, Math.abs(c.v) < 1 ? 1 : 0)}${t("perTurn")}`;
        if (c.m === "prospT") return `${lab} ${sgn(c.v, 3)}${t("perTurn")}`;
        if (c.m === "fert") return `${lab} ${sgn(c.v, 1)}`;
        return `${lab} ${pct(c.v)}`;
      }
      case "focus": return `${tx(H.BRANCHES[c.br])} ${tx(L("research", "研究"))} ×${(+c.v).toFixed(2).replace(/0$/, "")}`;
      case "focusAll": return `${tx(L("All research", "全部研究"))} ×${c.v}`;
      case "timed": {
        const lab = tx(MOD_LABEL[c.m] || c.m);
        const val = ["ecoT", "stabT", "zealT"].includes(c.m) ? sgn(c.v, 1) + t("perTurn") : c.m === "prospT" ? sgn(c.v, 3) + t("perTurn") : pct(c.v);
        return `${lab} ${val} · ${tx(L("{n} turns", "{n} 回合"), { n: c.n })}`;
      }
      case "econ": return `${tx(H.UI.pEcon)}: ${tx(H.ECON[c.id].n)} (+${H.ECON[c.id].p})`;
      case "inst": return `${tx(L("Institution", "制度"))}: ${tx(H.INST[c.id].n)} (+${H.INST[c.id].p})`;
      case "tag": return `${tx(H.UI.newTag)}: ${tx(H.TAGS[c.id].n)}${c.lv ? " " + ROMAN[c.lv] : ""}`;
      case "untag": return `${tx(L("Trait lost", "失去特质"))}: ${tx(H.TAGS[c.id].n)}`;
      case "system": return `${tx(H.UI.system)} → ${tx(H.SYSTEMS[c.id].n)}`;
      case "idea": return `${tx(L("Idea", "思想"))}: ${tx(H.IDEAS[c.id].n)}`;
      case "tech": { const tc = H.TECHS[c.id]; return `${tx(H.UI.discovered)}: ${tx(tc.n)} (${tx(H.ERAS[tc.era].n)}, ${H.ERAS[tc.era].value})`; }
      case "res": return `${tx(L("Resource", "资源"))}: ${tx(H.RES[c.id])}`;
      case "rel": return `${tx(L("Relations with neighbours", "与邻邦的关系"))} ${sgn(c.v)}`;
      case "relOne": return `${tx(L("Relations with {r}", "与{r}的关系"), { r: H.rivalName(S.rivals[c.r]) })} ${sgn(c.v)}`;
      case "meet": return `${tx(L("First contact", "首次接触"))}: ${H.rivalName(S.rivals[c.r])}`;
      case "echo": return c.hint ? tx(c.hint) : t("echoGeneric");
      case "battle": return t("strength", { r: c.ratio.toFixed(2) });
      case "battleP": return tx(L("A battle: the outcome depends on your strength", "一场战斗：结果取决于你的实力"));
      case "result": return tx(RESULT[c.r]);
      case "restore": return tx(L("Dormant technologies restored ({n})", "雪藏的科技全部恢复（{n} 项）"), { n: c.n });
      case "vassal": return t("vassal");
      case "religion": return tx(L("An organized religion forms", "一个有组织的宗教形成了"));
      case "era": return t("eraBegins", { era: tx(H.ERAS[c.n].n) });
      case "techChance": return tx(L("Chance of a new technology", "有机会获得新科技"));
      case "freeTech": return tx(L("A new technology", "一项新科技"));
      case "note": return tx(c.t);
      case "nuke": return tx(L("Risk of nuclear annihilation", "有遭受核毁灭的风险"));
      default: return "";
    }
  }
  function chipCls(c) {
    let v = c.v;
    if (c.k === "pop" && c.r) v = c.r[0] + c.r[1];
    if (c.k === "stab" && c.r) v = c.r[0] + c.r[1];
    if (c.k === "famine" || c.k === "untag" || c.k === "vassal" || c.k === "nuke" || c.k === "reservation" || c.k === "loseColonies") return "neg";
    if (c.k === "decay") return c.v < 0 ? "pos" : "neg";
    if (c.k === "hier") return "neu";
    if (c.k === "free" || c.k === "kinBack" || c.k === "reuniteP" || c.k === "merged") return "pos";
    if (c.k === "kinNew" || c.k === "kinJoin" || c.k === "kinSplitP") return "neu";
    if (c.k === "gamble") return "neu";
    if (c.k === "result" && c.r === "gambleWin") return "pos";
    if (c.k === "result") return ["decisive", "win", "peace"].includes(c.r) ? "pos" : c.r === "tribute" || c.r === "stalemate" ? "neu" : "neg";
    if (c.k === "echo" || c.k === "battle" || c.k === "battleP" || c.k === "note") return "neu";
    if (c.k === "mod" || c.k === "timed") { if (goodWhenLow[c.m]) v = -v; return v > 0 ? "pos" : v < 0 ? "neg" : "neu"; }
    if (c.k === "focus" || c.k === "focusAll") return c.v >= 1 ? "pos" : "neg";
    if (c.k === "prospMul") return c.v >= 1 ? "pos" : "neg";
    if (typeof v === "number") return v > 0 ? "pos" : v < 0 ? "neg" : "neu";
    return "pos";
  }
  function chipsHtml(chips) {
    const list = (chips || []).filter(c => chipText(c));
    if (!list.length) return `<div class="chips"><span class="chip neu">${t("noEffect")}</span></div>`;
    return `<div class="chips">${list.map(c => `<span class="chip ${chipCls(c)}">${esc(chipText(c))}</span>`).join("")}</div>`;
  }
  H.ui.chipsHtml = chipsHtml;

  // Preview an effect object without applying it (for option buttons).
  function previewChips(s, fx) {
    if (typeof fx === "function") { try { fx = fx(s); } catch (e) { fx = {}; } }
    fx = fx || {};
    const out = [];
    const rng = v => Array.isArray(v) ? { r: v } : { v };
    if (fx.pop != null) out.push(Object.assign({ k: "pop" }, rng(fx.pop)));
    if (fx.famineHit != null) out.push({ k: "famine", r: fx.famineHit });
    if (fx.stab != null) out.push(Object.assign({ k: "stab" }, rng(fx.stab)));
    if (fx.prosp) out.push({ k: "prosp", v: fx.prosp });
    if (fx.prospMul) out.push({ k: "prospMul", v: fx.prospMul });
    if (fx.eco) out.push({ k: "eco", v: fx.eco });
    if (fx.zeal && s.religion) out.push({ k: "zeal", v: fx.zeal });
    ["food", "mil", "health", "growth", "K", "def", "famine", "disaster", "research", "landslide", "fert", "ecoT", "stabT", "prospT", "zealT", "immPox"].forEach(k => { if (fx[k]) out.push({ k: "mod", m: k, v: fx[k] }); });
    if (fx.focus) {
      const brs = Object.keys(fx.focus), same = brs.length >= 5 && brs.every(b => fx.focus[b] === fx.focus[brs[0]]);
      if (same) out.push({ k: "focusAll", v: fx.focus[brs[0]] }); else brs.forEach(br => out.push({ k: "focus", br, v: fx.focus[br] }));
    }
    if (fx.timed) fx.timed.forEach(x => out.push({ k: "timed", m: x.k, v: x.v, n: x.n }));
    if (fx.econ) [].concat(fx.econ).forEach(id => { if (!s.econ.includes(id)) out.push({ k: "econ", id }); });
    if (fx.inst) [].concat(fx.inst).forEach(id => { if ((s.inst[id] || 0) < H.INST[id].p) out.push({ k: "inst", id }); });
    if (fx.tag) [].concat(fx.tag).forEach(id => out.push({ k: "tag", id, lv: Math.min(3, (s.tags[id] || 0) + 1) }));
    if (fx.untag) [].concat(fx.untag).forEach(id => { if (s.tags[id]) out.push({ k: "untag", id }); });
    if (fx.system && fx.system !== s.system) out.push({ k: "system", id: fx.system });
    if (fx.idea) [].concat(fx.idea).forEach(id => { if (!s.ideas.includes(id)) out.push({ k: "idea", id }); });
    if (fx.tech) [].concat(fx.tech).forEach(id => { if (!s.techs.includes(id)) out.push({ k: "tech", id }); });
    if (fx.res) [].concat(fx.res).forEach(id => { if (!s.res[id]) out.push({ k: "res", id }); });
    if (fx.rel) out.push({ k: "rel", v: fx.rel });
    if (fx.techChance) out.push({ k: "techChance" });
    if (fx.battle) out.push({ k: "battleP" });
    if (fx.realm) out.push({ k: "realm", v: fx.realm });
    if (fx.loseColonies && s.colonies) out.push({ k: "loseColonies" });
    if (fx.identity) out.push({ k: "identity", v: fx.identity });
    if (fx.decay) out.push({ k: "decay", v: fx.decay });
    if (fx.decaySet != null && Math.round(fx.decaySet - (s.decay || 0))) out.push({ k: "decay", v: Math.round(fx.decaySet - (s.decay || 0)) });
    if (fx.free) out.push({ k: "free" });
    if (fx.loyalty) out.push({ k: "loyalty", v: fx.loyalty });
    if (fx.hier) out.push({ k: "hier", v: fx.hier });
    if (fx.kinSplit) out.push({ k: "kinSplitP" });
    if (fx.reunite) out.push({ k: "reuniteP" });
    if (fx.mergeEarth === "lead") out.push({ k: "note", t: L("Friendly nations merge into you", "友好国家并入你的国家") });
    if (fx.gamble) out.push({ k: "gamble", p: fx.gamble.p });
    if (fx.religion) out.push({ k: "religion" });
    if (fx.era != null && fx.era > s.era) out.push({ k: "era", n: fx.era });
    if (fx.defy || fx.brink) out.push({ k: "nuke" });
    if (fx.queue) out.push({ k: "echo", hint: L("Consequences will follow later", "日后会有后果") });
    return out;
  }
  function vagueHtml(chips) {
    const P = { pop: "pPop", famine: "pPop", stab: "pStab", prosp: "pProsp", prospMul: "pProsp", eco: "pEco", zeal: "pZeal", econ: "pEcon", inst: "pPol", system: "pPol", focus: "pTech", tech: "pTech" };
    const seen = {};
    chips.forEach(c => {
      let k = P[c.k]; if (c.k === "mod") k = { ecoT: "pEco", stabT: "pStab", prospT: "pProsp", research: "pTech", food: "pPop", growth: "pPop", health: "pPop", mil: "mil" }[c.m];
      if (!k || k === "mil") return;
      const cls = chipCls(c);
      seen[k] = seen[k] ? (seen[k] === cls ? cls : "neu") : cls;
    });
    const keys = Object.keys(seen);
    if (!keys.length) return "";
    return `<div class="chips">${keys.map(k => `<span class="chip ${seen[k]}">${seen[k] === "pos" ? "▲" : seen[k] === "neg" ? "▼" : "◆"} ${tx(H.UI[k])}</span>`).join("")}</div>`;
  }
  function optionEffects(s, fx) {
    if (H.settings.hints === "off") return "";
    const ch = previewChips(s, fx);
    return H.settings.hints === "vague" ? vagueHtml(ch) : chipsHtml(ch);
  }

  // ------------------------------------------------------------ title screen
  function renderTitle() {
    overlay = null;
    document.body.dataset.style = "title";
    const latest = H.latestSave();
    app().innerHTML = `
      <section class="screen title-screen">
        <div class="title-bg">${pic("A04", "bg")}</div>
        <div class="title-inner">
          <img class="logo" src="img/brand/title.png" alt="HUMANITAS">
          <p class="tagline">${t("tagline")}</p>
          <nav class="menu">
            ${button(t("newGame"), 'data-a="new"', "big")}
            ${button(t("continue"), 'data-a="continue"' + (latest ? "" : " disabled"), "big")}
            ${button(t("loadSaves"), 'data-a="load"', "big")}
            ${button(t("exportSaves"), 'data-a="export"', "big")}
            ${button(t("options"), 'data-a="options"', "big")}
          </nav>
          <p class="ver">${t("version", { v: H.VERSION })}${H.pwa && H.pwa.available() ? ` · <a href="#" class="install-link" data-a="install">${t("installApp")}</a>` : ""}</p>
          <p class="foot-link"><a href="https://mrwengkb.github.io/FeatureReq/?app=Humanitas" target="_blank" rel="noopener">${t("suggestFeature")}</a></p>
        </div>
      </section>`;
    app().onclick = e => {
      const a = e.target.closest("[data-a]"); if (!a || a.disabled) return;
      const act = a.dataset.a;
      if (act === "new") renderNewGame();
      if (act === "continue" && latest) startFrom(latest.save.state);
      if (act === "load") renderSaves("load", renderTitle);
      if (act === "export") renderExport(renderTitle);
      if (act === "options") renderOptions(renderTitle);
      if (act === "install") { e.preventDefault(); H.pwa.install(); }
    };
  }
  H.ui.renderTitle = renderTitle;

  // ------------------------------------------------------------ new game
  function renderNewGame() {
    const diffs = ["random", "gentle", "standard", "harsh", "brutal"];
    const key = { random: "diffRandom", gentle: "diffGentle", standard: "diffStandard", harsh: "diffHarsh", brutal: "diffBrutal" };
    app().innerHTML = `
      <section class="screen page">
        <header class="page-head">${button("‹ " + t("back"), 'data-a="back"', "ghost small")}<h1>${t("ngTitle")}</h1></header>
        <div class="panel">
          <label class="field"><span>${t("ngName")}</span><input id="ng-name" maxlength="40" placeholder="${esc(t("ngNamePh"))}"></label>
          <h3>${t("ngDifficulty")}</h3>
          <div class="diff-list">
            ${diffs.map((d, i) => `<label class="diff"><input type="radio" name="diff" value="${d}" ${i === 0 ? "checked" : ""}><span><b>${t(key[d])}</b><small>${t(key[d] + "D")}</small></span></label>`).join("")}
          </div>
          <div class="row end">${button(t("begin"), 'data-a="begin"', "big")}</div>
        </div>
      </section>`;
    app().onclick = e => {
      const a = e.target.closest("[data-a]"); if (!a) return;
      if (a.dataset.a === "back") renderTitle();
      if (a.dataset.a === "begin") {
        const people = $("#ng-name").value.trim();
        const diff = (document.querySelector('input[name="diff"]:checked') || {}).value || "random";
        S = H.newGame({ people, diff });
        track("new_game", { difficulty: diff, environment: S.env });
        renderGame();
      }
    };
  }

  // ------------------------------------------------------------ game screen
  function startFrom(state) { S = state; if (H.migrate) H.migrate(S); renderGame(); }
  H.ui.startFrom = startFrom;

  function peopleName() { return S.people || t("defaultPeople"); }

  function renderGame() {
    overlay = null;
    document.body.dataset.style = H.ERAS[S.era].style;
    app().innerHTML = `
      <section class="screen game">
        <header class="hud-top">
          <div class="hud-era"><b>${esc(tx(H.ERAS[S.era].n))}</b><span>${esc(fmtYear(S.year))} · ${t("turn", { n: Math.max(1, S.turn) })}</span></div>
          <div class="hud-btns">${button("☰", 'data-a="civ" title="' + esc(t("civ")) + '"', "icon-btn")}${button("⚙", 'data-a="menu" title="' + esc(t("menu")) + '"', "icon-btn")}</div>
        </header>
        <div class="stats">${statsHtml()}</div>
        <main class="stage" id="stage"></main>
      </section>`;
    app().onclick = onGameClick;
    renderStep();
  }
  H.ui.renderGame = renderGame;

  function statsHtml() {
    if (S.step && S.step.k === "start") return "";
    const c = H.calc(S);
    const items = [
      ["D01", "pPop", fmtNum(S.pop), "pop"], ["D02", "pTech", fmtNum(c.T), "tech"], ["D03", "pEcon", fmtNum(c.E), "econ"],
      ["D04", "pPol", fmtNum(c.G), "pol"], ["D28", "pEco", Math.round(S.eco), "eco"], ["D05", "pStab", Math.round(S.stab), "stab"],
      ["D06", "pProsp", "×" + S.prosp.toFixed(2), "prosp"]
    ];
    if (S.religion) items.push(["D07", "pZeal", Math.round(S.zeal), "zeal"]);
    return items.map(i => `<button class="stat" data-a="stat" data-s="${i[3]}" title="${esc(t(i[1]))}">${icon(i[0])}<span><small>${t(i[1])}</small><b>${i[2]}</b></span></button>`).join("");
  }
  function refreshHud() {
    const st = $(".stats"); if (st) st.innerHTML = statsHtml();
    const he = $(".hud-era"); if (he) he.innerHTML = `<b>${esc(tx(H.ERAS[S.era].n))}</b><span>${esc(fmtYear(S.year))} · ${t("turn", { n: Math.max(1, S.turn) })}</span>`;
    document.body.dataset.style = H.ERAS[S.era].style;
  }

  function stage(html) {
    const st = $("#stage");
    st.innerHTML = html;
    if (H.settings.anim) { st.classList.remove("fade"); void st.offsetWidth; st.classList.add("fade"); }
    window.scrollTo({ top: 0, behavior: H.settings.anim ? "smooth" : "auto" });
  }

  function renderStep() {
    refreshHud();
    const st = S.step;
    if (!st) { H.startTurn(S); return renderStep(); }
    if (st.k === "start") return stepStart();
    if (st.k === "decision") return stepDecision();
    if (st.k === "ripple") return stepRipple();
    if (st.k === "religion") return stepReligion();
    if (st.k === "event") return stepEvent();
    if (st.k === "advance") return stepAdvance();
    if (st.k === "era") return stepEra();
    if (st.k === "end") return stepEnd();
  }

  function stepStart() {
    const e = H.ENVS[S.env], c = H.CLIMS[S.clim], g = H.GEOS[S.geo];
    stage(`
      <article class="card reveal">
        <h2>${t("yourHome")}</h2>
        ${pic(e.img, "wide", tx(e.n))}
        <p class="lead"><i>“${esc(tx(e.d))} ${esc(tx(c.d))} ${esc(tx(g.d))}”</i></p>
        <dl class="place">
          <div><dt>${t("environment")}</dt><dd>${esc(tx(e.n))}</dd></div>
          <div><dt>${t("geology")}</dt><dd>${esc(tx(g.n))}</dd></div>
          <div><dt>${t("climate")}</dt><dd class="with-badge">${c.icon ? `<img class="icon badge" src="${imgSrc(c.icon)}" alt="" onerror="this.remove()">` : ""}${esc(tx(c.n))}</dd></div>
        </dl>
        <p class="story">${esc(tx(H.ERAS[0].intro))}</p>
        <div class="row end">${button(t("startJourney"), 'data-a="begin"', "big")}</div>
      </article>`);
  }

  function stepDecision() {
    const d = H.DECISION_BY_ID[S.step.id];
    const opts = d.opts.map((o, i) => {
      const ok = H.optionOk(S, o);
      if (d.cards) {
        return `<button class="opt-card ${ok ? "" : "locked"}" data-a="choose" data-i="${i}" ${ok ? "" : "disabled"}>
          ${pic(o.img, "square", tx(o.t))}<b>${esc(tx(o.t))}</b>${o.d ? `<small>${esc(tx(o.d))}</small>` : ""}${optionEffects(S, o.fx)}</button>`;
      }
      return `<button class="opt ${ok ? "" : "locked"}" data-a="choose" data-i="${i}" ${ok ? "" : "disabled"}>
        <b>${esc(tx(o.t))}</b>${o.d ? `<small>${esc(tx(o.d))}</small>` : ""}${ok ? optionEffects(S, o.fx) : `<small class="lock">🔒 ${esc(tx(o.lock || H.UI.locked))}</small>`}</button>`;
    }).join("");
    stage(`
      <article class="card decision">
        <div class="kicker">${t("decision")}</div>
        <h2>${esc(tx(d.t))}</h2>
        <p class="story">${esc(tx(d.q))}</p>
        <div class="${d.cards ? "opt-grid" : "opt-list"}">${opts}</div>
      </article>`);
  }

  function stepRipple() {
    const st = S.step, d = H.DECISION_BY_ID[st.id], o = d.opts[st.opt];
    const imm = st.chips.filter(c => !["tag", "echo"].includes(c.k));
    const tags = st.chips.filter(c => c.k === "tag");
    const echoes = st.chips.filter(c => c.k === "echo");
    stage(`
      <article class="card ripple">
        <div class="kicker">${t("ripple")}</div>
        <h2>${esc(tx(o.t))}</h2>
        ${o.img ? pic(o.img, "square small") : ""}
        <h4>${t("immediate")}</h4>${chipsHtml(imm)}
        ${tags.length ? `<h4>${t("newTag")}</h4>${chipsHtml(tags)}` : ""}
        ${echoes.length ? `<h4>${t("echoes")}</h4><ul class="echoes">${echoes.map(c => `<li>“${esc(chipText(c))}”</li>`).join("")}</ul>` : ""}
        <div class="row end">${button(t("continueBtn"), 'data-a="next"', "big")}</div>
      </article>`);
  }

  function stepReligion() {
    const lean = H.religionLean(S);
    const types = Object.keys(H.REL_TYPES);
    stage(`
      <article class="card">
        <div class="kicker">${t("religion")}</div>
        <h2>${tx(L("A faith takes shape", "一种信仰正在成形"))}</h2>
        <p class="story">${tx(L("Priests, prophets and believers gather around a shared story. What kind of faith will it be?", "祭司、先知与信众围绕着一个共同的故事聚集起来。它会成为一种什么样的信仰？"))}</p>
        <div class="opt-list">${types.map(k => {
          const r = H.REL_TYPES[k];
          return `<button class="opt with-icon" data-a="religion" data-k="${k}">${icon(r.icon, "medal")}<span><b>${esc(tx(r.n))}${k === lean ? ` <em class="tagline-s">· ${tx(L("your folk beliefs lean this way", "你们的民间信仰倾向于此"))}</em>` : ""}</b><small>${esc(tx(r.d))}</small></span></button>`;
        }).join("")}</div>
      </article>`);
  }

  function stepEvent() {
    const st = S.step, ev = H.eventOf(st);
    const params = { rival: st.rival != null ? H.rivalName(S.rivals[st.rival]) : "", res: "" };
    let body = "";
    if (!st.done) {
      if (ev.war) {
        body = `<h4>${t("respond")}</h4><div class="opt-list">${H.warStances(S, ev.war).map((sc, i) => `<button class="opt" data-a="evchoose" data-i="${i}"><b>${esc(tx(H.STANCES[sc.id]))}</b><small>${esc(tx(STANCE_HINT[sc.id]))}</small></button>`).join("")}</div>`;
      } else {
        body = `<h4>${t("respond")}</h4><div class="opt-list">${ev.opts.map((o, i) => {
          const ok = H.optionOk(S, o);
          return `<button class="opt ${ok ? "" : "locked"}" data-a="evchoose" data-i="${i}" ${ok ? "" : "disabled"}><b>${esc(tx(o.t))}</b>${ok ? (o.fx ? optionEffects(S, o.fx) : "") : `<small class="lock">🔒 ${esc(tx(o.lock || H.UI.locked))}</small>`}</button>`;
        }).join("")}</div>`;
      }
    } else {
      const chosen = st.choice != null ? (ev.war ? tx(H.STANCES[H.warStances(S, ev.war)[st.choice] ? H.warStances(S, ev.war)[st.choice].id : "fight"]) : tx(ev.opts[st.choice].t)) : "";
      body = `${chosen ? `<p class="chosen">→ ${esc(chosen)}</p>` : ""}${chipsHtml(st.chips)}<div class="row end">${button(t("continueBtn"), 'data-a="next"', "big")}</div>`;
    }
    const title = st.idea ? tx(ev.t) : tx(ev.t, params);
    const text = st.idea ? `<b>${esc(tx(ev.x))}</b>. ${esc(ideaBlurb(st.idea))}` : esc(tx(ev.x, params));
    stage(`
      <article class="card event k-${ev.kind}">
        <div class="kicker">${t("events")}</div>
        ${pic(ev.img, "wide", title)}
        <h2>${esc(title)}</h2>
        <p class="story">${text}</p>
        ${body}
      </article>`);
  }
  const STANCE_HINT = {
    fight: L("Full battle; the stronger side wins.", "全力一战，强者胜出。"),
    fortify: L("Walls and terrain multiply defence; some fields are lost.", "城墙与地形大幅提升防御，但会损失一些田地。"),
    tribute: L("No battle; Prosperity and Stability fall, and they may return.", "不必交战；繁荣度与稳定度下降，对方可能再来。"),
    negotiate: L("A chance to avoid war; friendly ties help.", "有机会避免战争，友好关系有帮助。"),
    mercs: L("Stronger army for gold; a small risk of betrayal.", "花钱换来更强的军队，有小概率被背叛。"),
    flee: L("Lose some people, but no battle.", "损失一些族人，但避免交战。")
  };
  function ideaBlurb(id) {
    const d = H.IDEAS[id];
    const ch = [];
    if (d.m) Object.keys(d.m).forEach(k => { if (MOD_LABEL[k]) ch.push(chipText({ k: "mod", m: k, v: d.m[k] })); });
    if (d.br) Object.keys(d.br).forEach(b => ch.push(chipText({ k: "focus", br: b, v: d.br[b] })));
    if (d.z) ch.push(chipText({ k: "zeal", v: d.z }));
    if (d.inst) ch.push(chipText({ k: "inst", id: d.inst }));
    return ch.join(" · ");
  }

  function stepAdvance() {
    const r = S.step.rep || { techs: [], notes: [] };
    const notes = (r.notes || []).map(n => {
      if (n.k === "darkAge") return `${pic("J05", "wide", t("darkAge"))}<p class="warn">${tx(L("A Dark Age falls. Technologies of this age are shelved, not lost: they survive in ruins, texts and the memory of a few.", "黑暗时代降临。这个时代的科技被雪藏而非失传：它们留存在废墟、典籍和少数人的记忆里。"))}</p>`;
      if (n.k === "ecoCollapse") return `<p class="warn">${tx(L("Ecological collapse: the land can no longer feed the people.", "生态崩溃：土地再也养活不了人民。"))}</p>`;
      if (n.k === "resTrade") return `<p>${tx(L("Traders from far away bring {res}.", "远方的商人带来了{res}。"), { res: tx(H.RES[n.id]) })}</p>`;
      if (n.k === "kinDrift") return `<p>${tx(L("Your former kin have drifted apart. They now call themselves {r}, a people of their own.", "你们昔日的同族渐行渐远。他们如今自称{r}，成了一个独立的民族。"), { r: esc(H.rivalName(S.rivals[n.r])) })}</p>`;
      if (n.k === "breakaway") return `<p class="warn">${tx(L("An overstretched province breaks away and goes its own way.", "一个难以控制的行省脱离了统治，自立门户。"))}</p>`;
      if (n.k === "independence") return `<p class="good">${tx(L("Your people throw off foreign rule.", "你的族群摆脱了外族统治。"))}</p>`;
      return "";
    }).join("");
    const tgt = S.target ? H.TECHS[S.target] : null;
    stage(`
      <article class="card advance">
        <div class="kicker">${t("advancement")}</div>
        <h2>${esc(fmtYear(S.year))}</h2>
        <div class="chips">
          <span class="chip ${r.popB >= r.popA ? "pos" : "neg"}">${t("popChange", { a: fmtNum(r.popA), b: fmtNum(r.popB) })}</span>
          ${r.dEco ? `<span class="chip ${r.dEco > 0 ? "pos" : "neg"}">${tx(H.UI.pEco)} ${sgn(r.dEco)}</span>` : ""}
          <span class="chip neu">${tx(L("Research", "研究"))} +${r.rp || 0}</span>
        </div>
        ${r.techs.length ? `<h4>${t("discovered")}</h4><ul class="techs">${r.techs.map(id => `<li><b>${esc(tx(H.TECHS[id].n))}</b> <small>${esc(tx(H.BRANCHES[H.TECHS[id].br]))} · ${esc(tx(H.ERAS[H.TECHS[id].era].n))} · ${H.ERAS[H.TECHS[id].era].value}</small></li>`).join("")}</ul>` : ""}
        ${notes}
        ${tgt ? `<p class="muted">${t("researching", { t: tx(tgt.n) })}</p>` : ""}
        <div class="row end">${button(t("nextTurn"), 'data-a="next"', "big")}</div>
      </article>`);
    if (H.settings.autosave) H.writeSave("auto", S);
  }

  function stepEra() {
    const st = S.step, e = H.ERAS[st.to];
    const sysNew = Object.keys(H.SYSTEMS).filter(k => H.SYSTEMS[k].era === st.to).map(k => tx(H.SYSTEMS[k].n));
    const carry = Object.keys(S.tags).map(k => tx(H.TAGS[k].n) + " " + ROMAN[S.tags[k]]);
    track("era_reached", { era: st.to, turn: S.turn });
    stage(`
      <article class="card era">
        <div class="kicker">${t("newEra")}</div>
        ${st.ms ? pic(st.ms, "wide", tx(e.n)) : ""}
        <h2 class="era-title">${esc(t("eraBegins", { era: tx(e.n) }))}</h2>
        <p class="story">${esc(tx(e.intro))}</p>
        ${pic(e.banner, "wide banner", tx(e.n))}
        <p class="muted">${t("yearsPerTurn", { n: fmtNum(e.step) })} · ${tx(L("Technologies of this era are worth {v}", "本时代科技每项价值 {v}"), { v: e.value })}</p>
        ${sysNew.length ? `<h4>${t("nowAvailable")}</h4><p>${esc(sysNew.join(" · "))}</p>` : ""}
        ${carry.length ? `<h4>${t("carryForward")}</h4><p>${esc(carry.join(" · "))}</p>` : ""}
        <div class="row end">${button(t("continueBtn"), 'data-a="next"', "big")}</div>
      </article>`);
  }

  function stepEnd() {
    const type = S.step.type;
    const c = H.calc(S);
    const title = type === "victory" ? t("victory") : t("gameOver");
    const text = { victory: t("victoryText"), extinction: t("endExtinction"), absorbed: t("endAbsorbed"), nuclear: t("endNuclear") }[type];
    const img = { victory: "J01", extinction: "J02", absorbed: "J03", nuclear: "J04" }[type];
    const leg = H.legacyTitle(S);
    const fc = H.furthestChoices(S);
    const timeline = S.log.filter(x => ["era", "religion", "battle", "dark", "system", "vassal", "independence", "rivalBomb", "over", "breakaway", "reservation", "kinSplit", "kinDrift", "kinBack", "merged"].includes(x.k) || (x.k === "ev" && H.EVENT_BY_ID[x.id] && ["disaster", "disease", "war"].includes(H.EVENT_BY_ID[x.id].cat)));
    if (!S.endTracked) { track("game_end", { result: type, era: S.era, turn: S.turn }); S.endTracked = true; }
    H.writeSave("auto", S);
    stage(`
      <article class="card chronicle">
        <div class="kicker">${t("chronicle")}</div>
        ${pic(img, "wide", title)}
        <h2>${esc(title)}</h2>
        <p class="story">${esc(text)}</p>
        <p class="legacy">${t("legacy")}: <b>${esc(leg ? tx(leg) : peopleName())}</b></p>
        <h4>${t("finalState")}</h4>
        <div class="chips">
          <span class="chip neu">${tx(H.UI.pPop)} ${fmtNum(S.pop)}</span><span class="chip neu">${tx(H.UI.pTech)} ${fmtNum(c.T)}</span>
          <span class="chip neu">${tx(H.UI.pEcon)} ${fmtNum(c.E)}</span><span class="chip neu">${tx(H.UI.pPol)} ${fmtNum(c.G)}</span>
          <span class="chip neu">${tx(H.UI.pEco)} ${Math.round(S.eco)}</span><span class="chip neu">${t("turnsPlayed", { n: S.turn })}</span>
        </div>
        ${fc.length ? `<h4>${t("furthest")}</h4><ol class="furthest">${fc.map(x => { const d = H.DECISION_BY_ID[x.src.dec]; return `<li><b>${esc(tx(d.opts[x.src.opt].t))}</b> <small>(${esc(tx(d.t))}, ${t("turn", { n: x.src.turn })}) → ${esc(tx(H.TAGS[x.t].n))} ${ROMAN[S.tags[x.t]]}</small></li>`; }).join("")}</ol>` : ""}
        <h4>${t("timeline")}</h4>
        <ul class="timeline">${timeline.map(x => `<li><span>${esc(fmtYear(x.year))}</span> ${esc(logText(x))}</li>`).join("")}</ul>
        ${type === "victory" ? `<div class="frontier-teaser">
          <div class="kicker">${tx(L("Your story can go on", "你的故事还可以继续"))}</div>
          <h3>${tx(L("Beyond the AI Age lies the Frontier", "AI 时代之后，是前沿"))}</h3>
          <p>${tx(L("{n} new technologies, from fusion power to starships. Colonies on other worlds, and the question of who governs them. A union of the home world, children born under another sky, and perhaps an answer from the stars.", "{n} 项新科技，从核聚变到星际飞船。其他世界上的殖民地，以及由谁来治理它们的难题。母星的联合、在另一片天空下出生的孩子，也许还有来自群星的回应。"), { n: H.TECH_LIST.filter(x => x.frontier).length })}</p>
        </div>` : ""}
        <div class="row end">
          ${type === "victory" ? button(t("toTitle"), 'data-a="totitle"', "ghost") + button(t("endless"), 'data-a="endless"', "big") : button(t("toTitle"), 'data-a="totitle"', "big")}
        </div>
      </article>`);
  }

  function logText(x) {
    switch (x.k) {
      case "era": return t("eraBegins", { era: tx(H.ERAS[x.n].n) });
      case "dec": { const d = H.DECISION_BY_ID[x.id]; return d ? `${tx(d.t)} → ${tx(d.opts[x.opt].t)}` : ""; }
      case "ev": { const e = H.EVENT_BY_ID[x.id]; return e ? tx(e.t, { rival: "", res: "" }) : ""; }
      case "tech": return `${t("discovered")}: ${tx(H.TECHS[x.id].n)}`;
      case "econ": return `${tx(H.UI.pEcon)}: ${tx(H.ECON[x.id].n)}`;
      case "system": return `${t("system")} → ${tx(H.SYSTEMS[x.id].n)}`;
      case "idea": return `${tx(L("Idea", "思想"))}: ${tx(H.IDEAS[x.id].n)}`;
      case "religion": return `${tx(L("A religion is founded", "宗教建立"))}: ${S.religion ? H.religionName(S.religion) : ""} (${tx(H.REL_TYPES[x.type].n)})`;
      case "battle": return tx(L("Battle", "战斗")) + ": " + tx(RESULT[x.r] || L("", ""));
      case "dark": return t("darkAge");
      case "restore": return tx(L("Dormant knowledge restored", "雪藏的知识恢复了"));
      case "meet": return `${tx(L("First contact", "首次接触"))}: ${H.rivalName(S.rivals[x.r])}`;
      case "vassal": return t("vassal");
      case "independence": return tx(L("Independence regained", "重获独立"));
      case "breakaway": return tx(L("A province breaks away", "一个行省脱离统治"));
      case "kinSplit": return tx(L("A kin people goes its own way: {r}", "一支同族自立门户：{r}"), { r: H.rivalName(S.rivals[x.r]) });
      case "kinDrift": return tx(L("Former kin become a separate people: {r}", "昔日同族成为独立民族：{r}"), { r: H.rivalName(S.rivals[x.r]) });
      case "kinBack": return tx(L("Kin reunited", "同族重新合一"));
      case "merged": return tx(L("{r} joins the union", "{r}加入了联盟"), { r: H.rivalName(S.rivals[x.r]) });
      case "reservation": return tx(L("Confined to a reserved land", "被限制在保留地内"));
      case "realm": return `${tx(L("Realm", "疆域"))} ${sgn(x.v)} → ${realmName(x.n)}`;
      case "rivalBomb": return tx(L("{r} builds the bomb", "{r}造出了原子弹"), { r: H.rivalName(S.rivals[x.r]) });
      case "over": return t("gameOver");
      default: return "";
    }
  }

  // ------------------------------------------------------------ game clicks
  function onGameClick(e) {
    const a = e.target.closest("[data-a]"); if (!a || a.disabled) return;
    const act = a.dataset.a;
    if (act === "begin") { H.startTurn(S); renderStep(); }
    else if (act === "choose") { H.choose(S, +a.dataset.i); renderStep(); }
    else if (act === "next") { H.next(S); renderStep(); }
    else if (act === "evchoose") { H.eventChoose(S, +a.dataset.i); renderStep(); }
    else if (act === "religion") { H.foundReligion(S, a.dataset.k); S.step.chosen = a.dataset.k; H.next(S); toast(tx(L("{n} is founded.", "{n}建立了。"), { n: H.religionName(S.religion) })); renderStep(); }
    else if (act === "menu") openMenu();
    else if (act === "civ" || act === "stat") openCiv(act === "stat" ? a.dataset.s : null);
    else if (act === "endless") { S.endless = true; S.over = null; H.next(S); renderStep(); }
    else if (act === "totitle") { renderTitle(); }
  }

  // ------------------------------------------------------------ pause menu
  function openMenu() {
    const n = el(`<div class="modal-back"><div class="modal menu-modal">
      <h3>${t("menu")}</h3>
      ${button(t("resume"), 'data-m="resume"', "big")}
      ${button(t("save"), 'data-m="save"', "big")}
      ${button(t("load"), 'data-m="load"', "big")}
      ${button(t("exportSaves"), 'data-m="export"', "big")}
      ${button(t("options"), 'data-m="options"', "big")}
      ${button(t("quitTitle"), 'data-m="quit"', "big ghost")}
    </div></div>`);
    document.body.appendChild(n);
    n.addEventListener("click", e => {
      const m = e.target.getAttribute("data-m");
      if (e.target === n || m === "resume") return n.remove();
      if (!m) return;
      n.remove();
      if (m === "save") renderSaves("save", renderGame);
      if (m === "load") renderSaves("load", renderGame);
      if (m === "export") renderExport(renderGame);
      if (m === "options") renderOptions(renderGame);
      if (m === "quit") { if (H.settings.autosave) H.writeSave("auto", S); renderTitle(); }
    });
  }

  // ------------------------------------------------------------ civilization drawer
  function openCiv(focus) {
    const tabs = [["tags", "tabTags"], ["tech", "tabTech"], ["society", "tabSociety"], ["rivals", "tabRivals"], ["log", "tabLog"]];
    let cur = focus === "tech" ? "tech" : (focus === "pol" || focus === "econ" || focus === "zeal" || focus === "stab" || focus === "prosp" || focus === "pop" || focus === "eco") ? "society" : "tags";
    const n = el(`<div class="drawer-back"><aside class="drawer">
      <header><h3>${esc(peopleName())}</h3>${button("✕", 'data-d="close"', "icon-btn")}</header>
      <nav class="tabs">${tabs.map(x => `<button data-tab="${x[0]}">${t(x[1])}</button>`).join("")}</nav>
      <div class="drawer-body"></div></aside></div>`);
    document.body.appendChild(n);
    const body = n.querySelector(".drawer-body");
    function show(tab) {
      cur = tab;
      n.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
      body.innerHTML = civTab(tab);
    }
    n.addEventListener("click", e => {
      if (e.target === n || e.target.closest('[data-d="close"]')) return n.remove();
      const tb = e.target.closest("[data-tab]"); if (tb) show(tb.dataset.tab);
    });
    show(cur);
  }
  function civTab(tab) {
    const c = H.calc(S);
    if (tab === "tags") {
      const ks = Object.keys(S.tags);
      if (!ks.length) return `<p class="muted">${t("noTags")}</p>`;
      return `<ul class="list">${ks.map(k => `<li><b>${esc(tx(H.TAGS[k].n))} ${ROMAN[S.tags[k]]}</b>${H.TAGS[k].leg ? `<small>${esc(tx(H.TAGS[k].leg))}</small>` : ""}</li>`).join("")}</ul>`;
    }
    function remainingTech() {
      const pool = H.TECH_LIST.filter(x => !S.techs.includes(x.id) && (x.frontier ? S.endless : x.era === S.era || (x.era === S.era + 1 && H.techAvailable(S, x))));
      const total = H.TECH_LIST.filter(x => x.frontier ? S.endless : x.era === S.era).length;
      const head = S.era >= 9 && S.endless ? tx(L("Still to discover (AI Age and Frontier)", "尚待发现（AI 时代与前沿）")) : tx(L("Still to discover in {era}", "{era}尚待发现"), { era: tx(H.ERAS[S.era].n) });
      if (!pool.length) {
        const msg = S.era >= 9 && S.endless ? L("The tech tree is complete. Every technology has been discovered.", "科技树已全部完成，所有科技均已发现。")
          : S.era >= 9 ? L("Every technology of this age has been discovered. Choose \u201cContinue to the Frontier\u201d after your victory to unlock the Frontier.", "这个时代的科技已全部发现。胜利后选择「继续前往前沿」，可解锁前沿科技。")
          : L("Every technology of this age has been discovered.", "这个时代的科技已全部发现。");
        return `<h4>${esc(head)}</h4><p class="muted">${esc(tx(msg))}</p>`;
      }
      const items = pool.map(x => {
        let st;
        if (S.target === x.id) st = tx(L("researching now", "正在研究"));
        else if (H.techAvailable(S, x)) st = tx(L("can be researched", "可以研究"));
        else {
          const need = x.req.filter(r => !S.techs.includes(r)).map(r => tx(H.TECHS[r].n));
          if (x.res && !S.res[x.res]) need.push(tx(H.RES[x.res]));
          if (x.trig && x.era > S.era) need.push(tx(L("more of this age's techs", "更多本时代科技")));
          st = need.length ? tx(L("needs {x}", "需要{x}"), { x: need.join(tx(L(", ", "、"))) }) : tx(L("not yet available", "尚不可研究"));
        }
        const next = x.era > S.era ? ` <small>(${esc(tx(H.ERAS[x.era].n))})</small>` : "";
        return `<li><b>${esc(tx(x.n))}</b>${next} <small>· ${esc(st)}</small></li>`;
      });
      return `<h4>${esc(head)} <small>(${pool.filter(x => x.era <= S.era || x.frontier).length}/${total})</small></h4><ul class="remaining">${items.join("")}</ul>`;
    }
    if (tab === "tech") {
      const tgt = S.target ? H.TECHS[S.target] : null;
      let html = `<p><b>${t("techIndex", { n: fmtNum(c.T) })}</b></p>${tgt ? `<p class="muted">${t("researching", { t: tx(tgt.n) })}</p>` : ""}`;
      html += remainingTech();
      html += `<h4>${tx(L("Research focus", "研究方向"))}</h4><div class="chips">${Object.keys(H.BRANCHES).map(b => `<span class="chip neu">${tx(H.BRANCHES[b])} ×${H.branchMult(S, b).toFixed(2)}</span>`).join("")}</div>`;
      for (let e = S.era; e >= 0; e--) {
        if (e === 9) {
          const fr = H.TECH_LIST.filter(x => x.frontier && S.techs.includes(x.id));
          if (fr.length) html += `<h4>${tx(L("Frontier", "前沿"))} <small>(${fr.length}/${H.TECH_LIST.filter(x => x.frontier).length})</small></h4><p class="techline">${fr.map(x => esc(tx(x.n))).join(" · ")}</p>`;
        }
        const list = H.TECH_LIST.filter(x => x.era === e && !x.frontier && S.techs.includes(x.id));
        if (!list.length) continue;
        html += `<h4>${esc(tx(H.ERAS[e].n))} <small>(${H.ERAS[e].value})</small></h4><p class="techline">${list.map(x => `<span class="${S.dormant.includes(x.id) ? "dormant" : ""}">${esc(tx(x.n))}${S.dormant.includes(x.id) ? " (" + t("dormant") + ")" : ""}</span>`).join(" · ")}</p>`;
      }
      return html;
    }
    if (tab === "society") {
      const sysd = H.SYSTEMS[S.system];
      const zl = H.ZEAL_LEVELS[H.zealLevel(S.zeal)], ecl = H.ECO_LEVELS[H.ecoLevel(S.eco)];
      return `
        <h4>${t("pPop")}</h4><p>${fmtNum(S.pop)} · ${t("carrying")} ${fmtNum(c.K)} · ${t("lifeExp")} ${Math.round(c.le)} · ${t("fertility")} ${c.fert.toFixed(1)}${S.ageing ? " · " + tx(L("Ageing Society", "老龄化社会")) + " " + ROMAN[S.ageing] : ""}</p>
        <h4>${t("pEco")}</h4><p>${Math.round(S.eco)} · ${esc(tx(ecl.n))}</p>
        <h4>${t("system")}</h4><p><b>${esc(tx(sysd.n))}</b> <small>${esc(tx(sysd.s))}</small>${S.darkAge ? ` · <span class="warn">${t("darkAge")}</span>` : ""}${S.flags.vassal ? ` · <span class="warn">${t("vassal")}</span>` : ""}</p>
        <h4>${tx(L("Realm", "疆域"))}</h4><p><b>${esc(realmName(S.realm || 1))}</b> · ${tx((S.realm || 1) === 1 ? L("1 land", "1 块土地") : L("{n} lands", "{n} 块土地"), { n: S.realm || 1 })}${S.colonies ? tx(L(", {c} of them colonies", "，其中 {c} 块为殖民地"), { c: S.colonies }) : ""} · ${tx(L("can govern {c} at home", "本土可治理 {c} 块"), { c: H.realmCap(S) })}${H.overreach(S) > 0.2 ? ` · <span class="warn">${tx(L("overstretched", "过度扩张"))}</span>` : ""}${S.flags.reservation ? ` · <span class="warn">${tx(L("confined to a reserved land", "被限制在保留地内"))}</span>` : ""}${S.system === "feudal" ? ` · ${tx(L("lords' loyalty {n}", "诸侯忠诚 {n}"), { n: Math.round(S.loyalty == null ? 70 : S.loyalty) })}` : ""}</p>
        <h4>${tx(L("Social order", "社会秩序"))}</h4><p>${esc(hierName(S.hier == null ? 30 : S.hier))} (${Math.round(S.hier == null ? 30 : S.hier)}) · ${esc(tensionName(H.tension(S)))}</p>
        <h4>${tx(L("Cultural identity", "文化认同"))}</h4><p>${Math.round(S.identity == null ? 100 : S.identity)} · ${esc(levelOf(IDENTITY_LEVELS, S.identity == null ? 100 : S.identity, true))}</p>
        <h4>${tx(L("Court and land (decay)", "朝政与土地（腐朽度）"))}</h4><p>${H.DYNASTIC.includes(S.system) ? `${Math.round(S.decay || 0)} · ${esc(levelOf(DECAY_LEVELS, S.decay || 0))}` : esc(tx(L("No ruling dynasty", "没有世袭王朝")))}${S.flags.unequal ? ` · <span class="warn">${tx(L("unequal treaties", "不平等条约"))}</span>` : ""}</p>
        <h4>${t("pStab")} / ${t("pProsp")}</h4><p>${Math.round(S.stab)} / ×${S.prosp.toFixed(2)}</p>
        <h4>${t("institutions")} (${fmtNum(c.Gbase)})</h4><p>${Object.keys(S.inst).map(k => esc(tx(H.INST[k].n))).join(" · ")}</p>
        <h4>${t("economy")} (${fmtNum(c.Ebase)})</h4><p>${S.econ.map(k => esc(tx(H.ECON[k].n))).join(" · ")}</p>
        <h4>${t("religion")}</h4><p>${S.religion ? `${icon(H.REL_TYPES[S.religion.type].icon, "mini")} <b>${esc(H.religionName(S.religion))}</b> (${esc(tx(H.REL_TYPES[S.religion.type].n))}) · ${t("pZeal")} ${Math.round(S.zeal)} · ${esc(tx(zl.n))}` : t("noReligion")}</p>
        <h4>${t("ideas")}</h4><p>${S.ideas.map(k => esc(tx(H.IDEAS[k].n))).join(" · ")}</p>
        <h4>${t("resources")}</h4><p>${Object.keys(S.res).filter(k => S.res[k]).map(k => esc(tx(H.RES[k]))).join(" · ") || t("none")}</p>
        <h4>${t("yourHome")}</h4><p>${esc(tx(H.ENVS[S.env].n))} · ${esc(tx(H.GEOS[S.geo].n))} · ${esc(tx(H.CLIMS[S.clim].n))}</p>`;
    }
    if (tab === "rivals") {
      const met = S.rivals.filter(r => r.met);
      if (!met.length) return `<p class="muted">${t("noRivals")}</p>`;
      return `<ul class="list">${met.map(r => { const rel = H.RELATIONS[r.rel]; return `<li class="rival">${icon(rel.icon, "mini")}<span><b>${esc(H.rivalName(r))}</b><small>${t("relationship")}: ${esc(tx(rel.n))} · ${t("rivalEra")}: ${esc(tx(H.ERAS[r.era].n))} · ${t("religion")}: ${esc(tx(H.REL_TYPES[r.relType].n))}${r.nuke ? " · ☢ " + t("hasBomb") : ""}${r.gov && H.SYSTEMS[r.gov] ? " · " + esc(tx(H.SYSTEMS[r.gov].n)) : ""}${r.kin ? " · " + (r.kinship >= 30 ? tx(L("kin of shared origin · kinship {k} · drifting apart", "同源同族 · 亲缘 {k} · 渐行渐远"), { k: Math.round(r.kinship) }) : tx(L("once your kin, now a separate people", "昔日同族，如今已是独立民族"))) : ""}</small></span></li>`; }).join("")}</ul>`;
    }
    if (tab === "log") {
      const items = S.log.slice().reverse().filter(x => x.k !== "tech" || true).slice(0, 120);
      return `<ul class="timeline">${items.map(x => { const s = logText(x); return s ? `<li><span>${esc(fmtYear(x.year))}</span> ${esc(s)}</li>` : ""; }).join("")}</ul>`;
    }
    return "";
  }

  // ------------------------------------------------------------ saves screen
  function renderSaves(mode, back) {
    const list = H.listSaves().filter(x => mode === "load" ? x.save : x.slot !== "auto");
    app().onclick = null;
    app().innerHTML = `
      <section class="screen page">
        <header class="page-head">${button("‹ " + t("back"), 'data-a="back"', "ghost small")}<h1>${mode === "save" ? t("save") : t("loadSaves")}</h1></header>
        <div class="panel">
          ${list.length ? `<ul class="slots">${list.map(x => {
            const m = x.save && x.save.meta;
            const name = x.slot === "auto" ? t("autosave") : t("slot", { n: x.slot });
            return `<li class="slot">
              <div><b>${name}</b><small>${m ? `${esc(m.people || t("defaultPeople"))} · ${esc(tx(H.ERAS[m.era].n))} · ${t("turn", { n: m.turn })} · ${esc(fmtYear(m.year))}<br>${new Date(m.t).toLocaleString()}` : t("empty")}</small></div>
              <div class="row">
                ${mode === "save" ? button(t("saveHere"), `data-a="save" data-s="${x.slot}" data-full="${m ? 1 : 0}"`, "small") : button(t("loadBtn"), `data-a="load" data-s="${x.slot}"`, "small")}
                ${m ? button(t("deleteBtn"), `data-a="del" data-s="${x.slot}"`, "small ghost") : ""}
              </div></li>`;
          }).join("")}</ul>` : `<p class="muted">${t("noSaves")}</p>`}
        </div>
      </section>`;
    app().onclick = e => {
      const a = e.target.closest("[data-a]"); if (!a) return;
      const slot = a.dataset.s;
      if (a.dataset.a === "back") back();
      if (a.dataset.a === "save") {
        const go = () => { H.writeSave(slot, S) ? toast(t("saved")) : toast("!"); renderSaves(mode, back); };
        a.dataset.full === "1" ? confirmBox(t("overwrite"), go) : go();
      }
      if (a.dataset.a === "load") { const sv = H.readSave(slot); if (sv) { toast(t("loaded")); startFrom(sv.state); } }
      if (a.dataset.a === "del") confirmBox(t("deleteConfirm"), () => { H.deleteSave(slot); renderSaves(mode, back); });
    };
  }

  // ------------------------------------------------------------ export / import
  function renderExport(back) {
    app().innerHTML = `
      <section class="screen page">
        <header class="page-head">${button("‹ " + t("back"), 'data-a="back"', "ghost small")}<h1>${t("exportTitle")}</h1></header>
        <div class="panel">
          <p>${t("exportDesc")}</p>
          <div class="col">
            ${button(t("exportBtn"), 'data-a="dl"', "big")}
            ${button(t("copyBtn"), 'data-a="copy"', "big ghost")}
            <label class="btn big ghost file">${t("importBtn")}<input type="file" id="imp" accept=".json,application/json,text/plain" hidden></label>
          </div>
        </div>
      </section>`;
    app().onclick = e => {
      const a = e.target.closest("[data-a]"); if (!a) return;
      if (a.dataset.a === "back") back();
      if (a.dataset.a === "dl") {
        const fname = "humanitas-saves-" + new Date().toISOString().slice(0, 10) + ".json";
        if (window.HumanitasAndroid) { window.HumanitasAndroid.saveFile(fname, H.exportAll()); return; }
        const blob = new Blob([H.exportAll()], { type: "application/json" });
        const u = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = u; link.download = fname;
        document.body.appendChild(link); link.click(); link.remove();
        setTimeout(() => URL.revokeObjectURL(u), 2000);
      }
      if (a.dataset.a === "copy") { navigator.clipboard && navigator.clipboard.writeText(H.exportAll()).then(() => toast(t("copied")), () => {}); }
    };
    $("#imp").addEventListener("change", ev => {
      const f = ev.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { const n = H.importAll(String(rd.result)); toast(n >= 0 ? t("importDone", { n }) : t("importFail")); };
      rd.readAsText(f);
    });
  }

  // ------------------------------------------------------------ options
  function renderOptions(back) {
    const st = H.settings;
    const seg = (name, vals) => `<div class="seg">${vals.map(v => `<button class="${st[name] === v[0] ? "on" : ""}" data-o="${name}" data-v="${v[0]}">${v[1]}</button>`).join("")}</div>`;
    const tog = name => seg(name, [[true, t("on")], [false, t("off")]]);
    app().innerHTML = `
      <section class="screen page">
        <header class="page-head">${button("‹ " + t("back"), 'data-a="back"', "ghost small")}<h1>${t("options")}</h1></header>
        <div class="panel options">
          <div class="opt-row"><span>${t("optLanguage")}</span>${seg("lang", H.LANGS.map(l => [l.id, l.label]))}</div>
          <div class="opt-row"><span>${t("optMusic")}</span>${tog("music")}</div>
          <div class="opt-row"><span>${t("optVolume")}</span><input type="range" min="0" max="100" value="${Math.round(st.volume * 100)}" id="vol"></div>
          <div class="opt-row"><span>${t("optTextSize")}</span>${seg("textSize", [["s", t("optSmall")], ["m", t("optMedium")], ["l", t("optLarge")]])}</div>
          <div class="opt-row"><span>${t("optHints")}</span>${seg("hints", [["full", t("optHintsFull")], ["vague", t("optHintsVague")], ["off", t("optHintsOff")]])}</div>
          <div class="opt-row"><span>${t("optImages")}</span>${tog("images")}</div>
          <div class="opt-row"><span>${t("optAnim")}</span>${tog("anim")}</div>
          <div class="opt-row"><span>${t("optAutosave")}</span>${tog("autosave")}</div>
          <div class="opt-row danger"><span></span>${button(t("optReset"), 'data-a="reset"', "small ghost")}</div>
          <p class="ver">${t("version", { v: H.VERSION })}${H.pwa && H.pwa.available() ? ` · <a href="#" class="install-link" data-a="install">${t("installApp")}</a>` : ""}</p>
        </div>
      </section>`;
    app().onclick = e => {
      const a = e.target.closest("[data-a],[data-o]"); if (!a) return;
      if (a.dataset.a === "back") return back();
      if (a.dataset.a === "reset") return confirmBox(t("optResetConfirm"), () => { H.resetAll(); H.loadSettings(); applySettings(); renderTitle(); });
      const name = a.dataset.o; let v = a.dataset.v;
      if (v === "true") v = true; else if (v === "false") v = false;
      st[name] = v;
      H.saveSettings(); applySettings();
      renderOptions(back);
    };
    $("#vol").addEventListener("input", e => { st.volume = e.target.value / 100; H.saveSettings(); H.music.apply(); });
  }

  function applySettings() {
    H.lang = H.settings.lang;
    document.documentElement.lang = H.lang === "en" ? "en" : H.lang === "zh" ? "zh-CN" : "zh-TW";
    document.body.dataset.size = H.settings.textSize;
    document.body.classList.toggle("noanim", !H.settings.anim);
    document.title = H.lang === "en" ? "Humanitas" : "Humanitas · " + (H.lang === "tw" ? "人類文明" : "人类文明");
    H.music.apply();
  }
  H.ui.applySettings = applySettings;

  // Android app back button: close a dialog or drawer, go back a page, or open the menu in a game.
  // Returns false when there is nothing to go back to, and the app then closes.
  H.ui.androidBack = function () {
    const m = document.querySelector(".modal-back, .drawer-back");
    if (m) { m.remove(); return true; }
    const b = document.querySelector('[data-a="back"]');
    if (b) { b.click(); return true; }
    if (document.querySelector('[data-a="menu"]')) { openMenu(); return true; }
    return false;
  };
})();
