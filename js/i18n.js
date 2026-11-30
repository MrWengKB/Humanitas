/* Humanitas — localization core.
 * Every piece of game text is written as L('English', '简体中文').
 * Traditional Chinese (繁體) is generated from the Simplified text by tools/build-tw.js
 * into js/lang-tw.js (a lookup table), so the source only holds two languages.
 */
(function () {
  "use strict";
  const H = (window.H = window.H || {});

  H.L = function (en, zh) { return { en: en, zh: zh }; };

  H.LANGS = [
    { id: "en", label: "English" },
    { id: "zh", label: "简体中文" },
    { id: "tw", label: "繁體中文" }
  ];

  H.lang = "en";

  function detectLang() {
    const n = (navigator.language || "en").toLowerCase();
    if (n.startsWith("zh")) {
      if (n.includes("tw") || n.includes("hk") || n.includes("mo") || n.includes("hant")) return "tw";
      return "zh";
    }
    return "en";
  }
  H.detectLang = detectLang;

  // Resolve a localized object (or plain string) to text in the current language.
  H.tx = function (o, params) {
    if (o == null) return "";
    let s;
    if (typeof o === "string") s = o;
    else if (H.lang === "tw") s = (window.HTW && window.HTW[o.zh]) || toTW(o.zh) || o.en;
    else s = o[H.lang] || o.en;
    if (params) s = s.replace(/\{(\w+)\}/g, (m, k) => (params[k] != null ? params[k] : m));
    return s;
  };

  // Fallback character conversion for strings built at runtime (names etc.)
  function toTW(s) {
    if (!s) return s;
    const map = window.HTW_CHARS;
    if (!map) return s;
    let out = "";
    for (const ch of s) out += map[ch] || ch;
    return out;
  }
  H.toTW = toTW;

  // UI string table
  const L = H.L;
  H.UI = {
    newGame: L("New Game", "新游戏"),
    continue: L("Continue", "继续"),
    loadSaves: L("Load Saves", "读取存档"),
    exportSaves: L("Export Saves", "导出存档"),
    options: L("Options", "选项"),
    back: L("Back", "返回"),
    close: L("Close", "关闭"),
    tagline: L("From the first fire to the first thinking machine.", "从第一堆篝火，到第一台会思考的机器。"),
    version: L("Version {v}", "版本 {v}"),
    suggestFeature: L("Suggest a feature", "提出功能建议"),
    installApp: L("Install app", "安装 App"),
    installTitle: L("Play Humanitas as an app", "把《人类文明》安装成 App"),
    installApk: L("Download the Android app. It plays offline and keeps your saves on the phone.", "下载安卓 App，离线也能玩，存档保存在手机上。"),
    installDownload: L("Download", "下载"),
    installPwa: L("Install it on this device to open it from your home screen or desktop, even offline.", "安装到这台设备上，就能从主屏幕或桌面直接打开，离线也能玩。"),
    installBtn: L("Install", "安装"),
    installIos: L("Tap the Share button, then \u201cAdd to Home Screen\u201d.", "点浏览器的「分享」按钮，再选「添加到主屏幕」。"),
    installOther: L("Use your browser\u2019s menu and choose \u201cInstall app\u201d or \u201cAdd to Home Screen\u201d.", "在浏览器菜单里选择「安装应用」或「添加到主屏幕」。"),
    notNow: L("Not now", "以后再说"),
    ok: L("OK", "知道了"),
    // new game
    ngTitle: L("A New People", "新的族群"),
    ngName: L("Name your people", "为你的族群命名"),
    ngNamePh: L("e.g. the River Folk", "例如：河畔之民"),
    ngDifficulty: L("Starting conditions", "起始条件"),
    diffRandom: L("Random", "随机"),
    diffGentle: L("Gentle", "温和"),
    diffStandard: L("Standard", "标准"),
    diffHarsh: L("Harsh", "严酷"),
    diffBrutal: L("Brutal", "残酷"),
    diffRandomD: L("Any place the world can offer.", "世界可能给出的任何地方。"),
    diffGentleD: L("Fertile rivers, mild skies, quiet ground.", "肥沃的河流、温和的天空、安稳的大地。"),
    diffStandardD: L("Any common combination of land and sky.", "任何常见的地形与气候组合。"),
    diffHarshD: L("Deserts, steppes, islands, ice or shaking ground.", "沙漠、草原、海岛、冰原或动荡的大地。"),
    diffBrutalD: L("Tundra, or a glacial valley on a volcanic fault.", "苔原，或位于火山断层上的冰川谷。"),
    begin: L("Begin", "开始"),
    defaultPeople: L("the People", "无名之民"),
    // start reveal
    yourHome: L("Your Homeland", "你们的家园"),
    environment: L("Environment", "环境"),
    geology: L("Geology", "地质"),
    climate: L("Climate", "气候"),
    startJourney: L("Begin the story", "开始讲述"),
    // HUD
    turn: L("Turn {n}", "第 {n} 回合"),
    menu: L("Menu", "菜单"),
    pPop: L("Population", "人口"),
    pTech: L("Technology", "科技"),
    pEcon: L("Economy", "经济"),
    pPol: L("Politics", "政治"),
    pEco: L("Ecology", "生态"),
    pStab: L("Stability", "稳定度"),
    pProsp: L("Prosperity", "繁荣度"),
    pZeal: L("Religious Zeal", "宗教狂热"),
    civ: L("Civilization", "文明"),
    tabTags: L("Traits", "特质"),
    tabTech: L("Technology", "科技"),
    tabSociety: L("Society", "社会"),
    tabRivals: L("Neighbours", "邻邦"),
    tabLog: L("Chronicle", "编年史"),
    // decision / ripple
    decision: L("Decision", "抉择"),
    ripple: L("Ripples", "涟漪"),
    immediate: L("Immediate", "即时影响"),
    newTag: L("New trait", "新特质"),
    echoes: L("Echoes", "回响"),
    echoGeneric: L("Something has been set in motion. Its consequences will come later.", "某些事情已经开始运转，后果将在日后显现。"),
    continueBtn: L("Continue", "继续"),
    locked: L("Locked", "未解锁"),
    noEffect: L("No immediate change", "没有即时变化"),
    events: L("Meanwhile…", "与此同时……"),
    quietTurn: L("The seasons pass without great events.", "岁月流转，没有大事发生。"),
    respond: L("How do we respond?", "我们如何应对？"),
    advancement: L("The Years Pass", "岁月流逝"),
    discovered: L("Discovered", "新发现"),
    popChange: L("Population {a} → {b}", "人口 {a} → {b}"),
    nextTurn: L("Next turn", "下一回合"),
    // era
    newEra: L("A New Era", "新的时代"),
    eraBegins: L("The {era} begins", "{era}开始了"),
    nowAvailable: L("Now within reach", "现在可以触及"),
    carryForward: L("Traits that carry forward", "延续下来的特质"),
    // tabs
    noTags: L("No lasting traits yet.", "还没有长久的特质。"),
    techIndex: L("Technology Index {n}", "科技指数 {n}"),
    researching: L("Researching: {t}", "正在研究：{t}"),
    researchNone: L("Nothing left to research in this era.", "本时代已无可研究的科技。"),
    dormant: L("Dormant", "雪藏"),
    system: L("Political system", "政治体制"),
    institutions: L("Institutions", "制度"),
    economy: L("Economic milestones", "经济里程碑"),
    ideas: L("Beliefs & ideas", "信仰与思想"),
    religion: L("Religion", "宗教"),
    noReligion: L("No organized religion yet.", "尚无有组织的宗教。"),
    lifeExp: L("Life expectancy", "预期寿命"),
    fertility: L("Fertility", "生育率"),
    carrying: L("Carrying capacity", "环境承载力"),
    resources: L("Known resources", "已知资源"),
    noRivals: L("Your people have not yet met another people.", "你的族群还没有遇见其他族群。"),
    relationship: L("Relationship", "关系"),
    rivalEra: L("Era", "时代"),
    hasBomb: L("Has nuclear weapons", "拥有核武器"),
    // pause menu
    resume: L("Resume", "继续游戏"),
    save: L("Save Game", "保存游戏"),
    load: L("Load Game", "读取游戏"),
    quitTitle: L("Quit to Title", "返回标题"),
    quitConfirm: L("Return to the title screen? Progress since your last save is kept in the autosave.", "返回标题画面？上次保存后的进度会保留在自动存档里。"),
    // saves
    slot: L("Slot {n}", "存档 {n}"),
    autosave: L("Autosave", "自动存档"),
    empty: L("Empty", "空"),
    saveHere: L("Save here", "保存到这里"),
    overwrite: L("Overwrite this save?", "覆盖这个存档？"),
    loadBtn: L("Load", "读取"),
    deleteBtn: L("Delete", "删除"),
    deleteConfirm: L("Delete this save? This cannot be undone.", "删除这个存档？此操作无法撤销。"),
    saved: L("Game saved.", "游戏已保存。"),
    loaded: L("Game loaded.", "游戏已读取。"),
    noSaves: L("No saves yet.", "还没有存档。"),
    exportTitle: L("Export & Import", "导出与导入"),
    exportDesc: L("Saves live in this browser only. Download them as a file to keep a copy or move them to another device.", "存档只保存在这个浏览器里。把它们下载成文件，可以备份或转移到其他设备。"),
    exportBtn: L("Download all saves", "下载全部存档"),
    importBtn: L("Import saves from file", "从文件导入存档"),
    importDone: L("Imported {n} saves.", "已导入 {n} 个存档。"),
    importFail: L("That file is not a Humanitas save file.", "这个文件不是 Humanitas 的存档。"),
    copyBtn: L("Copy as text", "复制为文本"),
    copied: L("Copied to clipboard.", "已复制到剪贴板。"),
    // options
    optLanguage: L("Language", "语言"),
    optMusic: L("Music", "音乐"),
    optVolume: L("Music volume", "音乐音量"),
    optTextSize: L("Text size", "文字大小"),
    optSmall: L("Small", "小"),
    optMedium: L("Medium", "中"),
    optLarge: L("Large", "大"),
    optHints: L("Show option effects", "显示选项效果"),
    optHintsFull: L("Detailed", "详细"),
    optHintsVague: L("Hints only", "仅提示"),
    optHintsOff: L("Hidden", "隐藏"),
    optImages: L("Illustrations", "插图"),
    optAutosave: L("Autosave every turn", "每回合自动存档"),
    optAnim: L("Animations", "动画效果"),
    on: L("On", "开"),
    off: L("Off", "关"),
    optReset: L("Delete all data", "删除全部数据"),
    optResetConfirm: L("Delete all saves and settings? This cannot be undone.", "删除全部存档和设置？此操作无法撤销。"),
    yes: L("Yes", "是"),
    no: L("No", "否"),
    // endings
    victory: L("The Age of Thinking Machines", "思考机器的时代"),
    victoryText: L("A machine answers in your people's own words. From a few dozen people by the water to this: your civilization has reached the AI Age.", "一台机器用你们族群自己的语言作答。从水边的几十个人走到今天，你的文明已经进入 AI 时代。"),
    gameOver: L("The Story Ends", "故事终结"),
    endExtinction: L("Too few remain to carry the fire. The camps fall silent, and the land grows over them.", "剩下的人太少，已无法让火种延续。营地归于沉寂，草木覆盖了它们。"),
    endAbsorbed: L("Your people live on, but as part of another civilization. Their old names are remembered only in a few carvings.", "你的族群仍然活着，却已成为另一个文明的一部分。旧日的名字只留在几处刻痕里。"),
    endNuclear: L("The sky burns. When the ash settles, there is no one left to write the chronicle.", "天空燃烧。灰烬落定时，已无人书写这部编年史。"),
    chronicle: L("Chronicle", "编年史"),
    legacy: L("Legacy", "遗产"),
    furthest: L("The choices that rippled furthest", "影响最深远的抉择"),
    finalState: L("Final state", "最终状态"),
    timeline: L("Timeline", "时间线"),
    turnsPlayed: L("{n} turns", "{n} 个回合"),
    endless: L("Continue to the Frontier", "继续前往前沿"),
    toTitle: L("Return to title", "返回标题"),
    // misc
    bce: L("{y} BCE", "公元前 {y} 年"),
    ce: L("{y} CE", "公元 {y} 年"),
    darkAge: L("Dark Age", "黑暗时代"),
    vassal: L("Under foreign rule", "受外族统治"),
    yearsPerTurn: L("~{n} years per turn", "每回合约 {n} 年"),
    level: L("Level {n}", "等级 {n}"),
    none: L("None", "无"),
    perTurn: L("/turn", "/回合"),
    battleWin: L("Victory", "胜利"),
    battleLose: L("Defeat", "失败"),
    strength: L("Strength ratio {r}", "实力比 {r}"),
    chooseType: L("What kind of faith is it?", "这是一种什么样的信仰？")
  };

  H.t = function (key, params) { return H.tx(H.UI[key] || key, params); };
})();
