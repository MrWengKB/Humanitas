/* Humanitas — simulation engine.
 * The whole game state is plain JSON (saved as-is). The turn is a sequence of "steps"
 * (decision → ripple → events → advancement → era change / ending) so a game can be saved at any point.
 */
(function () {
  "use strict";
  const H = window.H, L = H.L;
  const SAVE_VERSION = 1;

  // ------------------------------------------------------------ RNG (seeded, stored in state)
  function rnd(s) {
    let t = (s.rng = (s.rng + 0x6D2B79F5) | 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const range = (s, a, b) => a + (b - a) * rnd(s);
  const randInt = (s, a, b) => Math.floor(range(s, a, b + 1));
  const pick = (s, arr) => arr[Math.floor(rnd(s) * arr.length)];
  function weighted(s, items) {
    const tot = items.reduce((a, i) => a + i.w, 0);
    if (tot <= 0) return null;
    let r = rnd(s) * tot;
    for (const i of items) { r -= i.w; if (r <= 0) return i; }
    return items[items.length - 1];
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  H.rnd = rnd; H.clamp = clamp;

  // ------------------------------------------------------------ Name generators (stored as indices so they localize)
  const SYL_A = [L("Ka", "卡"), L("Mo", "莫"), L("Sa", "萨"), L("Ve", "维"), L("Ash", "阿什"), L("Ne", "涅"), L("Tir", "提尔"), L("Ba", "巴"), L("Qe", "切"), L("Ilo", "伊洛"), L("Ro", "罗"), L("Zun", "尊"), L("Ha", "哈"), L("Pel", "佩尔"), L("Ou", "欧")];
  const SYL_B = [L("raten", "拉滕"), L("lu", "卢"), L("dor", "多尔"), L("urim", "乌林"), L("vash", "瓦什"), L("tos", "托斯"), L("hal", "哈尔"), L("mir", "米尔"), L("ano", "阿诺"), L("kesh", "克什"), L("enna", "恩娜"), L("goth", "戈特"), L("ira", "伊拉"), L("mar", "马尔")];
  const REL_TPL = [L("The Faith of the {x}", "{x}之信"), L("The {x} Rite", "{x}之礼"), L("The Way of the {x}", "{x}之道")];
  const REL_X = [L("Burning Sky", "燃烧天空"), L("Hundred Rivers", "百川"), L("Still Lake", "静湖"), L("Morning Star", "晨星"), L("First Flame", "初火"),
    L("Silent Mountain", "静默之山"), L("Open Hand", "张开之手"), L("Deep Spring", "深泉"), L("Twin Moons", "双月"), L("Green Root", "青根"), L("White Ash", "白烬"), L("Long Road", "长路")];
  const KIN_NAMES = [L("The Northern Kin", "北方同族"), L("The River Kin", "河畔同族"), L("The Hill Kin", "山地同族"), L("The Western Kin", "西方同族"), L("The Coast Kin", "海滨同族"), L("The Eastern Kin", "东方同族"), L("The Martian Kin", "火星同族"), L("The Star Kin", "星际同族")];
  H.rivalName = r => r.kin && r.kinship >= 30 ? H.tx(KIN_NAMES[r.dir]) : H.tx(SYL_A[r.a]) + H.tx(SYL_B[r.b]);
  H.religionName = rel => rel ? H.tx(REL_TPL[rel.tpl], { x: H.tx(REL_X[rel.x]) }) : "";

  // ------------------------------------------------------------ Starting place
  function rollStart(s, diff) {
    const envKeys = Object.keys(H.ENVS);
    const climKeys = Object.keys(H.CLIMS);
    const gentleE = ["E1", "E2", "E4", "E5"], gentleC = ["C2", "C6", "C7", "C8"];
    const harshE = ["E6", "E9", "E10", "E12"], harshC = ["C4", "C10", "C11"];
    for (let tries = 0; tries < 500; tries++) {
      const env = diff === "gentle" ? pick(s, gentleE) : diff === "harsh" ? pick(s, harshE) : diff === "brutal" ? pick(s, ["E12", "E12", "E2", "E5", "E10"]) : pick(s, envKeys);
      const cc = H.ENV_CLIM[env];
      const opts = climKeys.map((c, i) => ({ c, w: cc[i] === 2 ? 3 : cc[i] === 1 ? (diff === "standard" || diff === "gentle" ? 0 : 1) : 0 }));
      let clim;
      if (diff === "gentle") clim = (weighted(s, opts.filter(o => gentleC.includes(o.c) && o.w > 0)) || {}).c;
      else if (diff === "brutal") clim = env === "E12" ? "C12" : (cc[11] ? "C12" : null);
      else clim = (weighted(s, opts) || {}).c;
      if (!clim) continue;
      let geo;
      if (diff === "gentle") geo = "G1";
      else if (diff === "brutal" && env === "E12") geo = "G4";
      else {
        const gw = [{ c: "G1", w: 50 }, { c: "G2", w: 25 }, { c: "G3", w: 15 }, { c: "G4", w: 10 }];
        if (env === "E7" || env === "E10") { gw[0].w = 0; gw[1].w = 0; }
        if (env === "E3") { gw[1].w *= 2; gw[3].w *= 2; }
        if (diff === "harsh") gw[3].w *= 3;
        geo = weighted(s, gw).c;
      }
      if (diff === "harsh" && !(harshE.includes(env) || harshC.includes(clim) || geo === "G4")) continue;
      return { env, clim, geo };
    }
    return { env: "E1", clim: "C6", geo: "G1" };
  }

  function rollResources(s) {
    const e = H.ENVS[s.env];
    const mt = e.mountain || ["E3", "E7", "E11"].includes(s.env), vol = e.volcanic || s.geo === "G3" || s.geo === "G4";
    const p = {
      copper: mt || vol ? 0.85 : 0.35, tin: mt ? 0.45 : 0.15, iron: mt ? 0.85 : 0.6, coal: mt ? 0.6 : 0.45,
      oil: ["E2", "E6", "E5"].includes(s.env) ? 0.65 : 0.35, uranium: mt ? 0.45 : 0.25, gems: mt || vol ? 0.8 : 0.3,
      salt: ["E6", "E5", "E2"].includes(s.env) ? 0.95 : 0.5, horses: e.horses
    };
    const r = {};
    Object.keys(p).forEach(k => { r[k] = rnd(s) < p[k]; });
    if (s.env === "E9") r.horses = true;
    return r;
  }

  function makeRivals(s) {
    const styles = ["kingdom", "nomad", "sea", "mountain"];
    const types = Object.keys(H.REL_TYPES);
    const out = [];
    const usedA = [];
    for (let i = 0; i < 3; i++) {
      let a; do { a = randInt(s, 0, SYL_A.length - 1); } while (usedA.includes(a));
      usedA.push(a);
      out.push({ a, b: randInt(s, 0, SYL_B.length - 1), style: pick(s, styles), rel: pick(s, [1, 2, 2, 2, 3]), off: pick(s, [-1, 0, 0, 0, 1]),
        relType: pick(s, types), era: 0, met: false, nuke: false, nukeAt: 0 });
    }
    return out;
  }

  // ------------------------------------------------------------ New game
  H.newGame = function (opts) {
    const seed = (opts && opts.seed) || ((Math.random() * 2 ** 31) | 0);
    const s = {
      v: SAVE_VERSION, id: "g" + Date.now().toString(36), created: Date.now(), rng: seed,
      people: (opts && opts.people) || "", diff: (opts && opts.diff) || "random",
      turn: 0, era: 0, turnsInEra: 0, year: H.ERAS[0].nominal,
      pop: 40, stab: 60, prosp: 1.0, eco: 85, zeal: 0, religion: null,
      techs: ["stone_tools", "fire"], dormant: [], shelvedEra: null, rp: 0, target: null,
      econ: ["self"], inst: { leadership: 10 }, system: "kin_band", ideas: ["animism"], rejected: {},
      tags: { fire_keepers: 1 }, tagSrc: {}, tagEra: { fire_keepers: 0 },
      branch: { Wpn: 1, Tool: 1, Agr: 1, Con: 1, Med: 1, Nav: 1, Know: 1, Enr: 1, Info: 1 },
      mods: {}, timed: [], flags: {}, counters: {}, queue: [], done: {}, evLast: {}, lastEvent: null, badStreak: 0,
      rivals: [], res: {}, log: [], eraTurns: [0], ageTurns: 0, ageing: 0, zeroEco: 0, darkCount: 0,
      step: null, steps: [], over: null, endless: false, vassalTurns: 0, lastWarTurn: 0, pendingIdeas: [], forced: [],
      realm: 1, colonies: 0, identity: 100, decay: 10, hier: 10
    };
    const diff = s.diff === "random" ? "any" : s.diff;
    const st = rollStart(s, diff);
    s.env = st.env; s.clim = st.clim; s.geo = st.geo;
    s.eco = H.ENVS[s.env].eco;
    s.res = rollResources(s);
    s.rivals = makeRivals(s);
    if (H.ENVS[s.env].hz.fever || H.CLIMS[s.clim].tropical) s.flags.tropical = true;
    s.step = { k: "start" };
    return s;
  };

  // ------------------------------------------------------------ Derived values
  function sysMods(s) { return (H.SYSTEMS[s.system] || H.SYSTEMS.kin_band).m || {}; }
  function modSum(s, k) {
    let v = s.mods[k] || 0;
    v += sysMods(s)[k] || 0;
    for (const t in s.tags) { const d = H.TAGS[t]; if (d && d.m && d.m[k]) v += d.m[k] * (1 + 0.5 * (s.tags[t] - 1)); }
    for (const i of s.ideas) { const d = H.IDEAS[i]; if (d && d.m && d.m[k]) v += d.m[k]; }
    if (s.religion) { const r = H.REL_TYPES[s.religion.type]; if (r.m && r.m[k]) v += r.m[k]; }
    for (const t of s.timed) if (t.k === k) v += t.v;
    return v;
  }
  H.modSum = modSum;
  function branchMult(s, br) {
    let m = s.branch[br] || 1;
    for (const t in s.tags) { const d = H.TAGS[t]; if (d && d.br && d.br[br]) m *= 1 + (d.br[br] - 1) * (1 + 0.5 * (s.tags[t] - 1)); }
    for (const i of s.ideas) { const d = H.IDEAS[i]; if (d && d.br && d.br[br]) m *= d.br[br]; }
    if (s.religion) { const r = H.REL_TYPES[s.religion.type]; if (r.br && r.br[br]) m *= r.br[br]; }
    if (s.era >= 6 && s.eco < 40 && (br === "Enr" || br === "Agr")) m *= 1.25;
    if (s.religion && s.zeal >= 60 && br === "Know") m *= 0.9;
    return clamp(m, 0.3, 6);
  }
  H.branchMult = branchMult;
  function ecoLevel(n) { return n >= 80 ? 0 : n >= 60 ? 1 : n >= 40 ? 2 : n >= 20 ? 3 : 4; }
  function zealLevel(z) { return z >= 80 ? 3 : z >= 60 ? 2 : z >= 40 ? 1 : 0; }
  H.ecoLevel = ecoLevel; H.zealLevel = zealLevel;

  H.calc = function (s) {
    const era = H.ERAS[s.era], env = H.ENVS[s.env];
    const el = ecoLevel(s.eco);
    const food = 1 + modSum(s, "food") + (el === 0 ? 0.1 : 0);
    const climK = { C12: 0.55, C10: 0.8, C4: 0.85, C11: 0.85 }[s.clim] || 1;
    const ecoK = [1, 1, 0.9, 0.75, 0.5][el];
    const envBase = [200, 260, 380, 500][env.food];
    const home = Math.max(1, (s.realm || 1) - (s.colonies || 0));
    const realmK = (1 + 0.08 * (home - 1)) * (s.flags.reservation ? 0.7 : 1);
    const K = Math.max(30, envBase * era.K * (1 + modSum(s, "K")) * climK * ecoK * Math.max(0.3, food) * realmK);
    const health = modSum(s, "health");
    let T = 0;
    for (const id of s.techs) if (!s.dormant.includes(id)) T += H.ERAS[H.TECHS[id].era].value;
    const E = s.econ.reduce((a, id) => a + H.ECON[id].p, 0);
    const Ipts = Object.keys(s.inst).reduce((a, id) => a + (s.inst[id] || 0), 0);
    const le = clamp(era.le + health * 25 + (s.era >= 6 ? 4 : 0), 20, 95);
    let fert = [6, 6.5, 6, 5.5, 5.5, 5.2, 4.2, 2.8, 2.0, 1.7][s.era] + modSum(s, "fert");
    if (s.techs.includes("pill")) fert -= 0.5;
    fert = clamp(fert, 1.0, 7.5);
    const popF = clamp(1 + 0.25 * Math.log10(Math.max(1, s.pop) / era.typ), 0.6, 1.4);
    const stabF = s.stab < 30 ? 0.5 : 0.75 + s.stab / 200;
    const res = 1 + modSum(s, "research") - (s.ageing >= 2 ? 0.1 : 0);
    const hier = s.hier == null ? 30 : s.hier;
    let rp = era.value * 2.2 * popF * stabF * (0.7 + 0.3 * s.prosp) * Math.max(0.3, res) * (1 + (35 - hier) / 700);
    if (s.darkAge && s.stab <= 0) rp = 0;
    const wpn = s.techs.filter(id => H.TECHS[id].br === "Wpn" && !s.dormant.includes(id)).length;
    const mil = Math.sqrt(Math.max(1, s.pop)) * (1 + 0.12 * wpn + 0.15 * s.era) * (0.7 + 0.3 * s.prosp) * (0.5 + s.stab / 100) * Math.max(0.3, 1 + modSum(s, "mil"))
      * (1 + 0.04 * ((s.realm || 1) - 1)) * (1 - Math.max(0, (s.decay || 0) - 50) / 200)
      * (s.system === "feudal" ? 0.6 + 0.4 * (s.loyalty == null ? 70 : s.loyalty) / 100 : 1) * (1 + (hier - 50) / 500);
    return { K, food, health, T, E: Math.round(E * s.prosp), Ebase: E, G: Math.round(Ipts * (0.5 + s.stab / 200)), Gbase: Ipts, le, fert, rp, mil, el };
  };

  // ------------------------------------------------------------ Technology availability
  function techAvailable(s, t) {
    if (s.techs.includes(t.id)) return false;
    if (!t.req.every(r => s.techs.includes(r))) return false;
    if (t.res && !s.res[t.res]) return false;
    if (t.id === "horse" && s.flags.noHorses) return false;
    if (t.frontier && !s.endless) return false;
    if (t.era <= s.era) return t.era < 9 || s.era >= 9;
    if (t.era === s.era + 1) {
      if (t.early) return true;
      if (t.trig) {
        const own = H.TECH_LIST.filter(x => x.era === s.era);
        const known = own.filter(x => s.techs.includes(x.id)).length;
        return known / own.length >= 0.5 || s.turnsInEra >= 9;
      }
    }
    return false;
  }
  H.techAvailable = techAvailable;
  function chooseTarget(s) {
    const av = H.TECH_LIST.filter(t => techAvailable(s, t));
    if (!av.length) return null;
    const items = av.map(t => ({ t, w: branchMult(s, t.br) * (t.trig ? (s.turnsInEra >= 5 ? 6 : 2) : 1) * (t.era < s.era ? 2 : 1) * (t.early ? 1.5 : 1) }));
    return weighted(s, items).t.id;
  }

  // ------------------------------------------------------------ Effects
  // Returns list of chips: {k, v, ...}
  const NUM_MODS = ["food", "mil", "health", "growth", "K", "def", "famine", "disaster", "research", "landslide", "fert", "tsunamiDmg", "floodDmg", "droughtDmg", "quakeDmg", "stormDmg", "floodRisk", "droughtRisk", "landslideRisk", "fireRisk", "stormRisk", "immPox", "immFever", "immPlague", "immFlu", "ecoT", "stabT", "prospT", "zealT", "decayT"];

  function rv(s, v) { return Array.isArray(v) ? range(s, v[0], v[1]) : v; }

  function applyFx(s, fx, ctx) {
    ctx = ctx || {};
    if (typeof fx === "function") fx = fx(s);
    const chips = [];
    if (!fx) return chips;
    const cat = ctx.cat;
    if (cat === "disaster" && ctx.ev && !ctx.noZeal && s.religion && H.GOV.theocratic.includes(s.system)) { s.zeal = clamp(s.zeal + 4, 0, 100); chips.push({ k: "zeal", v: 4 }); }
    // population
    if (fx.pop != null) {
      let f = rv(s, fx.pop);
      if (f < 0) {
        if (cat === "disaster") { f *= Math.max(0.2, 1 + modSum(s, "disaster")); if (ctx.ev === "tsunami") f *= Math.max(0.2, 1 + modSum(s, "tsunamiDmg")); if (ctx.ev === "landslide") f *= Math.max(0.3, 1 + modSum(s, "landslide")); const hm = HAZ_MOD[ctx.ev]; if (hm) f *= Math.max(0.3, 1 + modSum(s, hm)); }
        if (cat === "disease") { f *= Math.max(0.15, 1 - modSum(s, "health") * 0.8); if (ctx.imm) f *= Math.max(0.2, 1 - modSum(s, ctx.imm)); if (s.flags.isolated && ctx.ev === "imported_epidemic") f *= 1.3; }
        if (cat === "disease" && ecoLevel(s.eco) >= 3) f *= 1.25;
        f = Math.max(-0.95, f);
      }
      const before = s.pop;
      s.pop = Math.max(0, Math.round(s.pop * (1 + f)));
      chips.push({ k: "pop", v: f, a: before, b: s.pop });
    }
    if (fx.famineHit != null) {
      let loss = rv(s, fx.famineHit) * Math.max(0.1, 1 + modSum(s, "famine")) * (1 + Math.max(0, (s.decay || 0) - 40) / 100);
      const f = -loss * 0.3;
      const before = s.pop;
      s.pop = Math.max(0, Math.round(s.pop * (1 + f)));
      s.stab = clamp(s.stab - loss * 15, 0, 100);
      chips.push({ k: "famine", v: loss });
      chips.push({ k: "pop", v: f, a: before, b: s.pop });
    }
    if (fx.stab != null) { const v = Math.round(rv(s, fx.stab)); s.stab = clamp(s.stab + v, 0, 100); if (v) chips.push({ k: "stab", v }); }
    if (fx.prosp != null) { const v = rv(s, fx.prosp); s.prosp = clamp(s.prosp + v, 0.5, 1.5); if (v) chips.push({ k: "prosp", v }); }
    if (fx.prospMul != null) { s.prosp = clamp(s.prosp * fx.prospMul, 0.5, 1.5); chips.push({ k: "prospMul", v: fx.prospMul }); }
    if (fx.eco != null) { const v = Math.round(rv(s, fx.eco)); s.eco = clamp(s.eco + v, 0, 100); if (v) chips.push({ k: "eco", v }); }
    if (fx.zeal != null && s.religion) { const v = Math.round(rv(s, fx.zeal)); s.zeal = clamp(s.zeal + v, 0, 100); if (v) chips.push({ k: "zeal", v }); }
    NUM_MODS.forEach(k => {
      if (fx[k] != null && fx[k] !== 0) { const v = rv(s, fx[k]); s.mods[k] = (s.mods[k] || 0) + v; chips.push({ k: "mod", m: k, v }); }
    });
    if (fx.realm) changeRealm(s, Math.round(rv(s, fx.realm)), chips, fx.colonies ? Math.round(fx.colonies) : 0, fx.dispossess);
    if (fx.loseColonies && s.colonies) { const n = s.colonies; s.colonies = 0; changeRealm(s, -n, chips, 0); }
    if (fx.identity != null) { const v = Math.round(rv(s, fx.identity)); s.identity = clamp((s.identity == null ? 100 : s.identity) + v, 0, 100); if (v) chips.push({ k: "identity", v }); }
    if (fx.decay != null) { const v = Math.round(rv(s, fx.decay)); s.decay = clamp((s.decay || 0) + v, 0, 100); if (v) chips.push({ k: "decay", v }); }
    if (fx.decaySet != null) { const v = fx.decaySet - (s.decay || 0); s.decay = fx.decaySet; if (Math.round(v)) chips.push({ k: "decay", v: Math.round(v) }); }
    if (fx.free && s.flags.vassal) liberate(s, chips);
    if (fx.kinSplit) splitKin(s, fx.kinSplit, chips);
    if (fx.loseColony && s.colonies > 0) changeRealm(s, -1, chips, 1);
    if (fx.mergeEarth) {
      const join = s.rivals.filter(r => r.met && !r.gone && !r.space && r.rel >= 2);
      if (fx.mergeEarth === "lead") {
        join.forEach(r => { r.gone = true; r.met = false; const before = s.pop; s.pop = Math.round(s.pop * 1.3); changeRealm(s, 2, chips, 0); chips.push({ k: "pop", v: s.pop / before - 1, a: before, b: s.pop }); chips.push({ k: "merged", r: s.rivals.indexOf(r) }); log(s, { k: "merged", r: s.rivals.indexOf(r) }); });
      } else join.forEach(r => { r.rel = 3; });
    }
    if (fx.spaceReset) { s.spacePressure = 0; s.flags.spaceAsked = false; }
    if (fx.spaceCol) { s.flags.spaceCol = true; changeRealm(s, 1, chips, 1); }
    if (fx.reunite && ctx.rival != null) reunite(s, ctx.rival, chips);
    if (fx.hier != null) { const v = Math.round(rv(s, fx.hier)); s.hier = clamp((s.hier == null ? 30 : s.hier) + v, 0, 100); if (v) chips.push({ k: "hier", v }); }
    if (fx.loyalty != null) { const v = Math.round(rv(s, fx.loyalty)); s.loyalty = clamp((s.loyalty == null ? 70 : s.loyalty) + v, 0, 100); if (v) chips.push({ k: "loyalty", v }); }
    if (fx.focus) for (const br in fx.focus) { s.branch[br] = clamp((s.branch[br] || 1) * fx.focus[br], 0.3, 5); chips.push({ k: "focus", br, v: fx.focus[br] }); }
    if (fx.timed) fx.timed.forEach(t => { s.timed.push({ k: t.k, v: t.v, n: t.n }); chips.push({ k: "timed", m: t.k, v: t.v, n: t.n }); });
    if (fx.econ) [].concat(fx.econ).forEach(id => { if (!s.econ.includes(id)) { s.econ.push(id); chips.push({ k: "econ", id }); log(s, { k: "econ", id }); } });
    if (fx.inst) [].concat(fx.inst).forEach(id => {
      const p = H.INST[id].p;
      if ((s.inst[id] || 0) < p) { s.inst[id] = p; chips.push({ k: "inst", id }); }
    });
    if (fx.tag) [].concat(fx.tag).forEach(id => addTag(s, id, chips, ctx));
    if (fx.untag) [].concat(fx.untag).forEach(id => { if (s.tags[id]) { delete s.tags[id]; chips.push({ k: "untag", id }); } });
    if (fx.system !== undefined && fx.system) setSystem(s, fx.system, chips);
    if (fx.system === null && s.flags) { /* submission: replaced by foreign rule */ setSystem(s, s.era >= 6 ? "junta" : "early_monarchy", chips); }
    if (fx.idea) [].concat(fx.idea).forEach(id => adoptIdea(s, id, chips));
    if (fx.tech) [].concat(fx.tech).forEach(id => gainTech(s, id, chips));
    if (fx.res) [].concat(fx.res).forEach(id => { if (!s.res[id]) { s.res[id] = true; chips.push({ k: "res", id }); } });
    if (fx.flag) {
      if (typeof fx.flag === "object" && !Array.isArray(fx.flag)) Object.assign(s.flags, fx.flag);
      else [].concat(fx.flag).forEach(f => { if (f) s.flags[f] = true; });
      if (s.flags.vassal && !s.vassalSince) {
        s.vassalSince = s.turn; chips.push({ k: "vassal" }); log(s, { k: "vassal" });
        // life under foreign rule (§absorption): the conquerors' court, faith and language
        [["foreign_court", 1, 2, 1], ["conquerors_faith", 2, 4, 0.8], ["rulers_tongue", 3, 6, 0.8]].forEach(q => s.queue.push({ ev: q[0], at: s.turn + randInt(s, q[1], q[2]), p: q[3] }));
      }
    }
    if (fx.counter) s.counters[fx.counter] = (s.counters[fx.counter] || 0) + 1;
    if (fx.queue) fx.queue.forEach(q => {
      s.queue.push({ ev: q.ev, at: s.turn + randInt(s, q.d[0], q.d[1]), p: q.p });
      chips.push({ k: "echo", hint: q.hint || null });
    });
    if (fx.rel) { s.rivals.forEach(r => { if (r.met) r.rel = clamp(r.rel + fx.rel, 0, 3); }); chips.push({ k: "rel", v: fx.rel }); }
    if (fx.relRival != null && ctx.rival != null && fx.relRival !== 0) { const r = s.rivals[ctx.rival]; r.rel = clamp(r.rel + fx.relRival, 0, 3); chips.push({ k: "relOne", v: fx.relRival, r: ctx.rival }); }
    if (fx.contact) meetRival(s, chips);
    if (fx.techChance && rnd(s) < fx.techChance) { const t = randomTech(s); if (t) gainTech(s, t, chips); }
    if (fx.freeTech) { const t = randomTech(s); if (t) gainTech(s, t, chips); }
    if (fx.restore) restoreDormant(s, chips);
    if (fx.newRes) { const miss = Object.keys(s.res).filter(k => !s.res[k] && k !== "horses"); if (miss.length) { const id = pick(s, miss); s.res[id] = true; chips.push({ k: "res", id }); } }
    if (fx.rpMed) { s.branch.Med = clamp((s.branch.Med || 1) * 1.05, 0.3, 5); s.rp += H.ERAS[s.era].value * 0.5; chips.push({ k: "focus", br: "Med", v: 1.05 }); }
    if (fx.ideaChance) queueIdea(s, true);
    if (fx.battle) resolveBattle(s, fx.battle, chips, ctx);
    if (fx.gamble) {
      const ok = rnd(s) < fx.gamble.p;
      chips.push({ k: "result", r: ok ? "gambleWin" : "gambleLose" });
      applyFx(s, ok ? fx.gamble.win : fx.gamble.lose, ctx).forEach(c => chips.push(c));
    }
    if (fx.defy) {
      if (rnd(s) < 0.6) gameOver(s, "nuclear");
      else { s.stab = clamp(s.stab + 10, 0, 100); chips.push({ k: "note", t: L("They back down. For now.", "对方退缩了。至少暂时如此。") }); }
    }
    if (fx.brink && rnd(s) < fx.brink) gameOver(s, "nuclear");
    if (fx.religion === "found" && !s.religion) s.steps.unshift({ k: "religion" });
    if (fx.era != null && fx.era > s.era) setEra(s, fx.era, fx.ms);
    return chips.filter(c => !(c.k === "mod" && Math.abs(c.v) < 1e-9));
  }
  H.applyFx = applyFx;

  function addTag(s, id, chips, ctx) {
    if (!H.TAGS[id]) return;
    const lv = s.tags[id] || 0;
    if (lv >= 3) return;
    s.tags[id] = lv + 1;
    s.tagEra[id] = s.era;
    if (!s.tagSrc[id] && ctx && ctx.dec) s.tagSrc[id] = { dec: ctx.dec, opt: ctx.opt, turn: s.turn };
    if (chips) chips.push({ k: "tag", id, lv: lv + 1 });
  }
  // ------------------------------------------------------------ Realm (abstract size of the lands you hold)
  function changeRealm(s, v, chips, col, dispossess) {
    if (!v) return;
    if (v > 0) { s.realm = (s.realm || 1) + v; s.colonies = (s.colonies || 0) + (col || 0); if (s.flags.reservation && s.realm - s.colonies > 1) s.flags.reservation = false; }
    else {
      let n = -v;
      const home = s.realm - (s.colonies || 0);
      if (col) { const c = Math.min(s.colonies, n); s.colonies -= c; s.realm -= c; n -= c; }
      const can = Math.max(0, s.realm - (s.colonies || 0) - 1);
      const take = Math.min(can, n);
      s.realm -= take;
      if (dispossess && n > take && !s.flags.reservation) { s.flags.reservation = true; if (chips) chips.push({ k: "reservation" }); log(s, { k: "reservation" }); }
    }
    if (chips) chips.push({ k: "realm", v, n: s.realm });
    log(s, { k: "realm", v, n: s.realm });
  }
  H.changeRealm = changeRealm;
  H.DYNASTIC = ["early_monarchy", "early_empire", "bureau_empire", "khanate", "feudal", "divine_right", "absolute", "colonial_empire"];
  H.realmCap = function (s) {
    const inst = { bureaucracy: 2, census: 1, written_law: 1, citizenship: 1, standing_army: 1 };
    let c = 1 + Math.floor(s.era / 3);
    for (const k in inst) if (s.inst[k]) c += inst[k];
    ["roads", "railway", "telegraph"].forEach(id => { if (s.techs.includes(id)) c += 1; });
    if (s.tags.integration) c += 1;
    if (s.system === "feudal") c += 2;
    return c;
  };
  // ------------------------------------------------------------ Social hierarchy: flat or many-layered, in harmony or in struggle
  const HIER_SYS = { kin_band: 5, egalitarian: 5, tribal_council: 15, chiefdom: 35, theo_chiefdom: 45, city_state: 35, early_monarchy: 55, theocracy: 65, early_empire: 65,
    khanate: 45, republic: 40, direct_democracy: 20, oligarchy: 60, tyranny: 60, bureau_empire: 70, confederation: 30, feudal: 75, divine_right: 80, ecclesiastical: 70,
    merchant_republic: 50, absolute: 75, constitutional: 50, parliamentary: 45, federal: 40, liberal_democracy: 35, socialist: 20, junta: 60, ultranationalist: 60,
    colonial_empire: 70, social_democracy: 25, developmental: 45, supranational: 35, digital_democracy: 25, technocracy: 50, surveillance: 65, ai_governance: 40,
    interplanetary_federation: 35, planetary_union: 35, charter_company: 80, habitat_technocracy: 60, generation_council: 50 };
  const ORDER_IDEAS = ["confucianism", "neo_confucianism", "divine_right", "divine_kingship", "chivalry", "conservatism", "platonism", "social_darwinism"];
  const EQUAL_IDEAS = ["mohism", "social_contract", "liberalism", "republicanism", "utopian_socialism", "marxism", "anarchism", "feminism", "civil_rights", "social_dem"];
  H.hierTarget = function (s) {
    let t = HIER_SYS[s.system] != null ? HIER_SYS[s.system] : 40;
    // religion: many gods with a priestly class favour ranks; one god makes all equal before him but keeps a clergy; pantheism is flatter
    if (s.religion) t += { polytheism: 8, monotheism: 2, pantheism: -6, nontheistic: 0 }[s.religion.type] || 0;
    // theologies and philosophies that build or flatten the social order
    t += 6 * Math.min(3, s.ideas.filter(i => ORDER_IDEAS.includes(i)).length) - 6 * Math.min(3, s.ideas.filter(i => EQUAL_IDEAS.includes(i)).length);
    const tg = { slave_economy: 15, warrior_elite: 10, priest_class: 5, chiefly_power: 5, chariot_aristocracy: 8, feudal_t: 5, rigid_order: 10, egalitarian_band: -10, commons: -5, open_ranks: -8, welfare_t: -8, unions: -5 };
    for (const k in tg) if (s.tags[k]) t += tg[k];
    if (s.flags.inequality) t += 10;
    return clamp(t, 0, 100);
  };
  H.hierAcceptance = function (s) {
    let a = 0.35;
    if (s.religion) a += s.zeal / 250;
    a += 0.12 * Math.min(2, s.ideas.filter(i => ORDER_IDEAS.includes(i)).length);
    a -= 0.12 * Math.min(3, s.ideas.filter(i => EQUAL_IDEAS.includes(i)).length);
    if (s.tags.rule_of_law) a += 0.08;
    if (s.tags.scholar_officials || s.tags.open_ranks) a += 0.12;
    if (s.inst.citizenship) a += 0.06;
    if (s.tags.mass_school) a += 0.06;
    if (s.prosp < 0.9) a -= 0.15; else if (s.prosp > 1.2) a += 0.08;
    return clamp(a, 0, 0.95);
  };
  H.tension = s => Math.round((s.hier == null ? 30 : s.hier) * (1 - H.hierAcceptance(s)));
  H.overreach = s => Math.max(0, (s.realm || 1) - (s.colonies || 0) - H.realmCap(s)) + 0.25 * (s.colonies || 0);
  // ------------------------------------------------------------ Fragmentation: parts of your people become kin neighbours (max 2 at a time)
  function splitKin(s, o, chips) {
    const share = o.share || 0;
    if (share) s.pop = Math.max(10, Math.round(s.pop * (1 - share)));
    if (o.land && s.realm - (s.colonies || 0) > 1) changeRealm(s, -1, chips, 0);
    const active = s.rivals.filter(r => r.kin && !r.gone);
    if (active.length >= 2 && o.space) return;
    if (active.length >= 2) {
      // the breakaway joins the closer of the existing kin peoples
      const k = active.sort((a, b) => b.kinship - a.kinship)[0];
      k.kinship = clamp(k.kinship + 10, 0, 100);
      if (chips) chips.push({ k: "kinJoin", r: s.rivals.indexOf(k) });
      log(s, { k: "kinSplit", r: s.rivals.indexOf(k) });
      return;
    }
    const usedA = s.rivals.map(r => r.a), usedD = s.rivals.filter(r => r.kin).map(r => r.dir);
    let a = 0; for (let i = 0; i < 30; i++) { a = randInt(s, 0, SYL_A.length - 1); if (!usedA.includes(a)) break; }
    const dirs = o.space ? [o.space === "star" ? 7 : 6] : [0, 1, 2, 3, 4, 5].filter(d => !usedD.includes(d));
    const r = { a, b: randInt(s, 0, SYL_B.length - 1), style: "kingdom", rel: o.rel != null ? o.rel : 3, off: 0,
      relType: s.religion ? s.religion.type : pick(s, Object.keys(H.REL_TYPES)), era: s.era, met: true, nuke: false, nukeAt: 0,
      kin: true, kinship: 100, dir: dirs.length ? pick(s, dirs) : 0, since: s.turn, share: Math.max(0.1, o.kinShare || share), space: !!o.space, gov: o.gov || null };
    s.rivals.push(r);
    const i = s.rivals.length - 1;
    if (chips) chips.push({ k: "kinNew", r: i });
    log(s, { k: "kinSplit", r: i });
  }
  function reunite(s, i, chips) {
    const r = s.rivals[i];
    if (!r || !r.kin || r.gone) return;
    r.gone = true; r.met = false;
    const before = s.pop;
    s.pop = Math.round(s.pop * (1 + Math.min(0.5, r.share || 0.2)));
    changeRealm(s, 1, chips, 0);
    s.identity = clamp(s.identity + 5, 0, 100);
    if (chips) { chips.push({ k: "pop", v: s.pop / before - 1, a: before, b: s.pop }); chips.push({ k: "kinBack", r: i }); }
    log(s, { k: "kinBack", r: i });
  }
  function liberate(s, chips) {
    s.flags.vassal = false; s.vassalTurns = 0; s.vassalSince = 0; s.flags.resist = false;
    s.stab = clamp(s.stab + 10, 0, 100);
    if (chips) chips.push({ k: "note", t: L("Foreign rule ends", "外族统治结束") });
    log(s, { k: "independence" });
  }

  function setSystem(s, id, chips) {
    if (s.system === id || !H.SYSTEMS[id]) return;
    if (s.era >= 2) s.decay = clamp((s.decay || 0) - 15, 0, 100);
    if (id === "feudal") s.loyalty = 70;
    s.system = id;
    if (chips) chips.push({ k: "system", id });
    log(s, { k: "system", id });
  }
  function adoptIdea(s, id, chips) {
    const d = H.IDEAS[id];
    if (!d || s.ideas.includes(id)) return;
    s.ideas.push(id);
    if (chips) chips.push({ k: "idea", id });
    if (d.z && s.religion) { s.zeal = clamp(s.zeal + d.z, 0, 100); if (chips) chips.push({ k: "zeal", v: d.z }); }
    if (d.stab) { s.stab = clamp(s.stab + d.stab, 0, 100); }
    if (d.inst) applyFx(s, { inst: d.inst }, {}).forEach(c => chips && chips.push(c));
    if (d.special === "abolish") delete s.tags.slave_economy;
    if (id === "divine_right" && s.religion) s.zeal = clamp(s.zeal + 10, 0, 100);
    log(s, { k: "idea", id });
  }
  H.adoptIdea = adoptIdea;
  function gainTech(s, id, chips) {
    const t = H.TECHS[id];
    if (!t || s.techs.includes(id)) return;
    s.techs.push(id);
    if (s.target === id) s.target = null;
    if (chips) chips.push({ k: "tech", id });
    if (t.fx) applyFx(s, t.fx, {});
    // breakthrough during a Dark Age restores everything shelved
    if (s.dormant.length && s.shelvedEra != null && t.era >= s.shelvedEra) restoreDormant(s, chips);
    // automatic milestones
    if (id === "coinage" && !s.econ.includes("currency")) applyFx(s, { econ: "currency" }, {});
    if (id === "textile") applyFx(s, { econ: "factories" }, {});
    if (id === "internet") applyFx(s, { econ: "digital" }, {});
    if (id === "granary" && s.techs.includes("agriculture")) applyFx(s, { econ: "surplus" }, {});
    if (id === "writing") applyFx(s, { inst: "customary_law" }, {});
    if (id === "radioactivity") nuclearRace(s);
    if (id === "bomb") { s.flags.nukesExist = true; }
    // era triggers
    if (t.trig && t.era > s.era) setEra(s, t.era, t.id === "polished_stone" || t.id === "jade" ? "F01" : null);
    if (id === "llm") s.flags.llm = true;
  }
  H.gainTech = gainTech;
  function randomTech(s) {
    const av = H.TECH_LIST.filter(t => techAvailable(s, t) && !t.trig);
    return av.length ? pick(s, av).id : null;
  }
  function restoreDormant(s, chips) {
    if (!s.dormant.length) return;
    const n = s.dormant.length;
    s.dormant = []; s.shelvedEra = null; s.darkAge = false;
    if (chips) chips.push({ k: "restore", n });
    log(s, { k: "restore" });
  }
  function meetRival(s, chips) {
    const r = s.rivals.find(x => !x.met && !x.gone);
    if (!r) return;
    r.met = true; r.era = clamp(s.era + r.off, 0, 9);
    s.flags.strangersArrived = true;
    if (chips) chips.push({ k: "meet", r: s.rivals.indexOf(r) });
    log(s, { k: "meet", r: s.rivals.indexOf(r) });
  }

  // ------------------------------------------------------------ Conflict (§15)
  function playerStrength(s) { return H.calc(s).mil; }
  function foeStrength(s, war) {
    const base = playerStrength(s);
    let f = base * war.str * range(s, 0.75, 1.25);
    if (war.mounted && !s.tags.walled && !s.flags.greatWall) f *= 1.3;
    if (war.mounted && (s.flags.greatWall || s.tags.walled)) f *= 0.7;
    if (war.gift && !s.techs.includes(war.gift)) f *= 1.15;
    if (war.rival != null) { const r = s.rivals[war.rival]; f *= 1 + 0.4 * (r.era - s.era); }
    return f;
  }
  function terrainBonus(s) { return (s.env === "E3" || s.env === "E10" || s.env === "E12") ? 1.5 : 1; }
  H.warStances = function (s, war) {
    const st = [{ id: "fight" }];
    const canFort = !war.noWalls && (modSum(s, "def") > 0 || H.ENVS[s.env].def >= 2 || s.tags.walled || s.tags.fortress);
    st.push({ id: "fortify", ok: canFort });
    st.push({ id: "tribute", ok: s.era >= 1 });
    st.push({ id: "negotiate", ok: s.era >= 1 });
    st.push({ id: "mercs", ok: s.era >= 2 && s.econ.includes("currency") });
    st.push({ id: "flee", ok: s.era <= 1 });
    return st.filter(x => x.ok !== false);
  };
  H.STANCES = {
    fight: L("Fight", "迎战"), fortify: L("Fortify and hold the strongholds", "固守要塞"), tribute: L("Pay tribute", "纳贡"),
    negotiate: L("Negotiate or seek a marriage alliance", "谈判或联姻"), mercs: L("Hire mercenaries", "雇佣兵"), flee: L("Flee and migrate", "逃离迁徙")
  };
  function outcome(s, ratio, war, chips) {
    s.lastWarTurn = s.turn; s.counters.wars = (s.counters.wars || 0) + 1;
    chips.push({ k: "battle", ratio });
    let res;
    if (ratio > 1.5) {
      res = { stab: 5, mil: 0.02 };
      if (war.gift && rnd(s) < 0.5) res.tech = war.gift;
      if (war.rival != null && rnd(s) < 0.5) res.realm = 1;
      chips.push({ k: "result", r: "decisive" });
    } else if (ratio > 1.0) { res = { pop: [-0.05, -0.02] }; chips.push({ k: "result", r: "win" }); }
    else if (ratio > 0.7) { res = { prosp: -0.05, K: -0.02 }; chips.push({ k: "result", r: "stalemate" }); }
    else if (ratio > 0.4) { res = { pop: [-0.15, -0.05], prosp: -0.1, stab: -10, flag: "defeated" }; if (!war.raid && s.era >= 2) res.realm = -1; chips.push({ k: "result", r: "defeat" }); }
    else {
      res = { pop: -0.1, prosp: war.colonial ? -0.25 : -0.1, stab: -15, flag: ["defeated", "vassal"] };
      if (s.era >= 2) res.realm = -1;
      if (war.gift) res.tech = war.gift;
      chips.push({ k: "result", r: "conquest" });
    }
    if (war.great) { res.pop = [-0.1, -0.02]; res.timed = [{ k: "research", v: 0.15, n: 2 }]; s.counters.greatWars = (s.counters.greatWars || 0) + 1; }
    applyFx(s, res, { cat: "war" }).forEach(c => chips.push(c));
    if (war.rival != null) { const r = s.rivals[war.rival]; r.rel = clamp(r.rel - 1, 0, 3); }
    log(s, { k: "battle", r: chips[chips.length - 1] && chips.find(c => c.k === "result").r });
  }
  H.resolveWar = function (s, war, stance) {
    const chips = [];
    const ps = playerStrength(s) * terrainBonus(s);
    const fs = foeStrength(s, war);
    let ratio = ps / fs;
    if (stance === "fortify") { ratio *= 1.3 + Math.max(0, modSum(s, "def")); applyFx(s, { prosp: -0.05 }, {}).forEach(c => chips.push(c)); outcome(s, ratio, war, chips); }
    else if (stance === "tribute") {
      applyFx(s, { prosp: -0.1, stab: -5 }, {}).forEach(c => chips.push(c));
      if (rnd(s) < 0.4) s.queue.push({ ev: war.id, at: s.turn + randInt(s, 3, 6), p: 1 });
      chips.push({ k: "result", r: "tribute" });
    } else if (stance === "negotiate") {
      let p = 0.3 + (s.tags.open_hands ? 0.1 : 0) + (s.tags.trusted_partner ? 0.2 : 0) + (s.tags.confederated ? 0.1 : 0);
      if (war.rival != null) p += 0.1 * s.rivals[war.rival].rel;
      if (rnd(s) < p) { chips.push({ k: "result", r: "peace" }); if (war.rival != null) s.rivals[war.rival].rel = clamp(s.rivals[war.rival].rel + 1, 0, 3); }
      else outcome(s, ratio * 0.9, war, chips);
    } else if (stance === "mercs") {
      applyFx(s, { prosp: -0.1 }, {}).forEach(c => chips.push(c));
      if (rnd(s) < 0.1) { applyFx(s, { stab: -10 }, {}).forEach(c => chips.push(c)); outcome(s, ratio, war, chips); }
      else outcome(s, ratio * 1.35, war, chips);
    } else if (stance === "flee") {
      applyFx(s, { pop: -0.08 }, {}).forEach(c => chips.push(c));
      chips.push({ k: "result", r: "fled" });
    } else outcome(s, ratio, war, chips);
    return chips;
  };
  function resolveBattle(s, b, chips, ctx) {
    const ps = playerStrength(s) * terrainBonus(s);
    const fs = ps * b.str * range(s, 0.7, 1.3);
    const ratio = ps / fs;
    s.lastWarTurn = s.turn; s.counters.wars = (s.counters.wars || 0) + 1;
    chips.push({ k: "battle", ratio });
    if (ratio >= 1) { chips.push({ k: "result", r: "win" }); applyFx(s, b.win, ctx).forEach(c => chips.push(c)); }
    else { chips.push({ k: "result", r: "defeat" }); applyFx(s, b.lose, ctx).forEach(c => chips.push(c)); }
  }

  // ------------------------------------------------------------ Nuclear race (§9.4.2)
  function nuclearRace(s) {
    s.rivals.forEach((r, i) => {
      if (!r.met || r.nuke) return;
      let p = r.era > s.era ? 1 : r.era === s.era ? 0.5 : r.era === s.era - 1 ? 0.05 : 0;
      if (rnd(s) < p) { r.nukeAt = s.turn + randInt(s, 1, 3); r.nukePending = true; }
    });
  }
  function rivalNukeCheck(s) {
    s.rivals.forEach((r, i) => {
      if (r.nukePending && s.turn >= r.nukeAt && !s.techs.includes("bomb")) {
        r.nukePending = false; r.nuke = true; s.flags.nukesExist = true;
        if (r.era < 7) r.era = 7;
        const ev = r.rel === 3 ? "nuke_umbrella" : r.rel === 0 ? "nuke_ultimatum" : "nuke_deterrence";
        s.nukeOffer = r.rel === 2;
        s.forced.push({ id: ev, rival: i });
        log(s, { k: "rivalBomb", r: i });
      } else if (r.nukePending && s.techs.includes("bomb")) r.nukePending = false;
    });
    if (s.flags.preemptRisk && !s.techs.includes("bomb") && rnd(s) < 0.25) gameOver(s, "nuclear");
    if (s.techs.includes("bomb")) s.flags.preemptRisk = false;
  }

  // ------------------------------------------------------------ Eras
  function setEra(s, n, ms) {
    if (n <= s.era) return;
    const from = s.era;
    s.era = n; s.turnsInEra = 0;
    const e = H.ERAS[n];
    s.year = Math.max(s.year, e.nominal - 3 * e.step);
    s.eraTurns[n] = s.turn;
    // tags fade unless reinforced
    for (const t in s.tags) if (s.tags[t] > 1 && n - (s.tagEra[t] || 0) >= 2) { s.tags[t]--; s.tagEra[t] = n; }
    s.rivals.forEach(r => { if (r.met) r.era = clamp(Math.max(r.era, n + r.off), 0, 9); });
    s.steps.unshift({ k: "era", from, to: n, ms: ms || e.ms });
    s.target = null;
    log(s, { k: "era", n });
    if (n === 9 && !s.endless) s.flags.victory = true;
  }
  H.setEra = setEra;

  // ------------------------------------------------------------ Log
  function log(s, e) { e.turn = s.turn; e.year = s.year; e.era = s.era; s.log.push(e); if (s.log.length > 400) s.log.shift(); }
  H.log = log;
  function gameOver(s, type) { if (!s.over) { s.over = type; log(s, { k: "over", type }); } }

  // ------------------------------------------------------------ Decisions
  function decisionAvailable(s, d) {
    if (s.era < d.era[0] || s.era > d.era[1]) return false;
    if (d.repeat) { if (s.done[d.id] && s.turn - s.done[d.id] < d.repeat) return false; }
    else if (s.done[d.id]) return false;
    if (d.c && !d.c(s)) return false;
    return true;
  }
  function pickDecision(s) {
    const av = H.DECISIONS.filter(d => d.id !== "FOCUS" && decisionAvailable(s, d));
    if (!av.length) return "FOCUS";
    let best = null, bw = -1;
    av.forEach(d => { const w = d.p + rnd(s) * 25; if (w > bw) { bw = w; best = d; } });
    return best.id;
  }
  H.optionOk = (s, o) => !o.c || o.c(s);

  // ------------------------------------------------------------ Turn flow
  function migrate(s) {
    if (s.realm == null) { s.realm = 1 + (s.tags.conquerors ? 2 : 0) + (s.tags.colonial ? 3 : 0); s.colonies = s.tags.colonial ? 3 : 0; }
    if (s.identity == null) s.identity = 100;
    if (s.decay == null) s.decay = 10;
    if (s.hier == null) s.hier = H.hierTarget ? H.hierTarget(s) : 30;
  }
  H.migrate = migrate;
  H.startTurn = function (s) {
    migrate(s);
    s.turn++; s.turnsInEra++;
    s.steps = [];
    s.step = { k: "decision", id: pickDecision(s) };
  };

  H.choose = function (s, i) {
    const d = H.DECISION_BY_ID[s.step.id];
    const o = d.opts[i];
    if (!o || !H.optionOk(s, o)) return;
    s.done[d.id] = s.turn;
    s.steps = [];
    const chips = applyFx(s, o.fx, { dec: d.id, opt: i, cat: "decision" });
    log(s, { k: "dec", id: d.id, opt: i });
    const evs = drawEvents(s);
    s.steps.push({ k: "ripple", id: d.id, opt: i, chips });
    // religion / era steps queued by applyFx sit at the front; ripple first
    const front = s.steps.filter(x => x.k !== "ripple");
    s.steps = [{ k: "ripple", id: d.id, opt: i, chips }].concat(front);
    evs.forEach(e => s.steps.push({ k: "event", id: e.id, rival: e.rival, idea: e.idea }));
    s.steps.push({ k: "advance" });
    H.next(s);
  };

  H.next = function (s) {
    migrate(s);
    if (s.over && s.step && s.step.k !== "end") { s.steps = []; s.step = { k: "end", type: s.over }; return; }
    const st = s.steps.shift();
    if (!st) { H.startTurn(s); return; }
    s.step = st;
    if (st.k === "event") prepareEvent(s, st);
    if (st.k === "advance") advance(s, st);
    if (st.k === "era" && st.to === 9 && !s.endless) s.steps.unshift({ k: "end", type: "victory" });
    if (st.k === "event" && st.skip) H.next(s);
  };

  const RISK_MOD = { flood: "floodRisk", bigflood: "floodRisk", monsoon: "floodRisk", glof: "floodRisk", drought: "droughtRisk", locusts: "droughtRisk", sandstorm: "droughtRisk", landslide: "landslideRisk", wildfire: "fireRisk", cyclone: "stormRisk", winter: "stormRisk" };
  const HAZ_MOD = { flood: "floodDmg", bigflood: "floodDmg", monsoon: "floodDmg", glof: "floodDmg", drought: "droughtDmg", locusts: "droughtDmg", sandstorm: "droughtDmg", wildfire: "droughtDmg", quake: "quakeDmg", sinkhole: "quakeDmg", eruption: "quakeDmg", cyclone: "stormDmg", winter: "stormDmg" };

  // Disaster responses that depend on the state's institutions, technology and government (see data-events.js)
  function scaleFx(b, k) {
    const out = Object.assign({}, b);
    const sc = v => Array.isArray(v) ? v.map(x => x < 0 ? x * k : x) : (v < 0 ? v * k : v);
    if (out.pop != null) out.pop = sc(out.pop);
    if (out.famineHit != null) out.famineHit = Array.isArray(out.famineHit) ? out.famineHit.map(x => x * k) : out.famineHit * k;
    return out;
  }
  function responseFx(base, r) {
    return s => {
      let b = typeof base === "function" ? base(s) : (base || {});
      b = scaleFx(b, r.scale);
      if (r.noProspLoss && typeof b.prosp === "number" && b.prosp < 0) delete b.prosp;
      const ex = typeof r.fx === "function" ? r.fx(s) : r.fx;
      for (const k in ex) {
        if (typeof ex[k] === "number" && typeof b[k] === "number") b[k] += ex[k];
        else if (k === "timed" && b.timed) b.timed = b.timed.concat(ex.timed);
        else b[k] = ex[k];
      }
      if (r.trust && H.GOV.democratic.includes(s.system)) b.stab = (b.stab || 0) + 3;
      ["stab", "prosp"].forEach(k => { if (b[k] === 0) delete b[k]; });
      return b;
    };
  }
  H.disasterResponses = function (s, ev) {
    if (!ev || ev.cat !== "disaster" || !H.DISASTER_RESPONSES) return [];
    return H.DISASTER_RESPONSES.filter(r => r.c(s)).map(r => r.id);
  };
  H.eventOf = st => {
    const ev = st.idea ? H.ideaEvent(st.idea) : H.EVENT_BY_ID[st.id];
    if (!ev || !st.resp || !st.resp.length) return ev;
    const base = ev.opts ? ev.opts[0].fx : ev.fx;
    const extra = st.resp.map(id => H.DISASTER_RESPONSES.find(r => r.id === id)).filter(Boolean).map(r => ({ t: r.t, fx: responseFx(base, r), resp: r.id }));
    const opts = ev.opts ? ev.opts.concat(extra) : [{ t: H.ENDURE, fx: ev.fx }].concat(extra);
    return Object.assign({}, ev, { opts, fx: undefined });
  };

  function prepareEvent(s, st) {
    if (st.resp == null && !st.idea) st.resp = H.disasterResponses(s, H.EVENT_BY_ID[st.id]);
    const ev = H.eventOf(st);
    if (!ev) { st.skip = true; return; }
    if (ev.c && !st.forced && st.id !== "idea" && !ev.c(s) && !st.queued) { /* still valid when drawn; conditions may shift slightly */ }
    if (st.rival == null && ((ev.id || "").match(/^(trade_partner|alliance_offer|border_tension|rival_contact)$/) || ev.kinEv)) {
      const cand = s.rivals.map((r, i) => ({ r, i })).filter(x => ev.id === "rival_contact" ? !x.r.met && !x.r.gone : ev.kinEv ? x.r.met && x.r.kin && x.r.kinship >= 50 :
        ev.id === "border_tension" ? x.r.met && x.r.rel <= 1 : ev.id === "alliance_offer" ? x.r.met && x.r.rel === 2 : x.r.met && x.r.rel >= 2);
      if (cand.length) st.rival = pick(s, cand).i;
    }
    if (ev.war && ev.war.rival) {
      const cand = s.rivals.map((r, i) => ({ r, i })).filter(x => x.r.met && x.r.rel <= 1);
      st.rival = cand.length ? pick(s, cand).i : null;
    }
    if (ev.cat === "war" && !ev.war && st.rival == null) {
      const cand = s.rivals.map((r, i) => ({ r, i })).filter(x => x.r.met);
      if (cand.length) st.rival = pick(s, cand).i;
    }
    if (!ev.opts && !ev.war) {
      st.chips = applyFx(s, ev.fx, { cat: ev.cat, ev: ev.id, imm: ev.imm, rival: st.rival });
      st.done = true;
      afterEvent(s, ev);
    }
  }
  H.eventChoose = function (s, i) {
    const st = s.step;
    const ev = H.eventOf(st);
    if (st.done) return;
    if (ev.war) {
      const stances = H.warStances(s, ev.war);
      const sc = stances[i]; if (!sc) return;
      const war = Object.assign({ id: ev.id }, ev.war, st.rival != null && ev.war.rival ? { rival: st.rival } : { rival: null });
      st.chips = H.resolveWar(s, war, sc.id);
      st.choice = i;
    } else {
      const o = ev.opts[i];
      if (!o || !H.optionOk(s, o)) return;
      if (st.idea) { st.chips = o.run(s); }
      else st.chips = applyFx(s, o.fx, { cat: ev.cat, ev: ev.id, imm: ev.imm, rival: st.rival });
      st.choice = i;
    }
    st.done = true;
    afterEvent(s, ev);
  };
  function afterEvent(s, ev) {
    if (ev.kind === "bad") s.badStreak++; else if (ev.kind === "good") s.badStreak = 0;
    if (ev.id) log(s, { k: "ev", id: ev.id });
  }

  // Idea events: embrace or let fade
  H.ideaEvent = function (id) {
    const d = H.IDEAS[id];
    return {
      idea: id, kind: "neutral", cat: "idea", img: d.folk ? "I08" : "I03",
      t: L("A new idea spreads", "一种新思想在传播"), x: d.n,
      opts: [
        { t: L("Embrace it", "接纳它"), run: s => { const c = []; adoptIdea(s, id, c); return c; } },
        { t: L("Let it fade", "任其消散"), run: s => { s.rejected[id] = s.turn; return [{ k: "note", t: L("The idea lingers among a few, but does not take hold.", "这种思想在少数人中流传，却没有扎下根来。") }]; } }
      ]
    };
  };
  function queueIdea(s, force) {
    const cand = Object.keys(H.IDEAS).filter(id => {
      const d = H.IDEAS[id];
      if (s.ideas.includes(id) || s.pendingIdeas.includes(id)) return false;
      if (s.rejected[id] && s.turn - s.rejected[id] < 8) return false;
      if (d.era > s.era || (d.folk && s.era > 1 && id !== "fertility")) return false;
      if (d.folk && !d.c && id !== "animism") return false;
      return !d.c || d.c(s);
    });
    if (cand.length && (force || rnd(s) < 0.35)) s.pendingIdeas.push(pick(s, cand));
  }

  // ------------------------------------------------------------ Event drawing (§9.0)
  function hazardWeight(s, key) {
    const e = H.ENVS[s.env], c = H.CLIMS[s.clim], g = H.GEOS[s.geo];
    let w = (e.hz[key] || 0) + (c.hz[key] || 0);
    if (key === "quake") w = (1 + (e.hz.quake || 0)) * g.quake;
    if (key === "eruption") w = g.erupt ? (e.hz.eruption || 1) : 0;
    if (key === "tsunami") w = e.coast ? (e.hz.tsunami || 0.5) * ((s.geo === "G2" || s.geo === "G4") ? 1.5 : 0.3) : 0;
    if (key === "monsoon" && s.clim !== "C2") w = 0;
    if (key === "fever" && !(c.tropical || e.hz.fever || s.flags.rice || s.flags.irrigated)) w = 0;
    return w;
  }
  H.hazardWeight = hazardWeight;
  function drawEvents(s) {
    const out = [];
    // forced (nuclear etc.)
    while (s.forced.length) { const f = s.forced.shift(); out.push({ id: f.id, rival: f.rival }); }
    // consequence queue first
    s.queue = s.queue.filter(q => {
      if (q.at > s.turn) return true;
      const qe = H.EVENT_BY_ID[q.ev];
      if (rnd(s) < q.p && qe && (!qe.qc || qe.qc(s)) && out.length < 3) out.push({ id: q.ev, queued: true });
      return false;
    });
    // ideas
    if (s.pendingIdeas.length && out.length < 2) out.push({ id: "idea", idea: s.pendingIdeas.shift() });
    // stall safeguards
    if (s.era === 3 && !s.religion && s.turnsInEra >= 6) out.push({ id: "prophet" });
    if (s.era <= 1 && !s.flags.strangersArrived && s.turn >= 6) out.push({ id: "strangers" });
    if (s.religion && s.zeal >= 80 && !out.length) {
      const p = s.zeal >= 100 ? 1 : s.zeal >= 90 ? 0.6 : 0.3;
      if (rnd(s) < p) out.push({ id: "religious_war" });
    }
    // random
    let n = rnd(s); n = n < 0.15 ? 0 : n < 0.8 ? 1 : 2;
    n = Math.max(0, n - out.length);
    const el = ecoLevel(s.eco);
    const hzMult = [1, 1, 1.25, 1.5, 2][el];
    for (let k = 0; k < n; k++) {
      const items = [];
      H.EVENTS.forEach(e => {
        if (!e.w || s.era < e.era[0] || s.era > e.era[1]) return;
        if (s.lastEvent === e.id || out.some(o => o.id === e.id)) return;
        if (s.evLast[e.id] && s.turn - s.evLast[e.id] < (e.cat === "disaster" ? 3 : 5)) return;
        if (e.c && !e.c(s)) return;
        let w = e.w;
        if (e.hz) { const h = hazardWeight(s, e.hz); if (h <= 0) return; w *= h; }
        if (e.cat === "disaster" && ["flood", "drought", "landslide", "sandstorm", "bigflood", "monsoon", "wildfire", "locusts", "cyclone", "glof", "sinkhole"].includes(e.id)) w *= hzMult;
        if (RISK_MOD[e.id]) w *= Math.max(0.3, 1 + modSum(s, RISK_MOD[e.id]));
        if (e.cat === "disease") w *= el >= 3 ? 1.25 : el === 0 ? 0.9 : 1;
        if (e.cat === "disaster" || e.cat === "climate") w *= Math.max(0.3, 1 + modSum(s, "disaster") * 0.5);
        if (e.kind === "good" && s.badStreak >= 2) w *= 2.5;
        if (e.id === "peasant_revolt" || e.id === "succession") w *= 1 + Math.max(0, (s.decay || 0) - 30) / 30;
        if (e.id === "peasant_revolt" || e.id === "strike" || e.id === "slave_revolt") w *= 1 + Math.max(0, H.tension(s) - 20) / 25;
        if (e.cat === "war" && s.flags.umbrella) w *= 0.5;
        if (e.cat === "war" && s.era === 0) w *= 0.5;
        if (e.cat === "space" && s.endless) w *= 1.5;
        items.push({ e, w });
      });
      const ch = weighted(s, items);
      if (ch) out.push({ id: ch.e.id });
    }
    out.forEach(o => { s.evLast[o.id] = s.turn; });
    s.lastEvent = out.length ? out[out.length - 1].id : null;
    return out;
  }

  // ------------------------------------------------------------ Advancement (end of turn)
  function advance(s, st) {
    const era = H.ERAS[s.era];
    const rep = { popA: s.pop, techs: [], notes: [] };
    // timed modifiers
    s.timed.forEach(t => t.n--);
    // population
    const c0 = H.calc(s);
    let r = era.r * Math.max(0.2, 1 + modSum(s, "growth")) * (1 + c0.health * 0.5) * (s.stab < 30 ? 0.6 : 0.8 + s.stab / 250);
    if (s.ageing >= 3) r = -0.01;
    let P = s.pop;
    if (P < c0.K) P = P + P * r * (1 - P / c0.K);
    else P = P - (P - c0.K) * 0.3;
    if (s.system === "kin_band" && P > 150 && s.era === 0) s.stab = clamp(s.stab - 2, 0, 100);
    s.pop = Math.max(0, Math.round(P));
    rep.popB = s.pop;
    // stability
    const el = ecoLevel(s.eco), zl = s.religion ? zealLevel(s.zeal) : 0;
    let target = 55 + [5, 0, 0, -5, -10][el] + [0, 5, 5, 0][zl] + (s.prosp - 1) * 20 - [0, 5, 5, 10][s.ageing];
    if (s.flags.vassal) target -= 10;
    const over = H.overreach(s);
    target -= 3 * over + Math.max(0, (s.decay || 0) - 50) * 0.25;
    const tens = H.tension(s);
    target += (s.hier >= 50 && tens < 25 ? 5 : 0) - Math.max(0, tens - 35) * 0.3;
    s.stab = clamp(s.stab + (target - s.stab) * 0.08 + modSum(s, "stabT"), 0, 100);
    // prosperity
    const ptarget = 1 + [0, 0, 0, -0.1, -0.2][el] - [0, 0.05, 0.1, 0.15][s.ageing] + (s.flags.vassal ? -0.15 : 0) - Math.min(0.12, 0.02 * over) - Math.max(0, (s.decay || 0) - 60) * 0.003 - (s.flags.unequal ? 0.05 : 0);
    s.prosp = clamp(s.prosp + (ptarget - s.prosp) * 0.06 + modSum(s, "prospT"), Math.max(0.5, 0.5 + (modSum(s, "prospFloor") || 0)), 1.5);
    // ecology (§3.5.2)
    let dN = 0;
    if (s.eco > 0 && s.eco < 80) dN += s.era >= 6 ? 1 : 2;
    dN += era.foot;
    if (s.pop > 0.9 * c0.K) dN -= 2;
    if (s.econ.includes("factories") && s.techs.includes("bronze") && !s.techs.includes("coke")) dN -= 0;
    dN += modSum(s, "ecoT");
    s.eco = clamp(Math.round(s.eco + dN), 0, 100);
    rep.dEco = dN;
    if (s.eco <= 0) s.zeroEco++; else s.zeroEco = 0;
    if (s.zeroEco >= 3) { s.zeroEco = 0; const ch = applyFx(s, { pop: [-0.4, -0.2], stab: -20 }, {}); darkAge(s, rep); rep.notes.push({ k: "ecoCollapse" }); }
    // zeal (§13.3.1)
    if (s.religion) {
      const rt = H.REL_TYPES[s.religion.type];
      const drift = rt.drift ? rt.drift : randInt(s, -2, 2);
      s.zeal = clamp(Math.round(s.zeal + drift + modSum(s, "zealT")), 0, 100);
    }
    // research
    const c1 = H.calc(s);
    rep.rp = Math.round(c1.rp);
    if (c1.rp > 0) {
      s.rp += c1.rp;
      let guard = 0;
      while (guard++ < 6) {
        if (!s.target || !techAvailable(s, H.TECHS[s.target])) s.target = chooseTarget(s);
        if (!s.target) break;
        const t = H.TECHS[s.target];
        const cost = H.ERAS[t.era].value * (t.frontier ? 6 : t.era === 9 && !t.trig ? 4 : 1) * (t.era > s.era ? 1.6 : 1) * (1 + 0.08 * s.techs.filter(x => H.TECHS[x].era === t.era).length) / branchMult(s, t.br);
        if (s.rp >= cost) { s.rp -= cost; const id = t.id; gainTech(s, id, null); rep.techs.push(id); log(s, { k: "tech", id }); }
        else break;
      }
      // nothing left to research: do not bank points indefinitely
      if (!s.target) s.rp = Math.min(s.rp, c1.rp * 2);
    }
    // ideas
    queueIdea(s, false);
    // resource stall: offer what is missing
    const needs = H.TECH_LIST.filter(t => t.trig && t.era === s.era + 1 && t.res && !s.res[t.res] && t.req.every(q => s.techs.includes(q)));
    if (needs.length && s.turnsInEra >= 5 && !s.queue.some(q => q.ev === "tin_traders")) {
      const res = needs[0].res; s.res[res] = true; rep.notes.push({ k: "resTrade", id: res });
    }
    // nothing left to research because a resource is missing (e.g. no iron): trade for it
    if (!s.target && s.turnsInEra >= 6 && !s.darkAge) {
      const blocked = H.TECH_LIST.find(t => t.era <= s.era + 1 && t.res && !s.res[t.res] && !s.techs.includes(t.id) && t.req.every(q => s.techs.includes(q)) && (!t.frontier || s.endless));
      if (blocked) { s.res[blocked.res] = true; rep.notes.push({ k: "resTrade", id: blocked.res }); }
    }
    if (s.era === 1 && !s.res.copper && s.turnsInEra >= 5) { s.res.copper = true; rep.notes.push({ k: "resTrade", id: "copper" }); }
    // ageing (§14.4)
    const c2 = H.calc(s);
    if (c2.le >= 70 && c2.fert <= 2.1) s.ageTurns++; else s.ageTurns = 0;
    const newAge = s.ageTurns >= 2 ? clamp(1 + Math.floor((s.ageTurns - 2) / 3), 1, 3) : 0;
    if (s.flags.robotCare && newAge > 1) s.ageing = newAge - 1; else s.ageing = newAge;
    // dark age (§16.1)
    if (s.stab <= 0 && s.prosp <= 0.6) s.darkCount++; else s.darkCount = 0;
    if (s.darkCount >= 3 && !s.darkAge) darkAge(s, rep);
    if (s.darkAge && s.stab >= 40 && !s.dormant.length) s.darkAge = false;
    // vassal
    if (s.flags.vassal) {
      s.vassalTurns++;
      for (const t in s.tags) if (s.tags[t] < 3 && rnd(s) < 0.3) { s.tags[t]--; if (s.tags[t] <= 0) delete s.tags[t]; }
      if (!Object.keys(s.tags).length) gameOver(s, "absorbed");
      else if (s.vassalTurns >= 5 && s.stab >= 35 && rnd(s) < 0.4 + (s.flags.resist ? 0.2 : 0)) { liberate(s, null); rep.notes.push({ k: "independence" }); }
    }
    // realm: provinces break away from an overstretched, unstable state
    if (over >= 1 && s.stab < 30 && rnd(s) < 0.12 * over && s.realm - s.colonies > 1) {
      const share = 1 / Math.max(2, s.realm);
      splitKin(s, { share: share * 0.6, land: true, rel: 1 }, null);
      s.decay = clamp(s.decay + 5, 0, 100);
      rep.notes.push({ k: "breakaway" }); log(s, { k: "breakaway" });
    }
    // dynastic cycle: land and office concentrate in fewer hands
    // only states ruled by a hereditary dynasty (kingdoms and empires) go through it
    if (s.era >= 2 && !s.over && !H.DYNASTIC.includes(s.system)) s.decay = clamp(s.decay - 2, 0, 100);
    else if (s.era >= 2 && !s.over) {
      let d = ["absolute", "divine_right", "early_empire", "bureau_empire", "colonial_empire"].includes(s.system) ? 2.5 : 2.0;
      if (s.flags.inequality) d += 0.6;
      d += 0.12 * Math.max(0, s.realm - 3) + 0.5 * over;
      if (s.prosp < 0.8) d += 0.3;
      d += modSum(s, "decayT") + range(s, -0.3, 0.3);
      s.decay = clamp(s.decay + d, 0, 100);
      const f = s.flags;
      if (s.decay < 30) { f.dc1 = f.dc2 = f.dc3 = false; }
      if (s.decay >= 85 && !f.dc3) { f.dc3 = true; s.forced.push({ id: "mandate_lost" }); }
      else if (s.decay >= 65 && !f.dc2) { f.dc2 = true; s.forced.push({ id: "corrupt_court" }); }
      else if (s.decay >= 45 && !f.dc1) { f.dc1 = true; s.forced.push({ id: "land_grab" }); }
    }
    // social hierarchy drifts toward what the land, the government and the traditions support
    s.hier = clamp(s.hier + (H.hierTarget(s) - s.hier) * 0.1, 0, 100);
    // feudal lords: loyalty to the crown wears away, faster when the court is corrupt and the realm too big
    if (s.system === "feudal" && !s.over) {
      if (s.loyalty == null) s.loyalty = 70;
      s.loyalty = clamp(s.loyalty - 2.5 - 0.03 * s.decay - over + (s.inst.standing_army ? 0.5 : 0) + range(s, -1, 1), 0, 100);
      if (s.loyalty <= 15 && !s.flags.duchyAsked) { s.flags.duchyAsked = true; s.forced.push({ id: "duchy_secedes" }); }
      if (s.loyalty > 30) s.flags.duchyAsked = false;
    }
    // space colonies: light-speed delay makes rule from home ever harder
    if (s.flags.spaceCol && !s.over) {
      const pr = { interplanetary_federation: 1, planetary_union: 2, habitat_technocracy: 2, charter_company: 4 }[s.system] || 6;
      s.spacePressure = (s.spacePressure || 0) + pr + range(s, 0, 1);
      if (s.spacePressure >= 30 && s.colonies > 0 && !s.flags.spaceAsked) { s.flags.spaceAsked = true; s.forced.push({ id: "colony_independence" }); }
    }
    // kin neighbours drift apart; below 30 kinship they are a separate people with their own name
    s.rivals.forEach((r, i) => {
      if (!r.kin || r.gone || r.kinship < 30) return;
      r.kinship = clamp(r.kinship - (r.rel >= 3 ? 2 : r.rel <= 0 ? 4 : 3) * (r.space ? 2 : 1), 0, 100);
      if (r.kinship < 30) { if (r.rel === 3) r.rel = 2; rep.notes.push({ k: "kinDrift", r: i }); log(s, { k: "kinDrift", r: i }); }
    });
    // identity: erodes under foreign rule, slowly recovers in freedom
    if (s.flags.vassal) s.identity = clamp(s.identity - 3, 0, 100);
    else s.identity = clamp(s.identity + (s.flags.reservation ? 0.5 : 1.5), 0, 100);
    if (s.identity <= 0) gameOver(s, "absorbed");
    if (s.flags.unequal && s.era >= 7) s.flags.unequal = false;
    // rivals
    s.rivals.forEach(rv => { if (rv.met) rv.era = clamp(Math.max(rv.era, s.era + rv.off), 0, 9); });
    rivalNukeCheck(s);
    // expire timed
    s.timed = s.timed.filter(t => t.n > 0);
    // time (an era that began during this advancement has already set its own year)
    if (s.turnsInEra > 0) s.year += H.ERAS[s.era].step;
    if (s.pop < 10) gameOver(s, "extinction");
    if (s.flags.llm && s.era < 9) setEra(s, 9, "J01");
    st.rep = rep;
  }
  function darkAge(s, rep) {
    s.darkAge = true; s.darkCount = 0;
    const shelf = s.techs.filter(id => H.TECHS[id].era >= Math.max(0, s.era - 1) && H.TECHS[id].era <= s.era && !H.TECHS[id].start && !H.TECHS[id].trig);
    s.dormant = Array.from(new Set(s.dormant.concat(shelf)));
    s.shelvedEra = s.era;
    const simple = { 0: "kin_band", 1: "chiefdom", 2: "chiefdom", 3: "early_monarchy", 4: "feudal", 5: "absolute", 6: "junta", 7: "junta", 8: "junta", 9: "junta" }[s.era];
    s.system = simple;
    s.decay = Math.min(s.decay || 0, 20); s.flags.dc1 = s.flags.dc2 = s.flags.dc3 = false;
    s.prosp = clamp(s.prosp - 0.1, 0.5, 1.5);
    rep.notes.push({ k: "darkAge", n: shelf.length });
    log(s, { k: "dark" });
  }

  // ------------------------------------------------------------ Religion founding
  H.foundReligion = function (s, type) {
    const rt = H.REL_TYPES[type];
    s.religion = { type, tpl: randInt(s, 0, REL_TPL.length - 1), x: randInt(s, 0, REL_X.length - 1), turn: s.turn };
    s.zeal = rt.z0;
    s.inst.priesthood = Math.max(s.inst.priesthood || 0, H.INST.priesthood.p);
    log(s, { k: "religion", type });
  };
  H.religionLean = function (s) {
    const leans = s.ideas.map(i => H.IDEAS[i] && H.IDEAS[i].lean).filter(Boolean);
    return leans.length ? leans[leans.length - 1] : "polytheism";
  };

  // ------------------------------------------------------------ Chronicle
  H.legacyTitle = function (s) {
    let best = null, bv = -1;
    for (const t in s.tags) { const d = H.TAGS[t]; if (!d || !d.leg) continue; const v = s.tags[t] * 10 - (s.tagSrc[t] ? s.tagSrc[t].turn * 0.01 : 1); if (v > bv) { bv = v; best = d.leg; } }
    return best;
  };
  H.furthestChoices = function (s) {
    const list = Object.keys(s.tagSrc).filter(t => s.tags[t]).map(t => ({ t, src: s.tagSrc[t], score: s.tags[t] * 10 + (s.turn - s.tagSrc[t].turn) * 0.3 }));
    list.sort((a, b) => b.score - a.score);
    const seen = {}, out = [];
    list.forEach(x => { const key = x.src.dec + ":" + x.src.opt; if (!seen[key] && out.length < 3) { seen[key] = 1; out.push(x); } });
    return out;
  };

  H.SAVE_VERSION = SAVE_VERSION;
})();
