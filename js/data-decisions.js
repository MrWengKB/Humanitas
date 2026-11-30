/* Humanitas — Decision catalogue (GDD §6, §7, §3.5.5).
 * Each decision: id, era [min,max], c (condition), p (priority), t (title), q (prompt), opts.
 * Option: t (label), fx (effects), c (availability), lock (reason shown when locked), img (card image).
 */
(function () {
  "use strict";
  const H = window.H, L = H.L;
  const has = (s, id) => s.techs.includes(id);
  const tag = (s, id) => !!s.tags[id];
  const sys = (s, list) => list.includes(s.system);
  const dry = s => !!H.CLIMS[s.clim].dry;
  const arid = s => ["C4", "C5"].includes(s.clim) || s.env === "E6";
  const monarchy = s => sys(s, ["early_monarchy", "early_empire", "bureau_empire", "theocracy", "tyranny", "feudal", "divine_right", "khanate", "chiefdom", "theo_chiefdom"]);

  const D = [];
  const add = d => D.push(d);

  // ============================================================ Paleolithic (Dawn)
  add({ id: "D1", era: [0, 0], p: 100, t: L("How do we feed ourselves?", "我们靠什么吃饭？"),
    q: L("The band must choose how it lives. This choice will shape its tools, its leaders and its stories for thousands of years.", "这个群体必须决定如何生存。这个选择将在此后数千年里塑造他们的工具、领袖和故事。"),
    cards: true,
    opts: [
      { id: "hunt", img: "E01", t: L("Hunting", "狩猎"), d: L("Follow the great beasts with spear and fire.", "手持长矛与火把，追逐巨兽。"),
        fx: { pop: 0.05, focus: { Wpn: 1.5 }, tag: "hunter", flag: "injuries", queue: [{ ev: "megafauna", d: [3, 6], p: 0.5, hint: L("The great beasts will not last forever.", "巨兽不会永远存在。") }] } },
      { id: "gather", img: "E02", t: L("Gathering", "采集"), d: L("Learn every root, nut and berry of the land.", "认识这片土地上的每一种根茎、坚果与浆果。"),
        fx: { pop: 0.03, stab: 5, focus: { Tool: 1.5 }, tag: "plant_lore", tech: "herbal_lore" } },
      { id: "tend", img: "E03", t: L("Tending Wild Plants", "照料野生植物"), d: L("Weed and harvest the wild grasses by the river.", "在河边为野草除杂、收割。"),
        fx: { pop: 0.06, health: -0.03, focus: { Agr: 1.5 }, tag: "tillers", flag: "settled" } },
      { id: "fish", img: "E04", t: L("Fishing & Shoreline Foraging", "捕鱼与岸边采集"), d: L("The water gives food in every season.", "水在每个季节都提供食物。"),
        fx: s => ({ pop: ["E2", "E4", "E5", "E10"].includes(s.env) ? 0.1 : 0.05, famine: -0.1, focus: { Nav: 1.5 }, tag: "water_people", flag: "contactSoon" }) },
      { id: "herds", img: "E05", t: L("Following the Herds", "追随兽群"), d: L("Walk with the migrating herds wherever they go.", "跟随迁徙的兽群，它们去哪里，我们就去哪里。"),
        fx: s => ({ pop: 0.02, disaster: -0.3, focus: { Agr: 1.2, Tool: 1.2 }, tag: "wanderers", flag: s.env === "E8" ? "forestRoaming" : "herdPath" }) },
      { id: "mixed", img: "E06", t: L("Mixed Foraging", "混合采集"), d: L("A little of everything; never all eggs in one basket.", "什么都做一点，不把鸡蛋放在一个篮子里。"),
        fx: { pop: 0.03, focus: { Wpn: 1.1, Tool: 1.1, Agr: 1.1, Med: 1.1, Nav: 1.1, Know: 1.1, Con: 1.1 }, tag: "generalists" } }
    ] });

  add({ id: "D2", era: [0, 0], p: 50, t: L("Who leads the band?", "谁来带领这个群体？"),
    q: L("Disputes grow as the band grows. Someone must decide when to move, whom to trust and how to share.", "群体越大，争执越多。总得有人决定何时迁徙、信任谁、如何分配。"),
    opts: [
      { t: L("The strongest hunter", "最强的猎手"), fx: { mil: 0.1, inst: "leadership", tag: "chiefs_rule", flag: "chiefPath" } },
      { t: L("A council of elders", "长老议事会"), fx: { stab: 10, focus: { Know: 1.15 }, inst: "leadership", tag: "elder_wisdom", flag: "councilPath" } },
      { t: L("The one who speaks to spirits", "能与神灵沟通的人（萨满）"), fx: { stab: 5, idea: "shamanism", inst: "leadership", tag: "spirit_guides", flag: "theoPath" } },
      { t: L("No single leader; we decide together", "没有首领，大家一起决定"), fx: { stab: 5, system: "egalitarian", inst: "leadership", tag: "egalitarian_band" } }
    ] });

  add({ id: "D3", era: [0, 0], p: 40, t: L("Do we stay or move?", "留下，还是迁徙？"),
    q: L("The camp by the water is good, but the seasons change and the herds move on.", "水边的营地很好，但季节变换，兽群远去。"),
    opts: [
      { t: L("Stay by the water all year", "全年留在水边"), fx: { growth: 0.1, disaster: 0.1, tag: "rooted", flag: "settled" } },
      { t: L("Move between seasonal camps", "在季节营地之间往返"), fx: { disaster: -0.25, tag: "seasonal_round" } },
      { t: L("Keep moving, follow the food", "不停迁徙，追随食物"), fx: { disaster: -0.5, growth: -0.05, tag: "wanderers" } }
    ] });

  add({ id: "D4", era: [0, 0], p: 35, t: L("What is fire for?", "火是用来做什么的？"),
    q: L("They can keep a fire alive for months now. The elders argue about what it is really for.", "他们现在能让火持续燃烧好几个月。长老们争论着火究竟该用来做什么。"),
    opts: [
      { t: L("Cooking and warmth", "烹饪与取暖"), fx: { pop: 0.03, tech: "cooking", health: 0.03 } },
      { t: L("Shaping the land: burn the brush to drive the game", "塑造大地：烧掉灌木，驱赶猎物"),
        fx: s => ({ food: 0.08, eco: -3, ecoT: dry(s) ? -1 : 0, tag: "land_shapers", flag: "fireStick" }) },
      { t: L("A sacred flame that must never die", "一团永不熄灭的圣火"), fx: { stab: 10, idea: "fire_cult", tag: "flame_keepers" } },
      { t: L("Hardening wood and tools", "烤硬木头与工具"), fx: { focus: { Wpn: 1.2, Tool: 1.2 }, tech: "fire_spear" } }
    ] });

  add({ id: "D5", era: [0, 1], p: 90, c: s => s.flags.strangersArrived && !s.flags.d5, t: L("Strangers at the river", "河边的陌生人"),
    q: L("People with different words and different tools have made camp across the river. They watch you as you watch them.", "一群说着不同话语、拿着不同工具的人在河对岸扎营。他们注视着你们，正如你们注视着他们。"),
    opts: [
      { t: L("Exchange gifts", "互赠礼物"), fx: { econ: "barter", tag: "open_hands", rel: 1, flag: "d5", queue: [{ ev: "contact_cough", d: [1, 2], p: 0.5 }] } },
      { t: L("Watch, but avoid them", "观察，但避开他们"), fx: { flag: "d5" } },
      { t: L("Drive them away", "把他们赶走"), fx: { mil: 0.05, stab: 5, rel: -2, tag: "wary", flag: "d5" } },
      { t: L("Invite them to join us", "邀请他们加入我们（通婚）"), fx: { pop: [0.2, 0.4], timed: [{ k: "stabT", v: -2.5, n: 2 }], tag: "blended", flag: "d5", rel: 1, techChance: 0.5 } }
    ] });

  add({ id: "D6", era: [0, 0], p: 30, t: L("How do we treat our dead?", "我们如何对待逝者？"),
    q: L("An old woman who remembered every path through the hills has died. The band gathers around her body.", "一位记得山间每一条小路的老妇人去世了。人们围在她的遗体旁。"),
    opts: [
      { t: L("Bury them with goods", "随葬器物下葬"), fx: { stab: 5, idea: "ancestor", focus: { Tool: 1.1 }, flag: "ornaments" } },
      { t: L("Paint their stories on cave walls", "把他们的故事画在洞壁上"), fx: { tech: "cave_art", focus: { Know: 1.2 }, tag: "storytellers" } },
      { t: L("Return them to nature", "让他们回归自然"), fx: {} }
    ] });

  add({ id: "D7", era: [0, 0], p: 25, t: L("A good season leaves extra food", "丰收的季节留下余粮"),
    q: L("For the first time in memory there is more food than the band can eat.", "有记忆以来第一次，食物多得吃不完。"),
    opts: [
      { t: L("Dry and store it", "晒干储存"), fx: { famine: -0.25, tag: "planners", flag: "storage" } },
      { t: L("Hold a great feast", "举行盛大的宴会"), fx: { stab: 10, pop: 0.02, tag: "feast_givers" } },
      { t: L("Trade it to neighbours", "拿去和邻居交换"), fx: { econ: "barter", tag: "traders", flag: "strangersArrived" } }
    ] });

  add({ id: "BAND", era: [0, 0], p: 80, c: s => s.system === "kin_band" && s.pop > 110 && !s.flags.bandSplit,
    t: L("The band has grown too large", "群体变得太大了"),
    q: L("There are too many faces to know them all. Quarrels between families no longer end at the fire.", "人多得已经认不全了。家族之间的争吵，篝火边再也平息不了。"),
    opts: [
      { t: L("Split into two bands", "分成两个群体"), fx: { pop: -0.4, stab: 10, flag: "bandSplit", kinSplit: { rel: 3, kinShare: 0.4 } } },
      { t: L("Form an assembly of all families", "成立所有家族的议事会"), fx: { system: "egalitarian", inst: "customary_law", flag: "bandSplit" } },
      { t: L("Let the elders hold court", "由长老来裁断纷争"), fx: { inst: "customary_law", stab: 5, flag: "bandSplit" } }
    ] });

  // ============================================================ Ecology restoration
  add({ id: "RECO1", era: [0, 3], p: 60, c: s => s.eco < 60 || s.flags.megafaunaDecline, t: L("The land grows thin", "土地日渐贫瘠"),
    q: L("The herds are smaller and the groves thinner than the old ones remember.", "兽群变小了，树林也比老人们记忆中稀疏。"),
    opts: [
      { t: L("Declare some forests and herds sacred", "宣布部分森林与兽群为神圣"), fx: { ecoT: 1, food: -0.05, tag: "keepers_land" } },
      { t: L("Limit the hunt by season", "按季节限制狩猎"), fx: { ecoT: 1, food: -0.03, flag: "huntLimit" } },
      { t: L("Take what we need", "需要什么就拿什么"), fx: {} }
    ] });
  add({ id: "RECO2", era: [3, 6], p: 60, c: s => s.eco < 60 || s.flags.erosion, t: L("The hills are bare", "山丘光秃秃的"),
    q: L("Forests have been cut for ships, fuel and building. Rain now washes the soil into the rivers.", "森林被砍去造船、烧火和建房。雨水把泥土冲进了河里。"),
    opts: [
      { t: L("Replant forests on the hills", "在山丘上重新植树"), fx: { timed: [{ k: "ecoT", v: 3.4, n: 3 }, { k: "prospT", v: -0.017, n: 3 }], flag: "replanted" } },
      { t: L("Import timber from abroad", "从国外进口木材"), fx: { prosp: -0.1, flag: "timberImport" } },
      { t: L("Keep cutting", "继续砍伐"), fx: { prosp: 0.05, eco: -3, flag: "erosion" } }
    ] });
  add({ id: "RECO3", era: [6, 9], p: 60, c: s => s.eco < 60, t: L("Saving what is left", "拯救剩下的一切"),
    q: L("Smog hangs over the cities and the wetlands are drained. Scientists and poets alike call for protection.", "烟雾笼罩城市，湿地被抽干。科学家与诗人一起呼吁保护。"),
    opts: [
      { t: L("National parks and wetland restoration", "国家公园与湿地修复"), fx: { eco: 5, ecoT: 1, prosp: -0.03, tag: "tourism", disaster: -0.1 } },
      { t: L("Clean up rivers and air", "治理河流与空气"), fx: { eco: 3, health: 0.03, flag: "cleanup" } },
      { t: L("Growth first", "发展优先"), fx: { prosp: 0.05, flag: "growthFirst" } }
    ] });

  // ============================================================ Neolithic
  add({ id: "N0", era: [1, 1], p: 85, c: s => sys(s, ["kin_band", "egalitarian"]), t: L("The village outgrows the band", "村落超出了群队的规模"),
    q: L("Hundreds now live in one place. The old ways of the band no longer hold them together.", "现在有几百人住在一起。群队的旧规矩已经维系不住他们了。"),
    opts: [
      { t: L("A council of clan heads", "由各氏族首领组成议会"), fx: { system: "tribal_council", inst: "customary_law", stab: 5 } },
      { t: L("A chief who rules and redistributes", "一位统治并再分配的酋长"), fx: { system: "chiefdom", inst: "chieftaincy", mil: 0.05 } },
      { t: L("A chief chosen by the spirits", "由神灵选定的酋长"), c: s => tag(s, "spirit_guides") || tag(s, "flame_keepers") || s.flags.theoPath, lock: L("Needs a spiritual tradition", "需要灵性传统"),
        fx: { system: "theo_chiefdom", inst: "priesthood", stab: 10 } },
      { t: L("Keep deciding together", "继续共同决定"), fx: { system: "egalitarian", stab: 5, mil: -0.05 } }
    ] });

  add({ id: "N1", era: [1, 1], p: 70, t: L("The great shift: how fully do we commit to farming?", "大转变：我们要多大程度地投入农耕？"),
    q: L("The seeds sown last spring have returned many times over. Some say we should stay and farm forever.", "去年春天播下的种子收获了好几倍。有人说，我们应该永远留下来耕种。"),
    opts: [
      { t: L("Full agriculture, settled villages", "全面农耕，定居村落"), fx: { growth: 0.5, focus: { Agr: 1.5 }, stab: -5, eco: -5, tag: "farmers", flag: "fields" } },
      { t: L("Fields and herds together", "农牧结合"), fx: { growth: 0.25, famine: -0.2, tag: "mixed_farmers", flag: "fields", queue: [{ ev: "zoonosis", d: [2, 5], p: 0.4, hint: L("The animals sleep close to the children.", "牲畜就睡在孩子们身边。") }] } },
      { t: L("Pastoral nomadism", "游牧"), fx: s => ({ growth: 0.1, mil: 0.1, tag: "herders", ecoT: (s.env === "E9" || s.clim === "C3" || s.clim === "C5") ? -1 : 0 }) },
      { t: L("Remain foragers", "继续采食"), fx: { stab: 5, health: 0.05, tag: "foragers", ecoT: 1 } }
    ] });

  add({ id: "N2", era: [1, 1], p: 55, c: s => s.flags.fields, t: L("Which crops do we favour?", "我们偏重哪种作物？"),
    q: L("Every field can grow only so much. Which plants will feed the villages?", "每块田的产出都有限。用什么作物来养活村落？"),
    opts: [
      { t: L("Wheat and barley", "小麦与大麦"), c: s => ["C5", "C6", "C8", "C9", "C3", "C7"].includes(s.clim), lock: L("Wrong climate", "气候不适合"), fx: { food: 0.08, inst: "census", flag: "grain" } },
      { t: L("Rice", "水稻"), c: s => ["C2", "C7", "C1"].includes(s.clim), lock: L("Needs a wet, warm climate", "需要温暖湿润的气候"), fx: { food: 0.15, K: 0.15, flag: "rice", queue: [{ ev: "fever", d: [2, 5], p: 0.4 }] } },
      { t: L("Millet and sorghum", "粟与高粱"), c: s => ["C3", "C5", "C4", "C6"].includes(s.clim), lock: L("Needs a dry climate", "需要干燥的气候"), fx: { food: 0.05, famine: -0.25, flag: "grain" } },
      { t: L("Tubers and fruit trees", "块茎与果树"), c: s => ["C1", "C2", "C8", "C7"].includes(s.clim), lock: L("Needs a mild, wet climate", "需要温和湿润的气候"), fx: { food: 0.1, flag: "tubers" } },
      { t: L("Hardy highland crops and terraces", "耐寒高地作物与梯田"), c: s => ["C11", "C10", "C9"].includes(s.clim) || ["E3", "E11", "E12"].includes(s.env), lock: L("Needs highlands", "需要高地"), fx: { tech: "terraces", famine: -0.2, disaster: -0.1 } },
      { t: L("Whatever grows", "能长什么就种什么"), fx: { food: 0.03 } }
    ] });

  add({ id: "N3", era: [1, 1], p: 50, c: s => s.flags.fields, t: L("Who owns the land?", "土地归谁所有？"),
    q: L("Fields are worth fighting over now. Two families claim the same strip by the river.", "田地如今值得争夺了。两户人家都说河边那块地是自己的。"),
    opts: [
      { t: L("The whole village", "全村共有"), fx: { stab: 10, prospT: -0.003, tag: "commons" } },
      { t: L("Each clan", "各氏族所有"), fx: { tag: "clan_lands" } },
      { t: L("The chief allots it", "由酋长分配"), fx: { inst: "chieftaincy", tag: "chiefly_power", flag: "inequality" } }
    ] });

  add({ id: "N4", era: [1, 1], p: 45, c: s => s.flags.fields && has(s, "agriculture"), t: L("Taming the water", "驯服水流"),
    q: L("The river gives and the river takes. Could we make it give more reliably?", "河流既给予也夺走。能不能让它更稳定地给予？"),
    opts: [
      { t: L("Dig irrigation ditches", "挖掘灌溉沟渠"), fx: s => Object.assign({ food: 0.3, tech: "irrigation", focus: { Con: 1.15 }, flag: "irrigated" },
        arid(s) ? { queue: [{ ev: "salinization", d: [3, 6], p: 0.6, hint: L("A white crust may one day form on the fields.", "田里有一天可能会结出一层白霜。") }] } : {}) },
      { t: L("Rely on natural floods", "依靠自然洪水"), fx: { disaster: 0.1 } },
      { t: L("Build terraces and cisterns", "修建梯田与蓄水池"), fx: { food: 0.15, eco: 3, landslide: -0.5, tech: "terraces" } }
    ] });

  add({ id: "N5", era: [1, 2], p: 40, t: L("Makers and specialists", "工匠与专业分工"),
    q: L("Some people make far better pots, cloth and tools than others. Should they stop farming and only make things?", "有些人做的陶器、布匹和工具比别人好得多。应该让他们不再种地、专门做这些吗？"),
    opts: [
      { t: L("Let skilled people work full-time", "让能工巧匠全职做工"), fx: { focus: { Tool: 1.3 }, econ: "workshops", tag: "artisans", flag: "inequality" } },
      { t: L("Everyone farms", "人人都种地"), fx: { famine: -0.15 } }
    ] });

  add({ id: "N6", era: [1, 1], p: 38, c: s => s.flags.fields, t: L("The surplus problem", "余粮的难题"),
    q: L("The granaries are full. Who keeps the surplus, and what is it for?", "粮仓满了。余粮由谁保管，又该派什么用场？"),
    opts: [
      { t: L("A central granary under the chief", "由酋长掌管中央粮仓"), fx: { famine: -0.3, inst: "chieftaincy", tag: "redistributive", econ: "surplus" } },
      { t: L("Each family keeps its own", "各家各户自行保存"), fx: { stab: 5, econ: "surplus" } },
      { t: L("Trade it to other villages", "拿去和其他村落交换"), fx: { econ: ["barter", "surplus"], tag: "traders", rel: 1, flag: "strangersArrived" } }
    ] });

  add({ id: "N7", era: [1, 1], p: 36, t: L("Sacred places", "神圣之地"),
    q: L("The people want a place where the gods, the ancestors or the sky can be honoured together.", "人们想要一个地方，可以一起敬奉神灵、祖先或天空。"),
    opts: [
      { t: L("Raise great stones and a temple mound", "竖起巨石、堆起神庙土台"), fx: { stab: 10, focus: { Con: 1.2, Know: 1.1 }, tag: "monument_builders", inst: "priesthood" } },
      { t: L("Household spirits and shrines", "家宅神灵与小神龛"), fx: { stab: 5 } },
      { t: L("A priesthood that reads the sky", "一个观测天象的祭司阶层"), fx: { inst: "priesthood", tag: "priest_class", focus: { Know: 1.15 }, religion: "found" } }
    ] });

  add({ id: "N8", era: [1, 2], p: 34, c: s => s.flags.raided || s.turn > 10, t: L("Defence of the village", "保卫村落"),
    q: L("Raiders have been seen in the hills. The granaries are a tempting prize.", "有人在山里看见了劫掠者。粮仓是诱人的战利品。"),
    opts: [
      { t: L("Palisades and ditches", "木栅与壕沟"), fx: { def: 0.5, tag: "walled" } },
      { t: L("A band of full-time warriors", "一队专职武士"), fx: { mil: 0.15, stab: -5, tag: "warrior_elite" } },
      { t: L("Alliance with nearby villages", "与附近村落结盟"), fx: { stab: 5, rel: 1, tag: "confederated" } }
    ] });

  // ============================================================ Bronze Age
  add({ id: "B1", era: [1, 3], p: 75, c: s => (s.era >= 2 || has(s, "copper_working") || s.turnsInEra > 4) && (!s.res.tin || !s.res.copper) && !s.flags.metalTrade,
    t: L("Copper and tin are rarely found together", "铜与锡很少出现在同一个地方"),
    q: L("Bronze needs both copper and tin, and our hills do not hold both.", "青铜需要铜和锡，而我们的山里没有同时出产这两样。"),
    opts: [
      { t: L("Send trading expeditions", "派出贸易远征队"), fx: { prosp: 0.05, focus: { Nav: 1.2 }, res: ["tin", "copper"], econ: "trade_routes", flag: ["metalTrade", "tradeDependence"], rel: 1 } },
      { t: L("Conquer the mines", "征服矿山"), fx: { flag: "metalTrade", battle: { foe: "mines", str: 0.8, win: { res: ["tin", "copper"], tag: "conquerors" }, lose: { stab: -10 } } } },
      { t: L("Use arsenical copper instead", "改用砷铜"), fx: { res: "tin", health: -0.03, focus: { Tool: 0.85 }, flag: "metalTrade" } }
    ] });

  add({ id: "B2", era: [2, 2], p: 60, c: s => has(s, "writing"), t: L("What is writing for?", "文字是用来做什么的？"),
    q: L("Marks pressed into clay can now hold words. Who will use them, and for what?", "压在泥板上的符号如今可以记录语言。谁来使用它们，又用来做什么？"),
    opts: [
      { t: L("Counting grain and taxes", "记录粮食与赋税"), fx: { inst: "bureaucracy", prosp: 0.05, tag: "scribes" } },
      { t: L("Recording prayers and omens", "记录祷词与征兆"), fx: { stab: 5, zeal: 5, tag: "sacred_texts" } },
      { t: L("Recording laws", "记录法律"), fx: { inst: "written_law", tag: "rule_of_law" } },
      { t: L("Keep writing secret to an elite", "让文字只为少数精英所知"), fx: { focus: { Know: 0.8 }, stab: 5, flag: "lowLiteracy" } }
    ] });

  add({ id: "B3", era: [2, 2], p: 58, t: L("Who rules the cities?", "谁来统治城市？"),
    q: L("The villages have become cities with walls and temples. They need a new kind of ruler.", "村落变成了有城墙和神庙的城市。它们需要一种新的统治者。"),
    opts: [
      { t: L("A king", "一位国王"), fx: { system: "early_monarchy", mil: 0.1 } },
      { t: L("Priest-kings", "祭司王"), fx: { system: "theocracy", stab: 5, focus: { Know: 1.1 }, inst: "priesthood" } },
      { t: L("A council of city elders", "城市长老议会"), fx: { system: "city_state", stab: 5 } },
      { t: L("A league of cities", "城市联盟"), fx: { system: "confederation", prosp: 0.05, def: -0.1 } },
      { t: L("A khan of the horse clans", "马背氏族的可汗"), c: s => tag(s, "herders") || tag(s, "wanderers"), lock: L("Needs a herding people", "需要游牧传统"), fx: { system: "khanate", mil: 0.15 } }
    ] });

  add({ id: "B4", era: [2, 3], p: 50, t: L("Who does the heavy work?", "谁来干重活？"),
    q: L("Canals must be dug and walls raised. The work is endless and someone must do it.", "运河要挖，城墙要筑。活儿干不完，总得有人来干。"),
    opts: [
      { t: L("Seasonal labour duty for all", "全民季节性劳役"), fx: { focus: { Con: 1.2 }, stab: -5 } },
      { t: L("Captives and slaves", "俘虏与奴隶"), fx: { prosp: 0.1, focus: { Con: 1.2 }, stab: -5, tag: "slave_economy", queue: [{ ev: "slave_revolt", d: [2, 8], p: 0.35, hint: L("Those in chains will not stay silent forever.", "戴着锁链的人不会永远沉默。") }] } },
      { t: L("Paid labour", "雇佣劳动"), c: s => s.econ.includes("currency"), lock: L("Needs Currency", "需要货币"), fx: { prosp: 0.05, stab: 5, flag: "wageLabour" } }
    ] });

  add({ id: "B5", era: [2, 3], p: 48, c: s => s.rivals.some(r => r.met), t: L("Expansion", "扩张"),
    q: L("Our neighbours are weaker, richer or both. The generals and the merchants offer different futures.", "邻邦要么比我们弱，要么比我们富，或者两者皆是。将军与商人描绘了不同的未来。"),
    opts: [
      { t: L("Conquer neighbours, build an empire", "征服邻邦，建立帝国"), fx: { battle: { foe: "neighbors", str: 0.9, win: { pop: 0.2, prosp: 0.1, realm: 2, system: "early_empire", tag: "conquerors", queue: [{ ev: "rebellion", d: [1, 4], p: 0.5 }] }, lose: { stab: -10, pop: -0.05 } }, rel: -1 } },
      { t: L("Trade league and marriage alliances", "贸易联盟与联姻"), fx: { prosp: 0.08, stab: 5, rel: 1 } },
      { t: L("Fortify and defend", "加固防守"), fx: { def: 0.3, growth: -0.05, tag: "fortress" } }
    ] });

  add({ id: "B6", era: [2, 3], p: 46, c: s => !s.econ.includes("currency"), t: L("Measuring value", "衡量价值"),
    q: L("A cow for twelve jars of oil, or eleven? Every trade ends in an argument.", "一头牛换十二罐油，还是十一罐？每笔交易都以争吵收场。"),
    opts: [
      { t: L("Standard weights of silver", "标准重量的银块"), fx: { econ: "currency", tech: "weights" } },
      { t: L("Keep barter and gifts", "保持以物易物与礼物交换"), fx: { stab: 5 } },
      { t: L("Temple-run storage and credit", "由神庙经营储藏与借贷"), fx: { prosp: 0.05, inst: "priesthood", flag: "templeCredit" } }
    ] });

  add({ id: "B7", era: [2, 3], p: 44, c: s => has(s, "horse"), t: L("The horse", "马"),
    q: L("The horses are tamed. What shall they carry?", "马被驯服了。它们该驮什么？"),
    opts: [
      { t: L("Breed horses for chariots", "养马拉战车"), fx: { mil: 0.15, tag: "chariot_aristocracy", tech: "chariot" } },
      { t: L("Breed for riding and herding", "养马用于骑乘与放牧"), fx: { prosp: 0.05, tag: "riders" } },
      { t: L("Ignore them", "不予理会"), fx: { flag: "noHorses" } }
    ] });

  // ============================================================ Classical
  add({ id: "I1", era: [3, 3], p: 60, c: s => has(s, "iron"), t: L("Iron is cheap and everywhere. Who gets it?", "铁便宜又随处可得。给谁用？"),
    q: L("Every village smith can now make a blade. The question is whose hands will hold them.", "如今每个村里的铁匠都能打出刀刃。问题是，这些刀该握在谁手里。"),
    opts: [
      { t: L("Arm the common people", "武装平民（公民士兵）"), fx: { mil: 0.1, stab: 5, tag: "citizen_army", inst: "citizenship" } },
      { t: L("An elite professional army", "精锐职业军队"), fx: { mil: 0.25, stab: -5, prosp: -0.05, tag: "standing_army_t", inst: "standing_army" } },
      { t: L("Tools first: iron ploughs and axes", "工具优先：铁犁与铁斧"), fx: { food: 0.2, focus: { Agr: 1.2 }, eco: -3, tech: "iron_plough" } }
    ] });

  add({ id: "I2", era: [3, 3], p: 58, c: s => has(s, "writing"), t: L("The philosophers", "哲学家们"),
    q: L("In the squares, men and women argue about what the world is made of, and who should rule it.", "广场上，人们争论世界由什么构成、应当由谁来统治。"),
    opts: [
      { t: L("Patronize schools of thought", "资助各家学派"), fx: { focus: { Know: 1.5 }, tag: "academies", flag: "philosopher" } },
      { t: L("Tolerate them", "宽容以待"), fx: { focus: { Know: 1.2 }, flag: "philosopher" } },
      { t: L("Silence dangerous ideas", "压制危险思想"), fx: { stab: 10, focus: { Know: 0.7 }, tag: "orthodoxy", queue: [{ ev: "brain_drain", d: [1, 3], p: 0.4 }] } }
    ] });

  add({ id: "I3", era: [3, 3], p: 56, t: L("The shape of the state", "国家的形态"),
    q: L("The old order strains under the size of the state. Its people demand a new form.", "国家已经大到旧秩序难以承载。人民要求新的形态。"),
    opts: [
      { t: L("Republic", "共和国"), fx: { system: "republic", stab: 5, prosp: 0.05 } },
      { t: L("Direct democracy of citizens", "公民直接民主"), fx: { system: "direct_democracy", focus: { Know: 1.15 }, inst: "citizenship" } },
      { t: L("Bureaucratic empire", "官僚帝国"), fx: { system: "bureau_empire", inst: "bureaucracy", mil: 0.1 } },
      { t: L("Confederation of peoples", "民族邦联"), fx: { system: "confederation", stab: 5, mil: -0.05 } },
      { t: L("Rule of a strong man", "强人统治（僭主）"), fx: { system: "tyranny", timed: [{ k: "stabT", v: -2, n: 5 }] } }
    ] });

  add({ id: "I4", era: [3, 3], p: 50, t: L("Law", "法律"),
    q: L("Judges disagree, and the powerful always seem to win. What should the law be?", "法官们意见不一，有权势的人似乎总是赢。法律应当是什么样？"),
    opts: [
      { t: L("A public written code for all", "人人适用的公开成文法典"), fx: { inst: "written_law", stab: 5, tag: "rule_of_law" } },
      { t: L("Customary law held by nobles", "由贵族掌握的习惯法"), fx: { stab: 3, flag: "inequality" } },
      { t: L("Law as divine command", "法律即神的命令"), fx: { stab: 5, zeal: 5, flag: "sacredLaw" } },
      { t: L("Strict legalism", "严刑峻法"), fx: { inst: ["written_law", "census"], stab: -5, flag: "legalism" } }
    ] });

  add({ id: "I5", era: [3, 4], p: 48, t: L("Great works", "宏伟工程"),
    q: L("The treasury can pay for one great project in this generation.", "国库这一代人只够支付一项宏大工程。"),
    opts: [
      { t: L("A road network", "道路网"), fx: { prosp: 0.08, mil: 0.05, tag: "builders", tech: "roads", flag: "roads" } },
      { t: L("Aqueducts and baths", "引水渠与浴场"), fx: { pop: 0.05, health: 0.05, tag: "sanitation" } },
      { t: L("A great wall and frontier forts", "长城与边境要塞"), fx: { def: 0.6, prosp: -0.05, flag: "greatWall" } },
      { t: L("A war and merchant fleet", "战舰与商船队"), c: s => H.ENVS[s.env].coast || tag(s, "water_people"), lock: L("Needs a coast or seafaring tradition", "需要海岸或航海传统"), fx: { focus: { Nav: 1.3 }, prosp: 0.05, tag: "seafarers" } }
    ] });

  add({ id: "I6", era: [3, 3], p: 40, c: s => tag(s, "conquerors") || s.system === "early_empire" || s.system === "bureau_empire", t: L("Citizenship", "公民身份"),
    q: L("Conquered peoples now outnumber the founders. Are they subjects, or citizens?", "被征服的民族人数已超过了建国者。他们是臣民，还是公民？"),
    opts: [
      { t: L("Extend it to conquered peoples", "把公民身份扩展给被征服者"), fx: { stabT: 0.5, pop: 0.05, tag: "integration", inst: "citizenship" } },
      { t: L("Keep it for the founders", "只留给建国者"), fx: { stab: -5, queue: [{ ev: "rebellion", d: [2, 5], p: 0.4 }] } }
    ] });

  add({ id: "I7", era: [3, 4], p: 45, c: s => s.rivals.filter(r => r.met).length >= 2, t: L("A road across the world", "横贯世界的道路"),
    q: L("Caravans arrive from lands so far away that no one here has seen them. They bring silk, spices, and stories.", "商队从远得无人见过的地方到来，带来了丝绸、香料与故事。"),
    opts: [
      { t: L("Join the long-distance trade", "加入长途贸易"), fx: { prosp: 0.2, econ: "trade_routes", rel: 1, techChance: 0.6, queue: [{ ev: "imported_epidemic", d: [1, 4], p: 0.5, hint: L("Strangers bring more than goods.", "陌生人带来的不只是货物。") }] } },
      { t: L("Control and tax it", "控制并征税"), fx: { prosp: 0.1, mil: -0.05, econ: "trade_routes", rel: -1 } },
      { t: L("Stay apart", "保持隔绝"), fx: { flag: "isolated", research: -0.05 } }
    ] });

  // Expansion beyond the homeland: repeatable while there is room to grow (realm size)
  add({ id: "GROW", era: [1, 6], p: 65, repeat: 10, c: s => s.turn >= 6 && s.pop > H.calc(s).K * 0.5, t: L("Room to grow", "向外发展"),
    q: L("Every valley you hold is full. Beyond the border lie empty uplands and the fields of weaker neighbours.", "你们拥有的每一片河谷都住满了人。边境之外，是空旷的高地，还有较弱邻邦的田地。"),
    opts: [
      { t: L("Send settlers to new land", "派人去开拓新土地"), fx: { realm: 1, prosp: -0.03, eco: -3, stab: -2 } },
      { t: L("Take the neighbours' fields", "夺取邻邦的田地"), c: s => s.rivals.some(r => r.met) && s.era >= 2, lock: L("Needs known neighbours and the Bronze Age", "需要已接触的邻邦和青铜时代"),
        fx: { rel: -1, battle: { foe: "neighbors", str: 0.9, win: { realm: 1, pop: 0.08, tag: "conquerors" }, lose: { stab: -8, pop: -0.04 } } } },
      { t: L("Farm what we have more intensively", "精耕现有的土地"), fx: { focus: { Agr: 1.1 }, stab: 3 } }
    ] });

  // A closed country? (sets up the forced opening in the Enlightenment and Industrial ages; see black_ships)
  add({ id: "CLOSE", era: [4, 5], p: 44, c: s => s.rivals.some(r => r.met) && !s.flags.isolated, t: L("Foreign ships and foreign gods", "外国的船，外国的神"),
    q: L("Foreign traders and missionaries arrive in growing numbers. Some lords grow rich from them. Others call them a threat to the realm.", "外国商人和传教士越来越多。一些领主借此发了财，另一些人则说他们威胁国家。"),
    opts: [
      { t: L("Close the country", "闭关锁国"), fx: { flag: "closed", stab: 8, identity: 10, research: -0.05 } },
      { t: L("Trade through one licensed port only", "只开放一个特许港口"), fx: { flag: "oneport", prosp: 0.03 } },
      { t: L("Open the ports to all", "向所有人开放港口"), fx: { prosp: 0.08, rel: 1, techChance: 0.3, queue: [{ ev: "imported_epidemic", d: [1, 4], p: 0.3 }] } }
    ] });

  // Medieval trigger (offered in the Classical Age)
  add({ id: "M1", era: [3, 4], p: 95, c: s => (s.era === 4 && !s.flags.m1) || (s.era === 3 && s.religion && s.turnsInEra >= 4), t: L("Crown and altar", "王冠与祭坛"),
    q: L("The priests say the gods speak through them; the rulers say the gods chose them. One of them must stand above the other.", "祭司说神通过他们说话，统治者说神拣选了他们。二者之中，必有一方在上。"),
    opts: [
      { t: L("Religious authority stands above the crown", "神权高于王权"), fx: { stab: 10, system: "ecclesiastical", tag: "theocratic_order", zeal: 10, era: 4, flag: "m1" } },
      { t: L("The ruler reigns by divine right", "君权神授"), fx: { stab: 5, system: "divine_right", idea: "divine_right", tag: "divine_right_t", zeal: 10, era: 4, flag: "m1" } },
      { t: L("A balance of the two", "二者平衡"), c: s => s.era === 4, lock: L("Only after the Medieval Age begins", "中世纪开始后才可选"), fx: { stab: 5, flag: ["m1", "balance"] } }
    ] });

  // ============================================================ Medieval
  add({ id: "M2", era: [4, 4], p: 60, t: L("Land and loyalty", "土地与忠诚"),
    q: L("The realm is too large to rule from one hall. Someone must hold the land in the ruler's name.", "疆域太大，无法在一座大厅里统治。总得有人以统治者的名义掌管土地。"),
    opts: [
      { t: L("Feudal vassals hold the land", "由封臣领有土地"), fx: { mil: 0.15, system: "feudal", tag: "feudal_t" } },
      { t: L("Central bureaucracy and exams", "中央官僚与考试选才"), fx: { inst: ["bureaucracy", "exams"], focus: { Know: 1.15 }, tag: "scholar_officials" } },
      { t: L("Free cities with charters", "持有特许状的自由城市"), fx: { prosp: 0.08, inst: "charters", econ: "guilds", tag: "burghers" } }
    ] });

  add({ id: "M3", era: [4, 4], p: 55, t: L("Keepers of knowledge", "知识的守护者"),
    q: L("Old books are crumbling. Who will keep, copy and teach what they hold?", "旧书正在朽坏。谁来保存、抄写并传授其中的知识？"),
    opts: [
      { t: L("Monasteries and scriptoria", "修院与抄经房"), fx: { flag: "monasteries", stab: 3 } },
      { t: L("Found universities", "建立大学"), fx: { focus: { Know: 1.3 }, tag: "scholastics" } },
      { t: L("Knowledge only for the clergy", "知识只属于神职人员"), fx: { stab: 5, focus: { Know: 0.85 }, flag: "clergyOnly" } }
    ] });

  add({ id: "M4", era: [4, 4], p: 52, c: s => !!s.religion, t: L("Heresy", "异端"),
    q: L("A preacher teaches that the priests have misread the holy words, and crowds gather to listen.", "一位传道者宣称祭司们读错了圣言，人群纷纷聚来聆听。"),
    opts: [
      { t: L("Tolerate and debate", "宽容并辩论"), fx: { focus: { Know: 1.1 }, stab: -5, tag: "tolerant" } },
      { t: L("An inquisition", "设立宗教裁判"), fx: { stab: 5, zeal: 10, focus: { Know: 0.85 }, tag: "persecutor", queue: [{ ev: "brain_drain", d: [1, 3], p: 0.5 }] } },
      { t: L("Exile the dissenters", "流放异见者"), fx: { stab: 5, pop: -0.03, flag: "exiles" } }
    ] });

  add({ id: "M5", era: [4, 4], p: 50, t: L("Merchants", "商人"),
    q: L("Merchants grow rich and want rules that suit them. The craftsmen want rules that protect them.", "商人发了财，想要合他们心意的规矩；工匠则想要保护自己的规矩。"),
    opts: [
      { t: L("Guilds control the crafts", "行会掌控手工业"), fx: { econ: "guilds", stab: 3, focus: { Tool: 0.9 } } },
      { t: L("Merchant banks and bills of exchange", "商业银行与汇票"), fx: { econ: "banking", tag: "financiers" } },
      { t: L("Seasonal trade fairs", "季节性集市"), fx: { prosp: 0.1, rel: 1, flag: "fairs" } }
    ] });

  add({ id: "M6", era: [4, 5], p: 54, c: s => has(s, "gunpowder"), t: L("The new weapon", "新式武器"),
    q: L("The black powder that made festival fireworks can also throw an iron ball through a castle wall.", "曾用来做节日烟花的黑色火药，也能把铁弹射穿城堡的墙。"),
    opts: [
      { t: L("Adopt cannons and firearms", "采用火炮与火器"), fx: { mil: 0.25, tech: "cannon", flag: "firearms" } },
      { t: L("Keep knights and castles", "保留骑士与城堡"), fx: { stab: 5 } },
      { t: L("Use it for fireworks and mining", "用于烟花和采矿"), fx: { prosp: 0.05, focus: { Con: 1.15 } } }
    ] });

  add({ id: "M7", era: [4, 6], p: 90, c: s => s.flags.plagueHit && !s.flags.m7done, t: L("The Great Death", "大死亡"),
    q: L("The plague moves from port to port. In some towns, half the houses stand empty.", "瘟疫从一个港口蔓延到另一个港口。有些镇子里，一半的房子空无一人。"),
    opts: [
      { t: L("Quarantine ports and cities", "封锁港口与城市"), fx: { pop: 0.05, prosp: -0.1, tag: "public_health", focus: { Med: 1.2 }, flag: "m7done" } },
      { t: L("Pray and hold processions", "祈祷并举行游行"), fx: { stab: 5, pop: -0.05, zeal: 10, flag: "m7done" } },
      { t: L("Blame outsiders", "归咎于外人"), fx: { stab: 5, pop: -0.03, tag: "scapegoating", focus: { Know: 0.9 }, flag: "m7done" } }
    ] });

  // Enlightenment trigger (offered in the Medieval Age)
  add({ id: "REF", era: [4, 4], p: 95, repeat: 2, c: s => has(s, "printing") && s.turnsInEra >= 3 && (s.flags.refDelay || 0) <= s.turn, t: L("The printed word shakes the faith", "印刷的文字动摇了信仰"),
    q: L("Cheap printed books let anyone read the holy words for themselves, and many no longer agree with what the priests say they mean.", "廉价的印刷书让任何人都能亲自阅读圣言，许多人不再认同祭司对它的解释。"),
    opts: [
      { t: L("Let the Reformation come", "让宗教改革到来"), fx: { zeal: 20, timed: [{ k: "zealT", v: -3, n: 8 }], flag: "reformation", stab: -10, era: 5 } },
      { t: L("Separate church and state", "政教分离"), fx: { idea: "secularism", flag: "reformation", era: 5 } },
      { t: L("Suppress the reformers", "镇压改革者"), fx: s => ({ stab: 5, focus: { Know: 0.9 }, flag: { refDelay: s.turn + 2 }, counter: "suppressRef" }) }
    ] });

  // ============================================================ Enlightenment
  add({ id: "R1", era: [5, 5], p: 60, t: L("The printed word", "印刷的文字"),
    q: L("Pamphlets, newspapers and books pour from the presses. Should anyone control what they say?", "小册子、报纸和书籍从印刷机里源源不断地涌出。是否应该有人控制它们说什么？"),
    opts: [
      { t: L("Free press", "新闻自由"), fx: { focus: { Know: 1.4 }, stab: -5, tag: "free_press" } },
      { t: L("Licensed printers", "特许印刷商"), fx: { stab: 2 } },
      { t: L("Censorship", "审查制度"), fx: { stab: 5, focus: { Know: 0.85 }, queue: [{ ev: "revolution_ev", d: [3, 8], p: 0.3 }] } }
    ] });

  add({ id: "R2", era: [5, 5], p: 58, t: L("Science", "科学"),
    q: L("Experimenters fill rooms with glass, brass and strange machines. Who should pay for this new philosophy?", "实验者们让房间里堆满了玻璃、黄铜和奇怪的机器。谁来为这种新哲学买单？"),
    opts: [
      { t: L("A royal academy of sciences", "皇家科学院"), fx: { focus: { Know: 1.2, Enr: 1.2 }, inst: "bureaucracy" } },
      { t: L("Private patrons and societies", "私人赞助者与学会"), fx: { focus: { Know: 1.15 }, prosp: 0.05, flag: "inventors" } },
      { t: L("Church oversight of natural philosophy", "教会监督自然哲学"), fx: { stab: 5, focus: { Know: 0.85 } } }
    ] });

  add({ id: "R3", era: [5, 6], p: 56, c: s => has(s, "caravel"), t: L("Beyond the sea", "大海的彼岸"),
    q: L("Our ships can now cross the open ocean. On the other side lie new lands and new peoples.", "我们的船如今能横渡大洋。彼岸有新的土地，也有新的民族。"),
    opts: [
      { t: L("Overseas colonies", "海外殖民"), fx: { econ: "colonization", pop: 0.1, eco: -5, tag: "colonial", realm: 2, colonies: 2, queue: [{ ev: "independence_war", d: [6, 12], p: 0.7, hint: L("The colonies will not always obey.", "殖民地不会永远顺从。") }] } },
      { t: L("An overseas trade network, no conquest", "海外贸易网络，不征服"), fx: { econ: "trade_network", stab: 10, inst: "consulates", tag: "trusted_partner", rel: 1 } },
      { t: L("Stay home", "留在本土"), fx: { stab: 5, focus: { Nav: 0.85 } } }
    ] });

  add({ id: "R4", era: [5, 5], p: 54, t: L("Sovereignty", "主权"),
    q: L("Educated townspeople ask by what right anyone rules them.", "受过教育的市民开始质问：凭什么有人统治他们？"),
    opts: [
      { t: L("Absolute monarchy", "绝对君主制"), fx: { system: "absolute", stab: 5 } },
      { t: L("Constitutional monarchy", "君主立宪制"), fx: { system: "constitutional", inst: ["constitution", "parliament"], stab: 5 } },
      { t: L("Revolution and republic", "革命与共和"), fx: { system: "parliamentary", inst: "parliament", timed: [{ k: "stabT", v: -15, n: 2 }, { k: "stabT", v: 5, n: 4 }], tag: "revolutionary", counter: "revolutions" } },
      { t: L("A federal republic", "联邦共和国"), c: s => s.pop > 2e7, lock: L("Needs a large population", "需要庞大的人口"), fx: { system: "federal", inst: ["constitution", "parliament"] } }
    ] });

  add({ id: "R5", era: [5, 5], p: 52, t: L("Wealth of nations", "国富之道"),
    q: L("Economists argue about where wealth really comes from: gold, trade, or work.", "经济学家们争论财富究竟来自何处：黄金、贸易还是劳动。"),
    opts: [
      { t: L("Mercantilism: protect and hoard gold", "重商主义：保护本国，囤积黄金"), fx: { prosp: 0.08, idea: "mercantilism", rel: -1 } },
      { t: L("Free trade", "自由贸易"), fx: { prospT: 0.01, flag: "inequality", rel: 1 } },
      { t: L("Joint-stock companies and a stock exchange", "股份公司与证券交易所"), fx: { econ: "exchange", queue: [{ ev: "bubble", d: [2, 6], p: 0.5 }] } }
    ] });

  add({ id: "R6", era: [5, 5], p: 50, c: s => !!s.religion, t: L("Faith and the state", "信仰与国家"),
    q: L("The religious quarrels of the Reformation still divide families and towns.", "宗教改革带来的宗教纷争仍在撕裂家庭与城镇。"),
    opts: [
      { t: L("Religious tolerance", "宗教宽容"), fx: { stabT: 0.5, focus: { Know: 1.1 }, zealT: -2, tag: "tolerant" } },
      { t: L("One state church", "确立国教"), fx: { stab: 5, pop: -0.02 } },
      { t: L("Wars of religion", "宗教战争"), fx: { stab: -20, pop: -0.05, zeal: -25, flag: "religiousWars" } }
    ] });

  // ============================================================ Industrial
  add({ id: "X1", era: [6, 6], p: 60, t: L("Energy", "能源"),
    q: L("The engines are hungry. What shall feed them?", "机器如饥似渴。用什么来喂饱它们？"),
    opts: [
      { t: L("Coal everywhere", "到处用煤"), c: s => s.res.coal, lock: L("Needs coal", "需要煤"), fx: { prosp: 0.15, focus: { Enr: 1.3 }, ecoT: -3, tag: "coal_t", queue: [{ ev: "smog", d: [3, 8], p: 0.8, hint: L("The sky over the cities is turning grey.", "城市上空正变得灰暗。") }] } },
      { t: L("Water and wind power", "水力与风力"), fx: { prosp: 0.05, flag: "cleanPower" } },
      { t: L("Wood, while the forests last", "木材，趁森林还在"), fx: { prosp: 0.08, eco: -8, queue: [{ ev: "timber_crisis", d: [2, 4], p: 0.7 }] } }
    ] });

  add({ id: "X2", era: [6, 6], p: 58, t: L("The factory floor", "工厂车间"),
    q: L("Children work fourteen hours a day at the looms. Owners say it is the price of progress.", "孩子们每天在织机前工作十四个小时。厂主说这是进步的代价。"),
    opts: [
      { t: L("Laissez-faire", "自由放任"), fx: { prosp: 0.15, stab: -8, tag: "laissez" } },
      { t: L("Factory acts and inspections", "工厂法与检查"), fx: { prosp: 0.05, stab: 5, tag: "reformist" } },
      { t: L("Recognize unions", "承认工会"), fx: { stab: 8, prospT: -0.003, tag: "unions" } }
    ] });

  add({ id: "X3", era: [6, 6], p: 56, t: L("The city problem", "城市问题"),
    q: L("The cities double in size every generation. Their water stinks and their slums breed fever.", "城市每一代人就扩大一倍。水源发臭，贫民窟里热病滋生。"),
    opts: [
      { t: L("Sewers and clean water", "下水道与清洁水源"), fx: { pop: 0.05, health: 0.08, ecoT: 1, tag: "public_health" } },
      { t: L("Let cities grow on their own", "任由城市自行发展"), fx: { prosp: 0.08, queue: [{ ev: "cholera", d: [1, 4], p: 0.6 }] } },
      { t: L("Garden cities and planning", "田园城市与规划"), fx: { stab: 5, prosp: -0.05, health: 0.03 } }
    ] });

  add({ id: "X4", era: [6, 6], p: 54, t: L("Education", "教育"),
    q: L("Machines need people who can read their instructions. Who should go to school?", "机器需要能读懂说明书的人。谁应该去上学？"),
    opts: [
      { t: L("Free schooling for all", "全民免费教育"), fx: { tag: "mass_school", queue: [{ ev: "fertility_fall", d: [3, 6], p: 0.9 }] } },
      { t: L("Elite universities only", "只办精英大学"), fx: { focus: { Know: 1.15 }, flag: "inequality" } },
      { t: L("Church schools", "教会学校"), fx: { stab: 5, focus: { Know: 1.1 } } }
    ] });

  add({ id: "X5", era: [6, 6], p: 50, c: s => tag(s, "colonial") || has(s, "steamship"), t: L("Empire", "帝国"),
    q: L("Steamships and rifles have made it easy to rule distant lands. The great powers race for what is left.", "蒸汽船与步枪让统治遥远的土地变得轻而易举。列强争相瓜分剩下的地方。"),
    opts: [
      { t: L("Expand the colonial empire", "扩张殖民帝国"), fx: { prosp: 0.1, mil: 0.1, tag: "colonial", realm: 3, colonies: 3, system: "colonial_empire", rel: -1, queue: [{ ev: "great_war", d: [2, 6], p: 0.5 }] } },
      { t: L("A free-trade empire of influence", "以影响力维持的自由贸易帝国"), fx: { prosp: 0.08, rel: -1 } },
      { t: L("Give up colonies early", "及早放弃殖民地"), fx: { stab: -5, flag: "decolonized", untag: "colonial", loseColonies: true } }
    ] });

  add({ id: "X6", era: [6, 7], p: 70, c: s => s.ideas.includes("utopian_socialism") || s.ideas.includes("marxism"), t: L("The red flag", "红旗"),
    q: L("Workers march under red banners, demanding bread, votes and an end to the rule of owners.", "工人们打着红旗游行，要求面包、选票，以及终结资本家的统治。"),
    opts: [
      { t: L("Reform: pensions, insurance and votes", "改革：养老金、保险与选举权"), fx: { stab: 8, prosp: -0.03, inst: ["welfare", "suffrage"], tag: "reformist", system: "social_democracy" } },
      { t: L("Suppress the movement", "镇压运动"), fx: { stab: 5, queue: [{ ev: "revolution_ev", d: [2, 6], p: 0.5 }] } },
      { t: L("Revolution", "革命"), fx: { system: "socialist", stab: -15, idea: "marxism", counter: "revolutions" } },
      { t: L("A nationalist answer", "民族主义的回应"), fx: { stab: 5, mil: 0.15, idea: "nationalism", system: "ultranationalist", queue: [{ ev: "great_war", d: [1, 4], p: 0.6 }] } }
    ] });

  add({ id: "X7", era: [6, 6], p: 52, c: s => has(s, "interchangeable") && has(s, "generator"), t: L("Mass production", "大规模生产"),
    q: L("Electric motors and identical parts could let one factory build a thousand machines a day.", "电动机与标准零件可以让一座工厂一天造出一千台机器。"),
    opts: [
      { t: L("Assembly lines", "流水线"), fx: { econ: "mass_prod", tag: "consumer" } },
      { t: L("Craft-quality production", "手工品质生产"), fx: { prosp: 0.05 } }
    ] });

  // ============================================================ Atomic
  add({ id: "A1", era: [7, 7], p: 99, c: s => !s.flags.a1, t: L("The bomb", "原子弹"),
    q: L("Your scientists have built a weapon that can erase a city. What will you do with it?", "你的科学家造出了一种能抹去一座城市的武器。你打算怎么用它？"),
    opts: [
      { t: L("Build a deterrent arsenal", "建立威慑核武库"), fx: { mil: 0.3, prosp: -0.05, tag: "arms_race", flag: ["a1", "arsenal"] } },
      { t: L("No first use and a small deterrent", "不首先使用，保持小规模威慑"), fx: { mil: 0.15, flag: "a1" } },
      { t: L("Disarm and lead treaties", "裁军并主导条约"), fx: { stab: 5, inst: "intl_treaties", mil: -0.1, rel: 1, flag: ["a1", "disarmed"] } },
      { t: L("Share it with allies", "与盟友共享"), fx: { rel: 1, mil: 0.1, flag: ["a1", "proliferation"] } }
    ] });

  add({ id: "A2", era: [7, 7], p: 58, t: L("A peaceful atom?", "和平的原子？"),
    q: L("The same physics that made the bomb could light every city.", "制造原子弹的物理学，同样可以点亮每一座城市。"),
    opts: [
      { t: L("A nuclear power programme", "核电计划"), fx: { prosp: 0.08, focus: { Enr: 1.2 }, ecoT: 1, tech: "nuclear_power", flag: "nuclearPower" } },
      { t: L("Stay with fossil fuels", "继续使用化石燃料"), fx: { prosp: 0.08, ecoT: -2, flag: "fossil" } },
      { t: L("A mixed portfolio", "多元能源组合"), fx: { prosp: 0.05 } }
    ] });

  add({ id: "A3", era: [7, 7], p: 56, t: L("The social contract", "社会契约"),
    q: L("After the wars, people expect more from the state: health, housing, pensions, or simply freedom.", "战后，人们对国家有了更多期待：医疗、住房、养老金，或者仅仅是自由。"),
    opts: [
      { t: L("A welfare state", "福利国家"), fx: { stab: 8, health: 0.05, prospT: -0.005, econ: "welfare_econ", inst: "welfare", tag: "welfare_t" } },
      { t: L("Free market with a minimal state", "自由市场与最小政府"), fx: { prosp: 0.15, flag: "inequality", stab: -3 } },
      { t: L("A centrally planned economy", "中央计划经济"), fx: { inst: "bureaucracy", focus: { Know: 1.1 }, system: "developmental", queue: [{ ev: "stagnation", d: [3, 6], p: 0.5 }] } }
    ] });

  add({ id: "A4", era: [7, 7], p: 54, t: L("The world divides into blocs", "世界分裂成阵营"),
    q: L("Two great alliances face each other across the world. Each wants you on its side.", "两大联盟在世界各地针锋相对，都想把你拉到自己这边。"),
    opts: [
      { t: L("Join a bloc", "加入一个阵营"), fx: { def: 0.3, prosp: 0.05, flag: "bloc" } },
      { t: L("Stay non-aligned", "保持不结盟"), fx: { stab: 3, prosp: 0.03 } },
      { t: L("Build a supranational union with neighbours", "与邻国建立超国家联盟"), fx: { inst: "intl_treaties", prosp: 0.08, rel: 1, system: "supranational" } }
    ] });

  add({ id: "A5", era: [7, 7], p: 80, c: s => tag(s, "colonial"), t: L("Colonies demand freedom", "殖民地要求独立"),
    q: L("Across the empire, colonized peoples demand their independence.", "整个帝国各地，被殖民的民族纷纷要求独立。"),
    opts: [
      { t: L("Grant independence peacefully", "和平给予独立"), fx: { prosp: -0.1, stabT: 0.5, untag: "colonial", loseColonies: true, rel: 1 } },
      { t: L("Fight to keep them", "以武力保住它们"), fx: { mil: -0.1, prosp: -0.15, stab: -15, counter: "wars" } }
    ] });

  add({ id: "A6", era: [7, 7], p: 50, c: s => has(s, "rocketry"), t: L("The race to space", "太空竞赛"),
    q: L("Rockets built for war could carry instruments, and people, beyond the sky.", "为战争而造的火箭，也能把仪器乃至人类送上天外。"),
    opts: [
      { t: L("Invest heavily", "大力投入"), fx: { focus: { Know: 1.2, Info: 1.2 }, prosp: -0.05, tech: "satellite", tag: "space_age", flag: { spaceProg: 2 } } },
      { t: L("A modest programme", "适度投入"), fx: { focus: { Info: 1.1 }, flag: { spaceProg: 1 } } },
      { t: L("Skip it", "放弃"), fx: { prosp: 0.05, focus: { Info: 0.9 }, flag: { spaceProg: 0 } } }
    ] });

  add({ id: "A7", era: [7, 8], p: 70, c: s => (s.counters.pollution || 0) > 0 || s.eco < 45, t: L("Silent spring", "寂静的春天"),
    q: L("Birds have gone silent over the sprayed fields, and fish float belly-up below the factories.", "喷过农药的田野上鸟儿沉寂了，工厂下游的鱼翻着白肚皮。"),
    opts: [
      { t: L("Environmental regulation", "环境监管"), fx: { health: 0.03, prospT: -0.003, ecoT: 2, tag: "clean_industry", idea: "environmentalism" } },
      { t: L("Ignore it", "置之不理"), fx: { prosp: 0.05, disaster: 0.15, flag: "ignoredPollution" } }
    ] });

  // ============================================================ Information
  add({ id: "D1N", era: [8, 8], p: 60, t: L("Who governs the network?", "谁来治理网络？"),
    q: L("Millions are now online. Should the network be open, regulated, or walled?", "数以百万计的人已经上网。网络应当开放、受监管，还是筑起高墙？"),
    opts: [
      { t: L("An open internet", "开放的互联网"), fx: { focus: { Info: 1.3, Know: 1.2 }, prosp: 0.1, tag: "open_net", flag: "misinfo" } },
      { t: L("Regulated by law", "依法监管"), fx: { stab: 3, prosp: 0.05 } },
      { t: L("A national firewall", "国家防火墙"), fx: { stab: 5, focus: { Know: 0.85 }, tag: "surveillance_t" } }
    ] });

  add({ id: "D2N", era: [8, 8], p: 58, t: L("Data and privacy", "数据与隐私"),
    q: L("Every click is recorded somewhere. Who owns that record?", "每一次点击都被记录在某处。这些记录属于谁？"),
    opts: [
      { t: L("Strong privacy rights", "强有力的隐私权"), fx: { stab: 5, prosp: -0.03, flag: "dataChoice" } },
      { t: L("Data as an economic resource", "数据是经济资源"), fx: { prosp: 0.12, focus: { Info: 1.2 }, flag: "dataChoice", queue: [{ ev: "privacy_scandal", d: [2, 4], p: 0.5 }] } },
      { t: L("State data collection", "国家收集数据"), fx: { inst: "egov", stab: 5, system: "surveillance", tag: "surveillance_t" } }
    ] });

  add({ id: "D3N", era: [8, 8], p: 54, t: L("Globalization", "全球化"),
    q: L("Factories move to wherever labour is cheapest, and goods flow freely across every border.", "工厂迁往劳动力最便宜的地方，商品自由流过每一道国界。"),
    opts: [
      { t: L("Embrace it", "拥抱全球化"), fx: { prosp: 0.3, flag: "inequality", queue: [{ ev: "populist", d: [2, 5], p: 0.5 }] } },
      { t: L("Protect local industry", "保护本土产业"), fx: { stab: 5, prosp: -0.05, rel: -1 } }
    ] });

  add({ id: "D4N", era: [8, 9], p: 56, c: s => has(s, "robotics"), t: L("Machines that work alone", "独自工作的机器"),
    q: L("Robots can now run whole factories. Millions of jobs could vanish, or be freed.", "机器人如今能运转整座工厂。数以百万计的工作可能消失，也可能被解放。"),
    opts: [
      { t: L("Invest in automation", "投资自动化"), fx: { econ: "automation", stab: -8 } },
      { t: L("Protect jobs", "保护就业"), fx: { stab: 5, prosp: -0.05, focus: { Info: 0.9 } } },
      { t: L("Automation with retraining and income support", "自动化加再培训与收入保障"), c: s => s.prosp >= 1.0, lock: L("Needs Prosperity ≥ 1.0", "需要繁荣度 ≥ 1.0"), fx: { econ: "automation", stab: 5, prosp: -0.05 } }
    ] });

  add({ id: "D5N", era: [7, 9], p: 85, c: s => s.ageing > 0 && !s.flags.d5n, t: L("An ageing society", "老龄化社会"),
    q: L("There are more grandparents than children now. Who will work, and who will care for the old?", "如今祖父母比孩子还多。谁来工作，谁来照顾老人？"),
    opts: [
      { t: L("Open immigration", "开放移民"), fx: { pop: 0.05, prosp: 0.05, stab: -3, flag: "d5n" } },
      { t: L("Pro-family policies", "鼓励生育的政策"), fx: { fert: 0.4, prosp: -0.03, flag: "d5n" } },
      { t: L("Raise the retirement age", "提高退休年龄"), fx: { prosp: 0.05, stab: -5, flag: "d5n" } },
      { t: L("Robots and AI for care", "机器人与 AI 照护"), c: s => s.econ.includes("automation") || has(s, "robotics"), lock: L("Needs robotics", "需要机器人技术"), fx: { prosp: -0.05, flag: ["d5n", "robotCare"] } }
    ] });

  add({ id: "D6N", era: [7, 9], p: 75, c: s => s.flags.warming && !s.flags.d6n, t: L("The warming world", "变暖的世界"),
    q: L("Summers are hotter, storms are stronger and the sea is creeping into the low streets.", "夏天更热，风暴更猛，海水正漫进低洼的街道。"),
    opts: [
      { t: L("Rapid shift to renewables", "快速转向可再生能源"), fx: { prosp: -0.1, ecoT: 3, tag: "green_tech", flag: "d6n" } },
      { t: L("Carbon pricing", "碳定价"), fx: { prosp: -0.03, ecoT: 1, flag: "d6n" } },
      { t: L("Adapt: sea walls and new crops", "适应：海堤与新作物"), fx: { prospT: -0.003, disaster: -0.1, flag: "d6n" } }
    ] });

  add({ id: "D7N", era: [8, 8], p: 65, c: s => has(s, "ml"), t: L("The road to thinking machines", "通往思考机器之路"),
    q: L("Machines are learning to see, to translate and to write. The first true thinking machine may be near.", "机器正在学习看、翻译和写作。第一台真正会思考的机器也许近在眼前。"),
    opts: [
      { t: L("Open research", "开放研究"), fx: { focus: { Info: 1.4 }, flag: "misuse" } },
      { t: L("Corporate labs", "企业实验室"), fx: { focus: { Info: 1.3 }, prosp: 0.1, flag: "inequality" } },
      { t: L("A state programme", "国家计划"), fx: { focus: { Info: 1.15 }, inst: "egov" } },
      { t: L("Strict caution", "严格审慎"), fx: { stab: 5, focus: { Info: 0.9 }, idea: "ai_safety" } }
    ] });

  // ============================================================ Era-independent: focus (filler)
  // Endless mode: who governs worlds beyond the home world?
  add({ id: "SPACEGOV", era: [9, 9], p: 92, c: s => !!s.flags.spaceCol, t: L("Who governs the colonies?", "谁来治理殖民地？"),
    q: L("A message to the colonies takes many minutes to arrive. Every order from home is already out of date when it lands.", "发往殖民地的消息要好几分钟才能送达。每一道来自母星的命令，到达时都已经过时了。"),
    opts: [
      { t: L("An Interplanetary Federation of equal worlds", "由平等世界组成的星际联邦"), fx: { system: "interplanetary_federation", stab: 3, spaceReset: true } },
      { t: L("Let the companies that built them run them", "让建造殖民地的公司来管理"), fx: { system: "charter_company", prosp: 0.1 } },
      { t: L("Put the life-support engineers in charge", "让生命维持工程师掌权"), fx: { system: "habitat_technocracy", focus: { Con: 1.1, Med: 1.1 } } },
      { t: L("Rule them directly from home", "由母星直接统治"), fx: { stab: 3 } }
    ] });

  add({ id: "FOCUS", era: [0, 9], p: 1, repeat: 3, t: L("Where shall we put our effort?", "我们该把力气用在哪里？"),
    q: L("No great question presses on the people this season. The leaders can choose what to strengthen.", "这一时期没有重大问题压在人们心头。领袖们可以选择要加强什么。"),
    opts: [
      { t: L("Seek new knowledge", "探求新知"), fx: { research: 0.05, timed: [{ k: "research", v: 0.25, n: 2 }] } },
      { t: L("Clear land and build", "开垦与营建"), fx: { K: 0.05, eco: -2, food: 0.03 } },
      { t: L("Celebrate and honour the old ways", "欢庆并敬奉旧俗"), fx: { stab: 8 } },
      { t: L("Seek out trade", "寻求贸易"), fx: { prosp: 0.05, rel: 1, flag: "strangersArrived" } },
      { t: L("Let the land rest", "让土地休养"), fx: { eco: 4, prosp: -0.02 } }
    ] });

  H.DECISIONS = D;
  H.DECISION_BY_ID = {};
  D.forEach(d => { H.DECISION_BY_ID[d.id] = d; });
  H.Cond = { has, tag, sys, dry, arid, monarchy };
})();
