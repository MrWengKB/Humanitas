/* Humanitas — Random event library (GDD §9).
 * Event: id, era [min,max], w (base weight), hz (hazard key, weighted by environment/climate/geology),
 * c (condition), kind (good|bad|neutral), cat (disaster|disease|war|social|econ|luck|eco|break|climate),
 * img, t (title), x (text), fx (effects, applied automatically) or opts (response choices).
 * Negative pop in disaster events is scaled by disaster resistance; in disease events by health and immunity.
 */
(function () {
  "use strict";
  const H = window.H, L = H.L;
  const { has, tag, sys } = H.Cond;
  const E = [];
  const add = e => E.push(e);

  // ============================================================ Natural disasters (§9.1)
  add({ id: "flood", era: [0, 9], w: 6, hz: "flood", kind: "bad", cat: "disaster", img: "G01", t: L("River flood", "河水泛滥"),
    x: L("The river rises for nine days and spreads across the lowlands. When it falls back, it leaves fresh silt behind.", "河水连涨九天，漫过了低地。退水之后，留下了一层新鲜的淤泥。"),
    opts: [
      { t: L("Flee to the high ground", "逃往高地"), fx: { pop: [-0.04, -0.01], timed: [{ k: "food", v: 0.2, n: 1 }] } },
      { t: L("Save the stores and the fields", "抢救粮仓与田地"), fx: { pop: [-0.08, -0.02], famine: 0, timed: [{ k: "food", v: 0.25, n: 1 }], stab: 3 } }
    ] });
  add({ id: "bigflood", era: [1, 9], w: 2, hz: "bigflood", kind: "bad", cat: "disaster", img: "G02", t: L("The river changes course", "大河改道"),
    x: L("In a single night of rain the river tears a new channel across the plain. Whole settlements are left on the wrong side of the water.", "一夜暴雨，大河在平原上冲出一条新河道。整片聚落被留在了河水的另一边。"),
    opts: [
      { t: L("Move the settlements to the new river", "把聚落迁到新河岸"), fx: { pop: [-0.06, -0.02], prosp: -0.1, stab: -3 } },
      { t: L("Dig canals to win the river back", "开挖运河，把河水引回来"), c: s => s.era >= 2, lock: L("Needs the Bronze Age", "需要青铜时代"), fx: { prosp: -0.15, focus: { Con: 1.1 } } }
    ] });
  add({ id: "drought", era: [0, 9], w: 6, hz: "drought", kind: "bad", cat: "disaster", img: "G03", t: L("Drought", "旱灾"),
    x: L("The rains do not come. The river shrinks to a muddy trickle and the fields crack under a white sky.", "雨季没有到来。河流缩成一道泥泞的细流，白晃晃的天空下，田地龟裂。"),
    fx: s => ({ pop: [-0.06, -0.02], famineHit: [0.2, 0.4], stab: -5, flag: s.era >= 1 ? "droughtMigrants" : null }) });
  add({ id: "monsoon", era: [1, 9], w: 4, hz: "monsoon", kind: "bad", cat: "disaster", img: "G03", t: L("The monsoon fails", "季风未至"),
    x: L("The great rains never arrive. The paddies dry out in the fields.", "大雨始终没有来。稻田在田间干涸。"),
    fx: { famineHit: [0.3, 0.5], pop: [-0.15, -0.05], stab: -5 } });
  add({ id: "quake", era: [0, 9], w: 4, hz: "quake", kind: "bad", cat: "disaster", img: "G04", t: L("Earthquake", "地震"),
    x: L("The ground heaves and splits. Walls fall, and dust rises over the settlement.", "大地隆起、开裂。墙垣倒塌，尘土在聚落上空升起。"),
    fx: s => ({ pop: s.era <= 1 ? [-0.03, -0.01] : [-0.1, -0.02], prosp: s.era >= 2 ? -0.08 : 0, stab: -3 }) });
  add({ id: "eruption", era: [0, 9], w: 2, hz: "eruption", kind: "bad", cat: "disaster", img: "G05", t: L("Volcanic eruption", "火山喷发"),
    x: L("The mountain wakes with a roar. Ash turns day into night and rivers of fire run down to the sea.", "大山轰然苏醒。火山灰把白昼变成黑夜，火河一路流向大海。"),
    opts: [
      { t: L("Evacuate by boat and by foot", "乘船、徒步撤离"), fx: { pop: [-0.12, -0.04], eco: -8, queue: [{ ev: "ash_soil", d: [2, 4], p: 1 }] } },
      { t: L("Shelter and protect the homes", "就地躲避，保护家园"), fx: { pop: [-0.3, -0.08], eco: -8, stab: 3, queue: [{ ev: "ash_soil", d: [2, 4], p: 1 }] } }
    ] });
  add({ id: "ash_soil", era: [0, 9], w: 0, kind: "good", cat: "luck", img: "G05", t: L("Black, fertile ash", "肥沃的黑色火山灰"),
    x: L("Where the ash fell, the crops now grow faster than anyone remembers.", "火山灰落下的地方，庄稼长得比任何人记忆中都快。"), fx: { food: 0.05, eco: 3 } });
  add({ id: "tsunami", era: [0, 9], w: 2, hz: "tsunami", kind: "bad", cat: "disaster", img: "G06", t: L("Tsunami", "海啸"),
    x: L("The sea pulls back far beyond the beach. Then a wall of water rises on the horizon.", "海水退到了海滩远处。随后，地平线上升起一道水墙。"),
    opts: [
      { t: L("Run uphill, leave everything", "往山上跑，什么都不要了"), fx: { pop: [-0.1, -0.04], prosp: -0.1 } },
      { t: L("Move the villages to the terraces for good", "把村落永久迁到高处台地"), fx: { pop: [-0.12, -0.05], prosp: -0.12, tag: "wave_wary", focus: { Con: 1.1 } } }
    ] });
  add({ id: "cyclone", era: [0, 9], w: 4, hz: "cyclone", kind: "bad", cat: "disaster", img: "G07", t: L("Tropical cyclone", "热带气旋"),
    x: L("A spiral of black cloud fills the sky. Wind flattens the trees and waves smash the boats in the harbour.", "黑云旋转着布满天空。狂风刮倒树木，巨浪拍碎港湾里的船只。"),
    fx: { pop: [-0.05, -0.01], famineHit: [0.1, 0.2], prosp: -0.05 } });
  add({ id: "wildfire", era: [0, 9], w: 4, hz: "wildfire", kind: "bad", cat: "disaster", img: "G08", t: L("Wildfire", "野火"),
    x: L("A wall of flame sweeps across the dry grass at dusk. Animals flee before it.", "黄昏时分，一道火墙席卷干枯的草原。动物在火前四散奔逃。"),
    fx: s => ({ famineHit: tag(s, "land_shapers") ? [0.03, 0.08] : [0.1, 0.2], eco: -5, stab: -3 }) });
  add({ id: "winter", era: [0, 9], w: 4, hz: "winter", kind: "bad", cat: "disaster", img: "G09", t: L("Severe winter", "严冬"),
    x: L("Snow buries the settlement up to the roofs. The river freezes, and the herds die standing in the fields.", "大雪把聚落埋到屋顶。河流冰封，牲畜冻死在原野上。"),
    fx: s => ({ pop: has(s, "hide_clothing") ? [-0.04, -0.01] : [-0.08, -0.02], famineHit: [0.1, 0.2] }) });
  add({ id: "landslide", era: [0, 9], w: 3, hz: "landslide", kind: "bad", cat: "disaster", img: "G10", t: L("Landslide", "山体滑坡"),
    x: L("After days of rain, a whole mountainside slides into the valley.", "连日大雨之后，整片山坡滑进了山谷。"),
    fx: s => ({ pop: [-0.04, -0.01], prosp: -0.03, scaleTag: s.mods.landslide || 0 }) });
  add({ id: "glof", era: [0, 9], w: 2, hz: "glof", kind: "bad", cat: "disaster", img: "G11", t: L("The glacial lake bursts", "冰川湖溃决"),
    x: L("The ice dam gives way without warning. A wall of milky water and ice tears down the valley.", "冰坝毫无预兆地崩塌。一道夹着冰块的乳白色洪流冲下山谷。"),
    fx: { pop: [-0.12, -0.03], prosp: -0.05 } });
  add({ id: "locusts", era: [1, 9], w: 4, hz: "locusts", kind: "bad", cat: "disaster", img: "G12", t: L("Locusts", "蝗灾"),
    x: L("A living cloud darkens the sky and descends on the fields. By evening, nothing green is left.", "一片活的云遮暗了天空，扑向田野。到傍晚，绿色荡然无存。"),
    fx: s => ({ famineHit: has(s, "green_rev") ? [0.05, 0.1] : [0.3, 0.6], stab: -3 }) });
  add({ id: "sandstorm", era: [0, 9], w: 3, hz: "sandstorm", kind: "bad", cat: "disaster", img: "G13", t: L("Sandstorm", "沙尘暴"),
    x: L("A wall of sand rolls in from the desert. When it passes, fields lie buried under new dunes.", "一道沙墙从沙漠滚滚而来。它过去之后，田地被埋在新的沙丘下。"),
    fx: { K: -0.03, famineHit: [0.1, 0.2], eco: -3 } });
  add({ id: "sinkhole", era: [0, 9], w: 3, hz: "sinkhole", kind: "bad", cat: "disaster", img: "G10", t: L("The ground opens", "地陷"),
    x: L("With a crack like thunder, a cave roof collapses and the ground swallows a field.", "一声雷鸣般的巨响，洞顶坍塌，大地吞没了一片田。"),
    fx: { pop: [-0.01, -0.003], prosp: -0.02 } });
  add({ id: "salinization", era: [1, 9], w: 0, kind: "bad", cat: "eco", img: "G03", t: L("Salt in the fields", "盐碱化"),
    x: L("A white crust covers the irrigated fields. Year by year the harvest shrinks.", "灌溉过的田地上覆盖了一层白色的盐壳。收成一年比一年少。"),
    opts: [
      { t: L("Dig drains and change crops", "挖排水沟、改种作物"), fx: { food: -0.1, prosp: -0.05, eco: -5 } },
      { t: L("Keep farming as before", "照旧耕种"), fx: { food: -0.25, eco: -10 } }
    ] });

  // ============================================================ Long-term climate (§9.2)
  add({ id: "ice_age", era: [0, 0], w: 2, kind: "bad", cat: "climate", img: "G14", t: L("The ice advances", "冰期推进"),
    x: L("Each winter is longer than the last. The ice creeps south, and the herds go with it.", "每个冬天都比上一个更长。冰川向南推进，兽群也随之南迁。"),
    opts: [
      { t: L("Follow the herds south", "随兽群南迁"), fx: { pop: -0.05, disaster: -0.05, flag: "strangersArrived" } },
      { t: L("Stay and endure the cold", "留下来忍受严寒"), fx: { pop: [-0.15, -0.05], focus: { Tool: 1.1 }, tech: "hide_clothing" } }
    ] });
  add({ id: "optimum", era: [0, 1], w: 3, kind: "good", cat: "climate", img: "I12", t: L("A warm, wet age", "温暖湿润的时期"),
    x: L("The world warms. Rains are reliable and wild grain grows thick by the river.", "世界变暖了。雨水准时，野生谷物在河边长得茂盛。"), fx: { food: 0.08, focus: { Agr: 1.15 } } });
  add({ id: "long_drought", era: [1, 3], w: 1.5, hz: "drought", kind: "bad", cat: "climate", img: "G03", t: L("A drought of centuries", "长达数百年的干旱"),
    x: L("Not one dry year but a dry age. Irrigation states falter, and hungry nomads look at your fields.", "不是一个干旱的年头，而是一个干旱的时代。灌溉国家摇摇欲坠，饥饿的游牧民盯上了你的田地。"),
    fx: { food: -0.08, stab: -5, prosp: -0.1, queue: [{ ev: "war_nomads", d: [1, 3], p: 0.6 }] } });
  add({ id: "cold_spell", era: [0, 9], w: 1, c: s => s.geo !== "G1", kind: "bad", cat: "climate", img: "G09", t: L("The year without summer", "没有夏天的一年"),
    x: L("A distant eruption veils the sun. Snow falls in summer and the harvest fails.", "远方的一次火山喷发遮住了太阳。夏天下了雪，庄稼歉收。"), fx: { famineHit: [0.2, 0.35], stab: -3 } });
  add({ id: "little_ice_age", era: [4, 5], w: 2, kind: "bad", cat: "climate", img: "G09", t: L("A little ice age", "小冰期"),
    x: L("Rivers freeze that never froze before. Famine and unrest follow, but so do new farming ideas.", "从未结冰的河流冻上了。饥荒与动荡接踵而至，新的农耕办法也随之出现。"),
    fx: { famineHit: [0.1, 0.25], stab: -5, focus: { Agr: 1.2 } } });
  add({ id: "warming_start", era: [6, 9], w: 4, c: s => !s.flags.warming && s.eco < 40, kind: "bad", cat: "climate", img: "G15", t: L("The world is warming", "世界正在变暖"),
    x: L("Scientists show that the smoke of a century has begun to warm the whole world. Storms will grow stronger and the seas will rise.", "科学家证明，一个世纪的烟尘已经开始让整个世界变暖。风暴会更猛烈，海平面会上升。"),
    fx: s => ({ flag: "warming", disaster: 0.2, K: (H.ENVS[s.env].coast ? -0.05 : 0) }) });
  add({ id: "sea_rise", era: [7, 9], w: 3, c: s => s.flags.warming && H.ENVS[s.env].coast, kind: "bad", cat: "climate", img: "G15", t: L("The sea comes in", "海水漫进来了"),
    x: L("A spring tide floods the lower streets of the coastal cities, and this time the water does not fully recede.", "一场大潮淹没了沿海城市的低洼街道，这一次，海水没有完全退去。"),
    opts: [
      { t: L("Build sea walls", "修建海堤"), fx: { prosp: -0.1 } },
      { t: L("Move inland", "向内陆迁移"), fx: { K: -0.05, stab: -5 } }
    ] });

  // ============================================================ Epidemics (§9.3)
  add({ id: "fever", era: [0, 9], w: 4, hz: "fever", kind: "bad", cat: "disease", imm: "immFever", img: "G16", t: L("Fever of the wetlands", "湿地热病"),
    x: L("Every wet season brings the shaking fever. Healers boil bitter bark over the fire.", "每个雨季都带来让人发抖的热病。医者在火上熬着苦涩的树皮。"),
    fx: s => ({ pop: [-0.08, -0.02], rpMed: true, tag: "fever_hardened", eco: 0 }) });
  add({ id: "zoonosis", era: [1, 9], w: 2, c: s => has(s, "animal_dom") && s.pop > 1000, kind: "bad", cat: "disease", imm: "immPox", img: "G17", t: L("The animal pox", "牲畜传来的天花"),
    x: L("A pox that first appeared in the herds now spreads from house to house.", "一种最早出现在畜群中的痘病，如今挨家挨户地蔓延。"),
    opts: [
      { t: L("Isolate the sick", "隔离病人"), fx: { pop: [-0.15, -0.06], tag: "pox_survivors", rpMed: true } },
      { t: L("Pray and make offerings", "祈祷并献祭"), fx: { pop: [-0.25, -0.1], zeal: 10, stab: 3, tag: "pox_survivors", rpMed: true } }
    ] });
  add({ id: "influenza", era: [1, 9], w: 2, c: s => has(s, "animal_dom"), kind: "bad", cat: "disease", imm: "immFlu", img: "G17", t: L("Influenza", "流行性感冒"),
    x: L("A fever with a cough sweeps through the villages in winter.", "一场伴着咳嗽的高烧在冬天席卷了村落。"),
    fx: { pop: [-0.08, -0.02], rpMed: true, tag: "cough_survivors" } });
  add({ id: "contact_cough", era: [0, 2], w: 0, kind: "bad", cat: "disease", imm: "immFlu", img: "G17", t: L("A cough from the strangers' camp", "陌生人营地传来的咳病"),
    x: L("A few days after the meeting, a cough spreads through the band.", "会面几天之后，咳嗽在群体里传开了。"), fx: { pop: [-0.1, -0.04], rpMed: true, tag: "cough_survivors" } });
  add({ id: "plague", era: [2, 6], w: 2.5, c: s => s.pop > 1e5 && (s.econ.includes("trade_routes") || s.era >= 3), kind: "bad", cat: "disease", imm: "immPlague", img: "G17", t: L("Plague", "瘟疫"),
    x: L("Rats came with the grain ships. Now the plague moves through the cities faster than the news of it.", "老鼠随运粮船而来。如今瘟疫在城市间蔓延，比消息传得还快。"),
    opts: [
      { t: L("Quarantine ports and close the gates", "封锁港口，关闭城门"), c: s => s.era >= 3, lock: L("Needs the Classical Age", "需要古典时代"), fx: { pop: [-0.2, -0.1], prosp: -0.15, tag: "plague_survivors", flag: "plagueHit", rpMed: true } },
      { t: L("Flee the cities", "逃离城市"), fx: { pop: [-0.3, -0.15], prosp: -0.1, tag: "plague_survivors", flag: "plagueHit", rpMed: true } },
      { t: L("Burn the dead and pray", "焚烧死者并祈祷"), fx: { pop: [-0.4, -0.15], zeal: 10, tag: "plague_survivors", flag: "plagueHit", rpMed: true } }
    ] });
  add({ id: "cholera", era: [3, 7], w: 2, c: s => s.pop > 5e6 && !tag(s, "public_health"), kind: "bad", cat: "disease", img: "G18", t: L("Cholera", "霍乱"),
    x: L("People queue at the public pump, and by evening many are sick. A doctor points at the water.", "人们在公共水泵前排队，到了傍晚很多人病倒了。一位医生指着那口水。"),
    fx: { pop: [-0.12, -0.04], rpMed: true, flag: "cholera" } });
  add({ id: "tb", era: [3, 7], w: 1.5, c: s => s.pop > 1e6 && !has(s, "antibiotics"), kind: "bad", cat: "disease", img: "G18", t: L("The wasting sickness", "消耗病"),
    x: L("A slow cough settles in the crowded tenements, taking the young and the strong.", "一种缓慢的咳病在拥挤的出租屋里扎下根来，带走年轻力壮的人。"),
    fx: { timed: [{ k: "growth", v: -0.05, n: 3 }], rpMed: true } });
  add({ id: "imported_epidemic", era: [2, 7], w: 1.5, c: s => s.rivals.some(r => r.met), kind: "bad", cat: "disease", img: "G17", t: L("A sickness from abroad", "外来的疾病"),
    x: L("Traders from a distant land bring a disease no one here has ever seen.", "来自远方的商人带来了一种这里从未见过的疾病。"),
    fx: s => ({ pop: s.flags.isolated ? [-0.5, -0.2] : [-0.2, -0.05], rpMed: true, stab: -5 }) });
  add({ id: "pandemic", era: [8, 9], w: 2, kind: "bad", cat: "disease", img: "G19", t: L("A novel pandemic", "新型大流行"),
    x: L("A new virus crosses the world in weeks on passenger jets. Hospitals fill and streets empty.", "一种新病毒乘着客机在几周内传遍全球。医院人满为患，街道空无一人。"),
    opts: [
      { t: L("Strict lockdown", "严格封锁"), fx: { pop: -0.003, prosp: -0.15, stab: -5, rpMed: true } },
      { t: L("Targeted measures and fast vaccines", "精准防控与快速疫苗"), fx: { pop: -0.008, prosp: -0.05, rpMed: true } },
      { t: L("Keep the economy open", "保持经济开放"), fx: { pop: -0.02, prosp: -0.02, stab: -5 } }
    ] });

  // ============================================================ Invasions & conflicts (§9.4, §15) — resolved by stance
  const W = (id, era, w, c, img, str, t, x, extra) => add(Object.assign({ id, era, w, c, img, kind: "bad", cat: "war", war: { str: str }, t, x }, extra || {}));
  W("war_raid", [0, 3], 4, s => s.flags.settled || s.era >= 1, "H01", 0.6, L("Raiders at the village", "劫掠者来袭"),
    L("A band of raiders with spears and torches comes for the granaries at night.", "一群手持长矛和火把的劫掠者趁夜扑向粮仓。"), { war: { str: 0.6, raid: true } });
  W("war_nomads", [1, 6], 3, s => (s.env === "E9" || s.clim === "C5" || s.flags.droughtMigrants) && s.era >= 1 && !tag(s, "herders"), "H02", 1.3, L("Horse archers from the steppe", "草原来的骑射手"),
    L("A vast host of mounted archers rides out of the grasslands. Their arrows fall like rain.", "一支庞大的骑射大军从草原驰来，箭如雨下。"), { war: { str: 1.3, mounted: true } });
  W("war_sea", [2, 4], 3, s => H.ENVS[s.env].coast, "H03", 1.0, L("Sea raiders", "海上劫掠者"),
    L("Long ships with striped sails appear out of the morning mist.", "挂着条纹帆的长船从晨雾中出现。"), { war: { str: 1.0 } });
  W("war_mountain", [1, 4], 2, s => s.env !== "E3", "H01", 0.9, L("Mountain tribes descend", "山地部落下山了"),
    L("Hardy tribes from the mountains raid the border villages and vanish back into the passes.", "强悍的山地部落袭击边境村落，又消失在山口里。"), { war: { str: 0.9 } });
  W("war_chariots", [2, 2], 2, s => !has(s, "chariot"), "H04", 1.3, L("Charioteer invaders", "战车入侵者"),
    L("Strangers on two-wheeled war chariots sweep across the plain toward the cities.", "驾着双轮战车的陌生人席卷平原，冲向城市。"), { war: { str: 1.3, gift: "chariot" } });
  W("war_iron", [2, 3], 2, s => !has(s, "iron"), "H05", 1.3, L("Iron-armed invaders", "铁甲入侵者"),
    L("Ranks of soldiers in iron helmets march down the road. Bronze blades break against their shields.", "戴着铁盔的士兵列队沿路行进。青铜刀刃砍在他们的盾牌上纷纷折断。"), { war: { str: 1.3, gift: "iron", res: "iron" } });
  W("war_rival", [2, 9], 3, s => s.rivals.some(r => r.met && r.rel <= 1), "H05", 1.0, L("War with a rival", "与对手开战"),
    L("A rival state masses its army on the border and demands land.", "一个敌对国家在边境集结军队，索要土地。"), { war: { str: 1.0, rival: true } });
  W("war_gunpowder", [4, 5], 2, s => !has(s, "cannon"), "H06", 1.6, L("A gunpowder army", "火药大军"),
    L("Heavy cannon are dragged before the walls. The old stones will not hold for long.", "沉重的火炮被拖到城墙前。古老的石墙撑不了多久了。"), { war: { str: 1.6, noWalls: true, gift: "cannon" } });
  W("war_colonial", [5, 6], 3, s => s.rivals.some(r => r.met && r.era > s.era), "H07", 2.5, L("A colonial expedition", "殖民远征"),
    L("A fleet of tall warships drops anchor in the bay. Their guns point at the shore.", "一支高大的战舰队在海湾下锚，炮口对准岸边。"), { war: { str: 2.5, colonial: true } });
  W("great_war", [6, 7], 1.5, null, "H08", 1.1, L("A great-power war", "列强大战"),
    L("Alliances drag nation after nation into a war fought with machines.", "同盟体系把一个又一个国家拖进了一场机器之战。"), { war: { str: 1.1, great: true } });
  add({ id: "cyber", era: [8, 9], w: 2, kind: "bad", cat: "war", img: "H09", t: L("Cyberattack", "网络攻击"),
    x: L("City by city the lights go out. Someone is inside the grid.", "一座城市接一座城市地停电了。有人入侵了电网。"),
    opts: [
      { t: L("Invest in cyber-defence", "投资网络防御"), fx: { prosp: -0.05, focus: { Info: 1.1 } } },
      { t: L("Strike back", "反击"), fx: { prosp: -0.08, stab: 3, rel: -1 } }
    ] });

  // ============================================================ Nuclear (§9.4.2)
  add({ id: "nuke_umbrella", era: [6, 7], w: 0, kind: "neutral", cat: "war", img: "H12", t: L("An invitation under the nuclear umbrella", "核保护伞的邀请"),
    x: L("Your ally {rival} has built the bomb, and offers you its protection, if you join its bloc.", "你的盟友{rival}造出了原子弹，表示愿意保护你，只要你加入它的阵营。"),
    opts: [
      { t: L("Accept the umbrella", "接受保护伞"), fx: { flag: ["umbrella", "bloc"], def: 0.3, stab: 3 } },
      { t: L("Decline", "婉拒"), fx: { relRival: -1 } }
    ] });
  add({ id: "nuke_deterrence", era: [6, 7], w: 0, kind: "bad", cat: "war", img: "H11", t: L("Nuclear deterrence", "核威慑"),
    x: L("{rival} has the bomb and you do not. The balance of fear tilts against you.", "{rival}拥有原子弹，而你没有。恐惧的天平向对方倾斜。"),
    opts: [
      { t: L("Race to build our own", "竞相研制我们自己的核弹"), fx: { flag: "nukeRace", prospT: -0.005, stabT: -0.5, focus: { Wpn: 1.5, Enr: 1.5 } } },
      { t: L("Live with it", "接受现状"), fx: { stabT: -0.5 } },
      { t: L("Accept its umbrella", "接受其核保护伞"), c: s => s.nukeOffer, lock: L("No offer was made", "对方未发出邀请"), fx: { flag: ["umbrella", "bloc"], relRival: 2 } }
    ] });
  add({ id: "nuke_ultimatum", era: [6, 9], w: 0, kind: "bad", cat: "war", img: "H13", t: L("Nuclear ultimatum", "核最后通牒"),
    x: L("A sealed letter from {rival}: submit, or your cities will burn.", "{rival}送来一封封缄的信：屈服，否则你的城市将化为灰烬。"),
    opts: [
      { t: L("Submit", "屈服"), fx: { stab: -30, prosp: -0.3, flag: "vassal", system: null } },
      { t: L("Shelter under an ally's umbrella", "躲入盟友的核保护伞"), c: s => s.rivals.some(r => r.nuke && r.rel === 3), lock: L("No nuclear ally", "没有拥核盟友"), fx: { flag: ["umbrella", "bloc"] } },
      { t: L("Race to build our own bomb", "抢先造出我们自己的核弹"), fx: { flag: ["nukeRace", "preemptRisk"], focus: { Wpn: 2, Enr: 2 } } },
      { t: L("Defy them", "拒不屈服"), fx: { defy: true } }
    ] });
  add({ id: "nuke_standoff", era: [7, 9], w: 1.5, c: s => s.rivals.some(r => r.nuke && r.rel <= 1), kind: "bad", cat: "war", img: "H11", t: L("Nuclear standoff", "核对峙"),
    x: L("Missiles are moved to the border. Both sides are one order away from the end of the world.", "导弹被运到了边境。双方都只差一道命令，就会迎来世界末日。"),
    opts: [
      { t: L("Open a hotline and de-escalate", "开通热线，缓和局势"), fx: { stab: 3, relRival: 1 } },
      { t: L("Stand firm", "寸步不让"), fx: { brink: 0.08, stab: 5, mil: 0.05 } }
    ] });
  add({ id: "reactor", era: [7, 9], w: 1, c: s => s.flags.nuclearPower || has(s, "nuclear_power"), kind: "bad", cat: "disaster", img: "H11", t: L("Reactor accident", "核反应堆事故"),
    x: L("A reactor overheats and bursts. A cloud drifts over the countryside.", "一座反应堆过热爆炸。一团云飘向乡间。"), fx: { eco: -15, pop: -0.005, stab: -8, prosp: -0.05 } });

  // ============================================================ Breakthroughs (§9.5)
  add({ id: "meteor_iron", era: [2, 2], w: 1, c: s => has(s, "bronze"), kind: "good", cat: "break", img: "I01", t: L("Iron from the sky", "天降之铁"),
    x: L("A blazing star falls beyond the hills. In the crater lies a lump of strange dark metal.", "一颗燃烧的星星坠落在山那边。陨坑里躺着一块奇怪的黑色金属。"), fx: { focus: { Tool: 1.3 }, res: "iron" } });
  add({ id: "native_copper", era: [0, 1], w: 1.5, c: s => ["E3", "E7", "E11"].includes(s.env) && !has(s, "copper_working"), kind: "good", cat: "break", img: "I19", t: L("Native copper", "自然铜"),
    x: L("A hunter brings back a green-streaked stone that bends instead of breaking.", "一个猎人带回一块带着绿色纹路的石头，它会弯曲而不会碎裂。"), fx: { res: "copper", tech: "copper_working" } });
  add({ id: "wild_horses", era: [1, 1], w: 1.5, c: s => s.res.horses && tag(s, "herders"), kind: "good", cat: "break", img: "H02", t: L("Wild horses tamed", "驯服了野马"),
    x: L("A few young herders have learned to sit on the backs of wild horses.", "几个年轻的牧人学会了骑上野马的背。"), fx: { tech: "horse" } });
  add({ id: "steam_toy", era: [3, 4], w: 1, c: s => tag(s, "academies"), kind: "good", cat: "break", img: "I02", t: L("The steam toy", "蒸汽玩具"),
    x: L("A scholar's bronze sphere spins on jets of steam. The students laugh, but one of them keeps thinking about it.", "一位学者的青铜球在蒸汽喷射下旋转。学生们笑了，但其中一个人一直在琢磨它。"), fx: { focus: { Enr: 1.3 }, flag: "steamToy" } });
  add({ id: "star_calc", era: [3, 4], w: 1, c: s => has(s, "astronomy") && has(s, "bronze"), kind: "good", cat: "break", img: "I03", t: L("A geared star calculator", "齿轮星象仪"),
    x: L("A craftsman builds a box of bronze gears that predicts eclipses.", "一位工匠造出了一个装满青铜齿轮的盒子，能预测日食。"), fx: { focus: { Nav: 1.2, Tool: 1.1 } } });
  add({ id: "greek_fire", era: [3, 3], w: 0.8, c: s => s.res.oil, kind: "good", cat: "break", img: "I03", t: L("Fire that burns on water", "水上燃烧之火"),
    x: L("Alchemists learn to make a fire from oil seeps that water cannot put out.", "炼金术士学会了用地表渗出的石油制造一种水也浇不灭的火。"), fx: { mil: 0.1 } });
  add({ id: "gunpowder_acc", era: [3, 4], w: 0.8, c: s => has(s, "glass") && !has(s, "gunpowder"), kind: "good", cat: "break", img: "I03", t: L("An alchemist's accident", "炼丹意外"),
    x: L("Searching for an elixir of life, an alchemist mixes saltpetre, sulphur and charcoal, and burns down his workshop.", "一位炼丹师在寻找长生药时，把硝石、硫磺和木炭混在一起，烧掉了自己的作坊。"), fx: { tech: "distillation", focus: { Wpn: 1.2 } } });
  add({ id: "early_inoc", era: [4, 4], w: 1, c: s => tag(s, "pox_survivors"), kind: "good", cat: "break", img: "I03", t: L("Smallpox inoculation", "天花接种"),
    x: L("Healers notice that a little matter from a mild pox protects against the deadly kind.", "医者发现，从轻症痘疮中取一点脓液，可以预防致命的天花。"), fx: { health: 0.05, immPox: 0.3 } });
  add({ id: "genius", era: [0, 9], w: 1.2, c: s => s.stab >= 50, kind: "good", cat: "break", img: "I03", t: L("A genius is born", "天才降生"),
    x: L("A child who asks questions no one can answer grows up to answer them.", "一个提出无人能答的问题的孩子，长大后亲自给出了答案。"), fx: { freeTech: true } });

  // ============================================================ Social & political (§9.6)
  add({ id: "succession", era: [1, 6], w: 2, c: s => H.Cond.monarchy(s), kind: "bad", cat: "social", img: "I05", t: L("Succession crisis", "继承危机"),
    x: L("The ruler has died. Two heirs claim the throne, and the nobles take sides.", "统治者去世了。两位继承人争夺王位，贵族们纷纷站队。"),
    opts: [
      { t: L("Back the eldest", "支持长子"), fx: { stab: [-10, -5] } },
      { t: L("Back the ablest", "支持最有才能者"), fx: { stab: [-15, -5], mil: 0.03 } },
      { t: L("Let the council choose", "让议会选择"), fx: { stab: -5, inst: "parliament" } }
    ] });
  add({ id: "peasant_revolt", era: [1, 7], w: 3, c: s => s.stab < 40, kind: "bad", cat: "social", img: "I06", t: L("Peasant revolt", "农民起义"),
    x: L("Farmers armed with pitchforks and torches march on the granaries.", "手持草叉和火把的农民向粮仓进发。"),
    opts: [
      { t: L("Concede their demands", "答应他们的要求"), fx: { stab: 8, prosp: -0.08 } },
      { t: L("Suppress them", "镇压"), fx: { pop: -0.02, stab: [-5, 5], mil: -0.03 } },
      { t: L("Negotiate", "谈判"), fx: { stab: 3, prosp: -0.03 } }
    ] });
  add({ id: "slave_revolt", era: [2, 6], w: 0.8, c: s => tag(s, "slave_economy"), kind: "bad", cat: "social", img: "I06", t: L("A great slave revolt", "大规模奴隶起义"),
    x: L("Thousands of slaves break their chains and take the hills.", "成千上万的奴隶挣脱锁链，占据了山岭。"),
    opts: [
      { t: L("Abolish slavery", "废除奴隶制"), fx: { untag: "slave_economy", prosp: -0.1, stab: 5 } },
      { t: L("Crush the revolt", "镇压起义"), fx: { pop: -0.03, stab: -10, prosp: -0.05 } }
    ] });
  add({ id: "prophet", era: [1, 4], w: 3, c: s => !s.religion && s.turnsInEra >= 2, kind: "neutral", cat: "social", img: "I08", t: L("A prophet appears", "先知出现"),
    x: L("A lone figure stands on a rock at sunrise and speaks of a truth revealed to them. The crowd grows every day.", "一个孤独的身影在日出时站在岩石上，讲述着向他显现的真理。人群一天天壮大。"),
    fx: { religion: "found", zeal: 15 } });
  add({ id: "schism", era: [3, 5], w: 1.5, c: s => s.religion && s.zeal >= 40, kind: "bad", cat: "social", img: "I09", t: L("Religious schism", "宗教分裂"),
    x: L("The faithful split over a single word in the holy texts.", "信众为圣典中的一个词分裂了。"), fx: { stab: -8, zeal: 5 } });
  add({ id: "heresy_trial", era: [3, 6], w: 3, c: s => s.religion && s.zeal >= 60, kind: "bad", cat: "social", img: "I09", t: L("Heresy trial", "异端审判"),
    x: L("A scholar stands accused of teaching that the earth moves. The judges wait for your word.", "一位学者被指控宣扬大地在运动。法官们在等你的意见。"),
    opts: [
      { t: L("Let the court decide", "让法庭裁决"), fx: { zeal: 3, focus: { Know: 0.9 }, pop: -0.002 } },
      { t: L("Pardon the scholar", "赦免学者"), fx: { zeal: -5, stab: -5 } }
    ] });
  add({ id: "coup", era: [3, 9], w: 2, c: s => (tag(s, "standing_army_t") || s.system === "junta" || s.system === "tyranny") && s.stab < 35, kind: "bad", cat: "social", img: "I05", t: L("Palace coup", "宫廷政变"),
    x: L("Soldiers surround the palace before dawn. By noon the country has a new ruler.", "黎明前士兵包围了宫殿。到中午，国家已经换了统治者。"),
    fx: s => ({ system: s.era >= 6 ? "junta" : "tyranny", stab: -10 }) });
  add({ id: "revolution_ev", era: [4, 8], w: 2, c: s => s.stab < 30 && (has(s, "printing") || s.era >= 5), kind: "bad", cat: "social", img: "I07", t: L("Revolution", "革命"),
    x: L("Barricades rise in the streets. The palace gates are thrown open.", "街道上筑起了街垒。宫殿大门被推开了。"),
    opts: [
      { t: L("Build a new government: a republic", "建立新政府：共和国"), fx: s => ({ system: newRepublic(s), timed: [{ k: "stabT", v: -10, n: 2 }, { k: "stabT", v: 4, n: 5 }], tag: "revolutionary", inst: "parliament", counter: "revolutions" }) },
      { t: L("Crown a new dynasty", "拥立新的王朝"), c: s => H.DYNASTIC.includes(s.system), lock: L("There is no throne to fill", "没有王位可以继承"), fx: { decaySet: 10, stab: -10, timed: [{ k: "stabT", v: 3, n: 4 }], counter: "revolutions" } },
      { t: L("Let the generals take over", "让将军们接管"), fx: s => ({ system: s.era >= 6 ? "junta" : "tyranny", stab: -5, mil: 0.05, counter: "revolutions" }) }
    ] });
  add({ id: "strike", era: [6, 8], w: 2, c: s => tag(s, "laissez") || s.ideas.includes("utopian_socialism"), kind: "bad", cat: "social", img: "I10", t: L("General strike", "总罢工"),
    x: L("Workers lock arms in front of the factory gates. The chimneys go cold.", "工人们手挽手站在工厂大门前。烟囱冷了下来。"),
    opts: [
      { t: L("Meet their demands", "满足他们的要求"), fx: { stab: 5, prosp: -0.05, tag: "unions" } },
      { t: L("Send the police", "派出警察"), fx: { stab: -8 } }
    ] });
  add({ id: "populist", era: [8, 9], w: 2, c: s => s.flags.inequality || has(s, "social"), kind: "bad", cat: "social", img: "I11", t: L("A populist wave", "民粹浪潮"),
    x: L("A sea of glowing phones fills the square. The crowd cheers a leader who promises to tear everything down.", "广场上亮起一片手机的光海。人群为一位承诺推倒一切的领袖欢呼。"),
    fx: { stab: -8, idea: "populism" } });
  add({ id: "reform_movement", era: [6, 7], w: 2, kind: "neutral", cat: "social", img: "I10", t: L("A reform movement", "改革运动"),
    x: L("Societies, petitions and marches call for votes and fair wages.", "各种社团、请愿和游行呼吁选举权与公平工资。"),
    opts: [
      { t: L("Extend the vote", "扩大选举权"), fx: { inst: "suffrage", stab: 5 } },
      { t: L("Refuse", "拒绝"), fx: { stab: -5 } }
    ] });
  add({ id: "rebellion", era: [2, 7], w: 0, kind: "bad", cat: "social", img: "I06", t: L("Rebellion in the provinces", "行省叛乱"),
    x: L("The conquered lands rise up against your governors.", "被征服的土地起来反抗你的总督。"),
    opts: [
      { t: L("Grant them autonomy", "给予自治"), fx: { stab: 3, prosp: -0.05 } },
      { t: L("Send the army", "派遣军队"), fx: { battle: { foe: "rebels", str: 0.7, win: { stab: 5 }, lose: { pop: -0.1, stab: -10 } } } }
    ] });
  add({ id: "brain_drain", era: [2, 9], w: 0, kind: "bad", cat: "social", img: "I09", t: L("Brain drain", "人才外流"),
    x: L("The best scholars quietly leave for freer lands, taking their books with them.", "最优秀的学者悄悄去了更自由的地方，带走了他们的书。"), fx: { focus: { Know: 0.85 }, relRival: 0 } });
  add({ id: "independence_war", era: [5, 8], w: 0, c: s => tag(s, "colonial"), kind: "bad", cat: "war", img: "H07", t: L("The colonies rise", "殖民地起义"),
    x: L("The colonies declare independence and raise their own armies.", "殖民地宣布独立，组建了自己的军队。"),
    opts: [
      { t: L("Let them go", "放手"), fx: { untag: "colonial", loseColonies: true, prosp: -0.1, stab: -3 } },
      { t: L("Fight", "开战"), fx: { battle: { foe: "colonies", str: 0.9, win: { stab: 3 }, lose: { untag: "colonial", loseColonies: true, prosp: -0.15, stab: -10 } }, counter: "wars" } }
    ] });
  add({ id: "fertility_fall", era: [6, 9], w: 0, kind: "neutral", cat: "social", img: "I12", t: L("Smaller families", "家庭变小了"),
    x: L("Educated parents in the cities choose to have fewer children.", "城市里受过教育的父母选择少生孩子。"), fx: { fert: -1 } });
  add({ id: "stagnation", era: [7, 9], w: 0, kind: "bad", cat: "econ", img: "I16", t: L("Stagnation", "停滞"),
    x: L("The plan meets its targets on paper, but the shops are empty.", "计划在纸面上完成了指标，商店里却空空如也。"), fx: { prosp: -0.15, stab: -5 } });
  add({ id: "privacy_scandal", era: [8, 9], w: 0, kind: "bad", cat: "social", img: "I11", t: L("Privacy scandal", "隐私丑闻"),
    x: L("Leaked files show that millions of private lives were sold.", "泄露的文件显示，数以百万计的私人生活被出售了。"), fx: { stab: -8, idea: "privacy_movement" } });
  add({ id: "religious_war", era: [2, 8], w: 0, kind: "bad", cat: "war", img: "H10", t: L("Holy war", "圣战"),
    x: L("The faithful demand war against the unbelievers. Priests ride among the ranks.", "信众要求向不信者开战。祭司们骑马穿行在军阵之间。"),
    opts: [
      { t: L("March to war", "出兵"), fx: { zeal: -25, counter: "wars", battle: { foe: "infidels", str: 1.0, win: { stab: 5, zeal: 10 }, lose: { pop: -0.08, stab: -10 } }, relRival: -1 } },
      { t: L("Turn on the heretics at home", "转而对付国内的异端"), fx: { zeal: -25, pop: -0.05, stab: -10, focus: { Know: 0.85 } } }
    ] });

  // ============================================================ Economic (§9.7)
  add({ id: "harvest", era: [1, 9], w: 4, c: s => s.flags.fields || s.era >= 2, kind: "good", cat: "econ", img: "I12", t: L("Bumper harvest", "大丰收"),
    x: L("The granaries overflow and the children dance around the last sheaf.", "粮仓满溢，孩子们围着最后一捆麦子跳舞。"), fx: { prosp: 0.1, pop: 0.03, stab: 3 } });
  add({ id: "trade_partner", era: [1, 9], w: 3, c: s => s.rivals.some(r => r.met && r.rel >= 2), kind: "good", cat: "econ", img: "I13", t: L("A new trading partner", "新的贸易伙伴"),
    x: L("A caravan from {rival} arrives laden with cloth, spices and ceramics.", "来自{rival}的商队满载布匹、香料与陶瓷而来。"), fx: { prosp: 0.1, techChance: 0.3, relRival: 1 } });
  add({ id: "trade_collapse", era: [2, 6], w: 1.5, c: s => s.flags.tradeDependence || s.econ.includes("trade_routes"), kind: "bad", cat: "econ", img: "I13", t: L("The trade routes collapse", "贸易路线中断"),
    x: L("War far away has closed the roads. No tin, no silk and no silver arrive this year.", "远方的战争切断了道路。今年没有锡、没有丝绸，也没有白银运来。"), fx: { prosp: -0.2 } });
  add({ id: "debasement", era: [3, 6], w: 1.5, c: s => s.econ.includes("currency") && (s.counters.wars || 0) > 0, kind: "bad", cat: "econ", img: "I15", t: L("Debased coins", "货币贬值"),
    x: L("To pay for the wars, the treasury mixes copper into the silver coins. Prices soar.", "为了支付战争开销，国库在银币里掺铜。物价飞涨。"), fx: { prosp: -0.1, stab: -5 } });
  add({ id: "silver_flood", era: [4, 6], w: 1.5, c: s => tag(s, "colonial") || s.res.gems, kind: "neutral", cat: "econ", img: "I19", t: L("A flood of silver", "白银涌入"),
    x: L("Mines and colonies pour silver into the markets. A boom, and then the prices follow.", "矿山与殖民地把白银倾入市场。先是繁荣，接着物价随之上涨。"), fx: { prosp: 0.15, timed: [{ k: "prospT", v: -0.05, n: 3 }] } });
  add({ id: "bubble", era: [5, 9], w: 1.5, c: s => s.econ.includes("exchange"), kind: "bad", cat: "econ", img: "I15", t: L("The bubble bursts", "泡沫破裂"),
    x: L("Shares that everyone was buying yesterday are worthless today.", "昨天人人抢购的股票，今天一文不值。"), fx: { prosp: -0.2, stab: -5 } });
  add({ id: "depression", era: [6, 8], w: 1.5, c: s => tag(s, "laissez") || s.econ.includes("exchange"), kind: "bad", cat: "econ", img: "I16", t: L("The Great Depression", "大萧条"),
    x: L("Banks fail one after another. Lines for bread stretch around the block.", "银行一家接一家倒闭。领面包的队伍绕着街区排了一圈。"),
    opts: [
      { t: L("Spend to create jobs", "政府出资创造就业"), fx: { prospMul: 0.75, econ: "central_bank", stab: -3, flag: "depression" } },
      { t: L("Let the market correct itself", "让市场自我修正"), fx: { prospMul: 0.6, stab: -10, flag: "depression" } }
    ] });
  add({ id: "oil_shock", era: [7, 8], w: 1.5, c: s => !s.res.oil || s.flags.fossil, kind: "bad", cat: "econ", img: "I15", t: L("Oil shock", "石油危机"),
    x: L("The oil producers cut supply. Queues form at every fuel pump.", "产油国削减了供应。每个加油站前都排起了长队。"), fx: { prosp: -0.15, focus: { Enr: 1.2 }, flag: "oilShock" } });
  add({ id: "fin_crisis", era: [8, 9], w: 1.5, kind: "bad", cat: "econ", img: "I15", t: L("Financial crisis", "金融危机"),
    x: L("Complex loans no one understood turn out to be worth nothing.", "没人看得懂的复杂贷款，结果一文不值。"), fx: { prosp: -0.15, stab: -5, flag: "inequality" } });
  add({ id: "fair", era: [3, 5], w: 2, kind: "good", cat: "econ", img: "I14", t: L("A great trade fair", "盛大的商贸集市"),
    x: L("Merchants from every land set up their tents in the meadow outside the walls.", "各地的商人在城墙外的草地上支起了帐篷。"), fx: { prosp: 0.08, techChance: 0.2 } });

  // ============================================================ Good fortune (§9.8)
  add({ id: "migrants", era: [0, 9], w: 2, kind: "good", cat: "luck", img: "I17", t: L("Migrants with new skills", "带来新技艺的移民"),
    x: L("Travellers with carts and strange tools ask to settle among you.", "带着车马和奇怪工具的旅人请求在你们中间定居。"),
    opts: [
      { t: L("Welcome them", "欢迎他们"), fx: { pop: 0.05, techChance: 0.5, stab: -2 } },
      { t: L("Send them on their way", "请他们离开"), fx: { stab: 2 } }
    ] });
  add({ id: "sage", era: [1, 9], w: 1.5, kind: "good", cat: "luck", img: "I03", t: L("A great teacher", "伟大的导师"),
    x: L("A teacher gathers students from every village. Their words are copied for generations.", "一位导师从各个村落招来学生。他们的话被一代代抄录下来。"), fx: { focus: { Know: 1.15 }, stab: 3, ideaChance: true } });
  add({ id: "ore_vein", era: [1, 7], w: 2, kind: "good", cat: "luck", img: "I19", t: L("A rich vein of ore", "发现富矿脉"),
    x: L("Miners break into a gleaming vein that runs deep into the mountain.", "矿工们凿开了一条闪闪发亮、深入山腹的矿脉。"), fx: { newRes: true, prosp: 0.05 } });
  add({ id: "comet", era: [0, 6], w: 1.5, kind: "neutral", cat: "luck", img: "I18", t: L("A comet", "彗星"),
    x: L("A star with a burning tail hangs over the valley for forty nights.", "一颗拖着燃烧尾巴的星星在山谷上空悬了四十个夜晚。"),
    opts: [
      { t: L("Declare it a good omen", "宣布它是吉兆"), fx: { stab: 10 } },
      { t: L("Let the priests interpret it", "让祭司来解读"), fx: s => ({ stab: Math.random() < 0.5 ? 10 : -10, zeal: 5 }) }
    ] });
  add({ id: "peace_dividend", era: [1, 9], w: 1.5, c: s => s.turn - (s.lastWarTurn || 0) > 8, kind: "good", cat: "luck", img: "I12", t: L("A long peace", "长久的和平"),
    x: L("A whole generation has grown up without war.", "整整一代人在没有战争的环境中长大。"), fx: s => ({ prosp: 0.1, eco: s.pop < s.K * 0.5 ? 5 : 0 }) });
  add({ id: "med_break", era: [3, 9], w: 1.5, kind: "good", cat: "luck", img: "I03", t: L("A medical breakthrough", "医学突破"),
    x: L("Physicians discover a treatment that saves thousands.", "医生们发现了一种拯救成千上万人的疗法。"), fx: { health: 0.05, growth: 0.05 } });
  add({ id: "whale", era: [0, 1], w: 2, c: s => H.ENVS[s.env].coast || tag(s, "water_people"), kind: "good", cat: "luck", img: "I20", t: L("A whale beaches", "鲸鱼搁浅"),
    x: L("A whale lies on the beach at the river mouth. There is food for a whole season.", "一头鲸鱼躺在河口的海滩上。足够吃一整季。"), fx: { pop: 0.03, stab: 5 } });

  // ============================================================ Ecology
  add({ id: "megafauna", era: [0, 1], w: 0, kind: "bad", cat: "eco", img: "G20", t: L("The great beasts are gone", "巨兽消失了"),
    x: L("The mammoth-like giants that once darkened the plains are no longer seen.", "曾经遮天蔽野的猛犸般的巨兽，再也见不到了。"),
    fx: s => s.flags.huntLimit ? { food: -0.05 } : { food: -0.15, eco: -10, flag: "megafaunaDecline" } });
  add({ id: "erosion", era: [1, 6], w: 3, c: s => s.eco < 60 && s.era >= 1, kind: "bad", cat: "eco", img: "G20", t: L("Soil erosion", "水土流失"),
    x: L("Rain cuts raw gullies into the bare hills and carries the soil into the river.", "雨水在光秃的山坡上冲出一道道沟壑，把泥土带进了河里。"), fx: { K: -0.03, flag: "erosion" } });
  add({ id: "timber_crisis", era: [3, 6], w: 1, c: s => s.eco < 55, kind: "bad", cat: "eco", img: "G20", t: L("Timber crisis", "木材危机"),
    x: L("There is no wood left for ships, houses or fuel.", "造船、建房、烧火，都已经没有木头可用了。"), fx: { prosp: -0.1, flag: "erosion" } });
  add({ id: "smog", era: [6, 9], w: 1.5, c: s => tag(s, "coal_t") || s.era >= 7, kind: "bad", cat: "eco", img: "G21", t: L("Smog", "烟雾"),
    x: L("A yellow fog settles over the city for a week. Thousands fall ill.", "一场黄雾在城市上空笼罩了一周，成千上万的人病倒。"), fx: { pop: -0.003, eco: -5, counter: "pollution" } });
  add({ id: "pollution", era: [6, 9], w: 2, c: s => !tag(s, "clean_industry"), kind: "bad", cat: "eco", img: "G21", t: L("A poisoned river", "被污染的河流"),
    x: L("Pipes pour coloured water into the river. The fishermen pull up empty nets.", "排污管把彩色的水倒进河里。渔夫拉起的都是空网。"), fx: { eco: -5, health: -0.02, counter: "pollution" } });
  add({ id: "oil_spill", era: [7, 9], w: 1, c: s => H.ENVS[s.env].coast, kind: "bad", cat: "eco", img: "G21", t: L("Oil spill", "石油泄漏"),
    x: L("A tanker breaks apart offshore. Black waves wash onto the beaches.", "一艘油轮在近海断裂。黑色的浪涌上了海滩。"), fx: { eco: -10, prosp: -0.03, counter: "pollution" } });
  add({ id: "restoration", era: [6, 9], w: 2, c: s => s.mods.ecoT > 1, kind: "good", cat: "eco", img: "I21", t: L("The forests return", "森林回来了"),
    x: L("Volunteers plant saplings on the bare hills. Herons stand again in the restored wetlands.", "志愿者在光秃的山坡上种下树苗。苍鹭又站在修复后的湿地里。"), fx: { eco: 5, stab: 3 } });

  // ============================================================ Contact & rivals
  add({ id: "strangers", era: [0, 1], w: 4, c: s => !s.flags.strangersArrived && s.turn >= 2, kind: "neutral", cat: "luck", img: "I17", t: L("Smoke across the river", "河对岸的炊烟"),
    x: L("Smoke rises from fires that are not ours. Another people has come.", "那些炊烟不是我们的火堆升起的。另一群人来了。"), fx: { flag: "strangersArrived", contact: true } });
  add({ id: "rival_contact", era: [1, 9], w: 2.5, c: s => s.rivals.some(r => !r.met && !r.gone), kind: "neutral", cat: "luck", img: "I13", t: L("A new people", "新的族群"),
    x: L("Travellers bring word of {rival}, a people beyond the hills.", "旅人带来了{rival}的消息，那是住在山那边的一个族群。"), fx: { contact: true } });
  add({ id: "alliance_offer", era: [2, 9], w: 2, c: s => s.rivals.some(r => r.met && r.rel === 2), kind: "neutral", cat: "social", img: "I13", t: L("An offer of alliance", "结盟的提议"),
    x: L("Envoys from {rival} propose a treaty of friendship, sealed by marriage.", "{rival}的使节提议缔结友好条约，以联姻为盟。"),
    opts: [
      { t: L("Accept", "接受"), fx: { relRival: 1, stab: 3 } },
      { t: L("Decline politely", "婉言谢绝"), fx: {} }
    ] });
  add({ id: "border_tension", era: [2, 9], w: 2, c: s => s.rivals.some(r => r.met && r.rel <= 1), kind: "bad", cat: "war", img: "H05", t: L("Border tension", "边境紧张"),
    x: L("Soldiers of {rival} have built a fort on land we claim.", "{rival}的士兵在我们宣称拥有的土地上修建了堡垒。"),
    opts: [
      { t: L("Negotiate", "谈判"), fx: { relRival: 1, stab: -2 } },
      { t: L("Build our own forts", "修建我们自己的堡垒"), fx: { def: 0.1, prosp: -0.03 } },
      { t: L("Tear it down", "把它拆了"), fx: { relRival: -1, mil: 0.03, stab: 3 } }
    ] });

  // ============================================================ Era trigger events
  add({ id: "philosopher", era: [2, 2], w: 6, c: s => has(s, "writing") && s.stab >= 40 && s.pop >= 50000 && s.turnsInEra >= 5, kind: "good", cat: "break", img: "F04", t: L("The first philosopher", "第一位哲学家"),
    x: L("In a sunlit courtyard, a teacher asks what the world is made of, and refuses to accept 'the gods' as an answer.", "在阳光洒满的庭院里，一位导师追问世界由什么构成，并拒绝接受“神”作为答案。"),
    fx: { flag: "philosopher", era: 3, focus: { Know: 1.2 }, ms: "F04" } });
  add({ id: "polish_event", era: [0, 0], w: 3, c: s => s.turnsInEra >= 6 && (has(s, "hand_axe") || has(s, "grinding_stones")), kind: "good", cat: "break", img: "F01", t: L("A stone that shines", "闪亮的石头"),
    x: L("A young woman spends a whole winter rubbing an axe-head against wet sandstone. In spring it shines like still water.", "一个年轻女子花了整整一个冬天，把一柄石斧在湿砂岩上反复研磨。到了春天，它亮得像静止的水面。"),
    fx: { tech: "polished_stone" } });
  add({ id: "rediscovery", era: [1, 9], w: 6, c: s => s.dormant.length > 0 && s.stab >= 30, kind: "good", cat: "break", img: "I04", t: L("Rediscovery of the classics", "重新发现典籍"),
    x: L("Explorers with lanterns open a sealed library in the ruins. The old knowledge was never lost, only waiting.", "探险者提着灯笼打开了废墟里一座封存的图书馆。古老的知识从未失去，只是在等待。"), fx: { restore: true } });
  add({ id: "tin_traders", era: [1, 9], w: 0, kind: "good", cat: "econ", img: "I13", t: L("Traders bring what we lack", "商人带来了我们缺少的东西"),
    x: L("Merchants from far away offer {res} in exchange for our goods.", "远方的商人愿意用{res}交换我们的货物。"), fx: { prosp: -0.03, econ: "trade_routes" } });

  add({ id: "proof", era: [4, 9], w: 1.5, c: s => has(s, "algebra") && !s.flags.proof, kind: "good", cat: "break", img: "I22", t: L("A proof at last", "终于得证"),
    x: L("For generations, the Conjecture of the Nine Wells defeated every mind that tried it. Now a quiet mathematician has filled a hundred pages with its proof, and the oldest scholars cannot find a flaw.", "九井猜想困扰了一代又一代人，每一个尝试者都铩羽而归。如今一位沉默寡言的数学家用一百页纸写下了证明，最年长的学者们也找不出破绽。"),
    opts: [
      { t: L("Found an academy in their name", "以其名字创办学院"), fx: { flag: "proof", prosp: -0.03, research: 0.05, focus: { Know: 1.3 }, techChance: 0.3 } },
      { t: L("Celebrate it across the land", "举国庆祝"), fx: { flag: "proof", stab: 6, prosp: 0.05, techChance: 0.15 } },
      { t: L("Note it and move on", "记下此事，继续前行"), fx: { flag: "proof", timed: [{ k: "research", v: 0.2, n: 2 }], techChance: 0.1 } }
    ] });

  // ============================================================ Space exploration (Atomic Age onward)
  const sp = s => s.flags.spaceProg == null ? (has(s, "satellite") ? 1 : 0) : s.flags.spaceProg;
  add({ id: "first_orbit", era: [7, 9], w: 6, c: s => (sp(s) >= 1 || s.era >= 8) && has(s, "satellite") && !s.flags.orbit, kind: "good", cat: "space", img: "K01", t: L("A voice from orbit", "来自轨道的声音"),
    x: L("A small metal sphere circles the world every ninety minutes, beeping. Families climb onto rooftops at night to watch it cross the stars.", "一个小小的金属球每九十分钟绕世界一圈，不停地发出哔哔声。夜里，一家家人爬上屋顶，看它从群星间划过。"),
    fx: { flag: "orbit", stab: 4, prosp: 0.03, focus: { Know: 1.1, Info: 1.1 } } });
  add({ id: "launch_disaster", era: [7, 9], w: 2, c: s => !!s.flags.orbit && !s.flags.launchDisaster, kind: "bad", cat: "space", img: "K03", t: L("The launch that failed", "失败的发射"),
    x: L("Seventy-three seconds after lift-off, the rocket becomes a white flower of smoke. The crew's families were watching from the stands.", "升空七十三秒后，火箭化作一朵白色的烟花。机组成员的家人就在看台上看着。"),
    opts: [
      { t: L("Ground the programme", "暂停航天计划"), fx: { flag: { launchDisaster: true, spaceProg: 0 }, stab: -3, prosp: 0.03 } },
      { t: L("Find the fault and fly again", "查明原因，再次起飞"), fx: { flag: "launchDisaster", stab: -6, focus: { Know: 1.1, Tool: 1.1 } } }
    ] });
  add({ id: "moon_landing", era: [7, 9], w: 5, c: s => !!s.flags.orbit && sp(s) >= 1 && !s.flags.moon, kind: "good", cat: "space", img: "K02", t: L("Footprints on the Moon", "月球上的脚印"),
    x: L("Half the world stays awake to watch a grainy picture: a figure in a white suit stepping down onto grey dust.", "半个世界彻夜不眠，盯着一幅模糊的画面：一个穿白色宇航服的身影踏上灰色的尘土。"),
    opts: [
      { t: L("Plant our flag", "插上我们的旗帜"), fx: { flag: "moon", stab: 8, mil: 0.05, tag: "space_age", rel: -1 } },
      { t: L("Leave a plaque: \"We came in peace for all\"", "留下铭牌：“我们为全人类和平而来”"), fx: { flag: "moon", stab: 5, stabT: 0.2, rel: 1, tag: "space_age" } }
    ] });
  add({ id: "space_telescope", era: [8, 9], w: 5, c: s => !!s.flags.orbit && !s.flags.telescope, kind: "good", cat: "space", img: "K04", t: L("An eye above the sky", "天空之上的眼睛"),
    x: L("A telescope in orbit sends back its first deep image: a patch of darkness the size of a grain of sand, crowded with thousands of galaxies.", "轨道望远镜传回了第一张深空图像：一粒沙子大小的黑暗天区里，挤满了成千上万个星系。"),
    fx: { flag: "telescope", focus: { Know: 1.2 }, research: 0.05, zeal: -3 } });
  add({ id: "space_station", era: [8, 9], w: 4, c: s => !!s.flags.moon && !s.flags.station, kind: "neutral", cat: "space", img: "K06", t: L("A house in the sky", "天上的房子"),
    x: L("Engineers propose a permanent station in orbit, where people could live and work for months at a time.", "工程师们提议建造一座永久的轨道空间站，让人们能在那里生活和工作好几个月。"),
    opts: [
      { t: L("Build it together with our rivals", "与对手合作建造"), c: s => s.rivals.some(r => r.met), lock: L("Needs a known neighbour", "需要已知的邻国"), fx: { flag: "station", rel: 1, prosp: -0.03, focus: { Know: 1.1, Med: 1.1 } } },
      { t: L("Build it alone", "独自建造"), fx: { flag: "station", prosp: -0.06, stab: 4, tag: "space_age", focus: { Tool: 1.1, Know: 1.1 } } },
      { t: L("Too expensive", "太昂贵了"), fx: { prosp: 0.03 } }
    ] });
  add({ id: "exoplanet", era: [8, 9], w: 5, c: s => !!s.flags.telescope && !s.flags.exoplanet, kind: "good", cat: "space", img: "K05", t: L("A world like ours", "一个像我们一样的世界"),
    x: L("Forty light-years away, a planet the size of ours circles a quiet orange star. Its light carries the faint signature of water vapour, and of oxygen.", "四十光年外，一颗与我们世界大小相当的行星绕着一颗平静的橙色恒星运行。它的光谱里有水蒸气的微弱印记，还有氧气。"),
    opts: [
      { t: L("Fund a closer look", "投入资金进一步观测"), fx: { flag: "exoplanet", prosp: -0.04, focus: { Know: 1.2, Nav: 1.2 } } },
      { t: L("Let the world wonder", "让世人去惊叹"), fx: { flag: "exoplanet", stab: 4, zeal: -4 } }
    ] });
  add({ id: "alien_signal", era: [8, 9], w: 2, c: s => !!s.flags.telescope && !s.flags.signal, kind: "neutral", cat: "space", img: "K07", t: L("A signal from the stars", "来自群星的信号"),
    x: L("A radio dish picks up a narrow pulse from the same point in the sky, night after night: 2, 3, 5, 7, 11, 13… Nature does not count in primes.", "一架射电望远镜夜复一夜地从天空同一个位置收到一串窄脉冲：2、3、5、7、11、13……大自然不会用质数计数。"),
    opts: [
      { t: L("Answer it", "回复它"), fx: { flag: { signal: "answered" }, zeal: -8, stab: -3, focus: { Know: 1.2 }, queue: [{ ev: "alien_reply", d: [6, 14], p: 0.8, hint: L("Somewhere, someone may be listening.", "在某个地方，也许有人正在倾听。") }] } },
      { t: L("Listen, but stay silent", "倾听，但保持沉默"), fx: { flag: { signal: "silent" }, zeal: -4, focus: { Know: 1.3 }, queue: [{ ev: "alien_reply", d: [10, 20], p: 0.35 }] } },
      { t: L("Keep it secret", "秘而不宣"), fx: { flag: { signal: "secret" }, stab: 2, focus: { Info: 1.1 } } }
    ] });
  add({ id: "alien_reply", era: [8, 9], w: 0, kind: "neutral", cat: "space", img: "K08", t: L("They answered", "他们回复了"),
    x: L("The new message is vast: pictures, numbers, diagrams of things no one understands yet. It seems to be a library, offered to anyone who can read it.", "新的讯息浩如烟海：图像、数字，还有一些至今没人看得懂的图解。它似乎是一座图书馆，向任何能读懂它的人敞开。"),
    opts: [
      { t: L("Share it with every nation", "与所有国家共享"), fx: { flag: { contact: true }, freeTech: true, techChance: 0.6, rel: 1, zeal: -12, stab: -6, tag: "first_contact" } },
      { t: L("Study it in secret", "秘密研究"), fx: { flag: { contact: true }, freeTech: true, focus: { Know: 1.3, Info: 1.2 }, rel: -1, tag: "first_contact" } },
      { t: L("Close the channel", "关闭通道"), fx: { flag: { contact: "closed" }, stab: 5, zeal: 5 } }
    ] });
  add({ id: "asteroid_mining", era: [9, 9], w: 4, c: s => has(s, "lunar_industry") && !s.flags.asteroids, kind: "good", cat: "space", img: "K09", t: L("Mountains of metal", "金属之山"),
    x: L("A robot crew nudges an iron asteroid into lunar orbit. It holds more nickel than has ever been mined on the home world.", "一支机器人队伍把一颗铁质小行星推入了月球轨道。它所含的镍比母星上有史以来开采的总量还多。"),
    fx: { flag: "asteroids", prosp: 0.1, eco: 3, focus: { Tool: 1.1 } } });
  add({ id: "mars_child", era: [9, 9], w: 4, c: s => has(s, "mars_colony") && !s.flags.marsChild, kind: "good", cat: "space", img: "K10", t: L("Born on another world", "生于另一个世界"),
    x: L("Under a dome on the red planet, the first child born off the home world cries for the first time. She will never feel a sea breeze.", "在红色星球的穹顶下，第一个在母星之外出生的孩子发出了第一声啼哭。她将永远感受不到海风。"),
    fx: { flag: "marsChild", stab: 6, tag: "star_voyagers" } });
  add({ id: "colony_ship", era: [9, 9], w: 6, c: s => has(s, "interstellar") && !!s.flags.exoplanet && !s.flags.colonyShip, kind: "neutral", cat: "space", img: "K11", t: L("The long voyage", "漫长的航程"),
    x: L("A ship is ready to cross forty light-years to the world like ours. Those who board will never see home again; their grandchildren will arrive.", "一艘飞船已准备好穿越四十光年，前往那个像我们一样的世界。登船的人再也见不到故乡，抵达的将是他们的孙辈。"),
    opts: [
      { t: L("Send the colonists", "送出殖民者"), fx: { flag: "colonyShip", prosp: -0.08, stab: 4, tag: "star_voyagers", queue: [{ ev: "planetfall", d: [8, 14], p: 1, hint: L("A ship is crossing the dark between the stars.", "一艘飞船正穿越星际间的黑暗。") }] } },
      { t: L("Send only machines and seeds", "只送机器与种子"), fx: { flag: "colonyShip", prosp: -0.04, focus: { Know: 1.1, Agr: 1.1 }, queue: [{ ev: "planetfall", d: [6, 10], p: 0.8 }] } },
      { t: L("Not yet", "还不是时候"), fx: { prosp: 0.02 } }
    ] });
  add({ id: "planetfall", era: [9, 9], w: 0, kind: "good", cat: "space", img: "K12", t: L("Planetfall", "登陆新世界"),
    x: L("Forty years later, a faint message arrives: they have landed. The air is thin but breathable, and the sky there is the colour of copper.", "四十年后，一条微弱的讯息传回：他们着陆了。那里的空气稀薄但可以呼吸，天空是铜色的。"),
    fx: { flag: "planetfall", stab: 10, prosp: 0.08, K: 0.2, tag: "star_voyagers", kinSplit: { rel: 3, kinShare: 0.05, space: "star", gov: "generation_council" } } });
  add({ id: "visitors", era: [9, 9], w: 3, c: s => s.endless && s.flags.contact === true && has(s, "interstellar") && !s.flags.visitors, kind: "neutral", cat: "space", img: "K13", t: L("Visitors", "来访者"),
    x: L("Something slows down at the edge of the system and settles into orbit beside the Moon. It is not ours, and it is waiting.", "某个东西在星系边缘减速，停在了月球旁边的轨道上。它不是我们的，而且它在等待。"),
    opts: [
      { t: L("Welcome them", "欢迎他们"), fx: { flag: "visitors", freeTech: true, techChance: 0.8, zeal: -15, stab: -4, tag: "first_contact" } },
      { t: L("Meet them, weapons ready", "会面，但做好武装准备"), fx: { flag: "visitors", mil: 0.15, freeTech: true, stab: 2 } },
      { t: L("Stay hidden", "保持隐蔽"), fx: { flag: "visitors", stab: 3 } }
    ] });

  // ============================================================ Forces of history: absorption, land loss, forced opening, the dynastic cycle
  const ahead = s => s.rivals.some(r => r.met && r.era > s.era);
  function newRepublic(s) { return s.era >= 6 ? "liberal_democracy" : s.era >= 5 ? "parliamentary" : "republic"; }
  const vassal = s => !!s.flags.vassal;

  // --- Absorption: life under foreign rule (queued when you become a vassal; see engine.js)
  add({ id: "foreign_court", era: [1, 9], w: 0, qc: vassal, kind: "bad", cat: "social", img: "I05", t: L("A foreign dynasty", "外族王朝"),
    x: L("The conquerors' king now sits on your throne. His officials need your scribes, your tax rolls and your priests to rule at all.", "征服者的国王如今坐上了你们的王座。他的官员离不开你们的书吏、税册和祭司，否则根本无法统治。"),
    opts: [
      { t: L("Serve them, and teach them our ways", "为他们效力，同时把我们的方式教给他们"), fx: { identity: 10, stab: 3, queue: [{ ev: "conquerors_absorbed", d: [3, 6], p: 0.6, hint: L("Conquerors who rule through your customs may end up living by them.", "借你们的习俗来统治的征服者，最后可能也会按这些习俗生活。") }] } },
      { t: L("Adopt their customs to rise at court", "学习他们的习俗，在朝中晋升"), fx: { identity: -20, prosp: 0.08, techChance: 0.5 } },
      { t: L("Resist in secret", "暗中反抗"), fx: { identity: 15, stab: -10, flag: "resist" } }
    ] });
  add({ id: "conquerors_faith", era: [1, 9], w: 0, qc: s => vassal(s) && !!s.religion, kind: "bad", cat: "social", img: "I08", t: L("The conquerors' faith", "征服者的信仰"),
    x: L("New temples rise for the rulers' gods. Converts pay lower taxes and win the best posts.", "为统治者的神灵修建的新神庙拔地而起。改宗者缴税更少，还能得到最好的职位。"),
    opts: [
      { t: L("Convert", "改宗"), fx: { identity: -20, stab: 5, zeal: -30 } },
      { t: L("Keep our faith in private", "私下保留我们的信仰"), fx: { identity: 5, zeal: 10, stab: -5 } },
      { t: L("Defy them openly", "公开反抗"), fx: { identity: 10, zeal: 20, stab: -15, pop: -0.03 } }
    ] });
  add({ id: "rulers_tongue", era: [1, 9], w: 0, qc: vassal, kind: "bad", cat: "social", img: "I03", t: L("The old language fades", "古老的语言渐渐消逝"),
    x: L("Laws, contracts and schools now use the rulers' language. Children answer their grandparents in a foreign tongue.", "法律、契约和学校如今都用统治者的语言。孩子们用外族的语言回答祖父母的话。"),
    opts: [
      { t: L("Learn the rulers' language", "学习统治者的语言"), fx: { identity: -20, research: 0.05 } },
      { t: L("Keep our own scribes and schools", "保留我们自己的书吏和学校"), fx: { identity: 10, prosp: -0.05 } },
      { t: L("Write our tongue in their script", "用他们的文字书写我们的语言"), fx: { identity: 5, research: 0.02 } }
    ] });
  add({ id: "conquerors_absorbed", era: [1, 9], w: 0, qc: vassal, kind: "good", cat: "social", img: "I14", t: L("The conquerors are conquered", "征服者被征服了"),
    x: L("Three generations on, the conquerors speak your language, pray at your temples and keep your calendar. Their dynasty now rules as one of you.", "三代人之后，征服者说着你们的语言，在你们的神庙里祈祷，遵循你们的历法。他们的王朝如今以你们的一员的身份统治。"),
    fx: { free: true, identity: 15, tag: "enduring_culture" } });

  // --- Land loss to settlers (only when a met neighbour is technologically ahead of you)
  add({ id: "settlers", era: [4, 6], w: 2.5, c: s => ahead(s) && !vassal(s) && (s.counters.settlers || 0) < 3, kind: "bad", cat: "social", img: "I17", t: L("Settlers on the frontier", "边疆来了定居者"),
    x: L("Farmers from a stronger, richer land are clearing fields on your frontier, and their soldiers stand behind them.", "来自一个更强大、更富有国度的农民正在你们的边疆开垦田地，他们的士兵就站在身后。"),
    opts: [
      { t: L("Sign a treaty: give up the frontier for peace", "签订条约：让出边疆，换取和平"), fx: { counter: "settlers", realm: -1, dispossess: true, prosp: 0.03, stab: -5, queue: [{ ev: "treaty_broken", d: [2, 5], p: 0.7, hint: L("A treaty is only as strong as those who must keep it.", "条约的力量取决于守约的人。") }] } },
      { t: L("Resist with arms", "武装抵抗"), fx: { counter: "settlers", battle: { foe: "settlers", str: 1.3, win: { stab: 5, identity: 5 }, lose: { realm: -1, dispossess: true, pop: -0.08, stab: -10 } } } },
      { t: L("Learn their ways to deal with them as equals", "学习他们的方式，以平等身份打交道"), fx: { counter: "settlers", identity: -15, techChance: 0.6, prosp: 0.03 } },
      { t: L("Move further inland", "向内陆迁移"), fx: { counter: "settlers", realm: -1, dispossess: true, pop: -0.04, stab: -3 } }
    ] });
  add({ id: "treaty_broken", era: [4, 7], w: 0, qc: s => !vassal(s), kind: "bad", cat: "social", img: "I09", t: L("The treaty is broken", "条约被撕毁"),
    x: L("Gold has been found inside the treaty line. Within a season the line is redrawn, and more settlers arrive.", "在条约划定的界线内发现了金矿。不到一个季节，界线就被重新划定，更多的定居者涌了进来。"),
    opts: [
      { t: L("Appeal to their courts", "向他们的法庭申诉"), fx: { prosp: -0.03, gamble: { p: 0.35, win: { stab: 5 }, lose: { realm: -1, dispossess: true, stab: -5 } } } },
      { t: L("Fight for the treaty line", "为条约界线而战"), fx: { battle: { foe: "settlers", str: 1.4, win: { stab: 5 }, lose: { realm: -1, dispossess: true, pop: -0.1, stab: -10 } } } },
      { t: L("Accept a smaller homeland", "接受更小的家园"), fx: { realm: -1, dispossess: true, prosp: -0.05, queue: [{ ev: "forced_removal", d: [2, 5], p: 0.5 }] } }
    ] });
  add({ id: "forced_removal", era: [4, 7], w: 0, qc: s => !vassal(s) && s.realm - s.colonies <= 2, kind: "bad", cat: "social", img: "I16", t: L("The long road", "漫漫长路"),
    x: L("Soldiers order your people to leave their homeland for distant land the newcomers do not want. Many will not survive the journey.", "士兵命令你的族群离开家园，迁往新来者不要的遥远土地。许多人将熬不过这段旅程。"),
    opts: [
      { t: L("Go, and keep the people together", "上路，让族人不离不散"), fx: { pop: -0.15, realm: -2, dispossess: true, identity: -10, stab: -15 } },
      { t: L("Refuse to leave", "拒绝离开"), fx: { battle: { foe: "soldiers", str: 1.8, win: { stab: 10, identity: 10 }, lose: { pop: -0.2, realm: -2, dispossess: true, stab: -20 } } } },
      { t: L("Petition the wider world", "向外部世界请愿"), c: s => s.era >= 5, lock: L("Needs the Enlightenment", "需要启蒙时代"), fx: { gamble: { p: 0.4, win: { stab: 5, rel: 1 }, lose: { pop: -0.1, realm: -2, dispossess: true, identity: -5, stab: -10 } } } }
    ] });
  add({ id: "distant_schools", era: [5, 7], w: 1.5, c: s => (s.flags.reservation || vassal(s)) && ahead(s) && s.identity > 20, kind: "bad", cat: "social", img: "I03", t: L("Schools far from home", "远离家乡的学校"),
    x: L("The newcomers' government takes children to distant schools to raise them in its own language and faith.", "新来者的政府把孩子们带到遥远的学校，用他们自己的语言和信仰抚养长大。"),
    opts: [
      { t: L("Hide the children and teach them in secret", "把孩子藏起来，秘密地教他们"), fx: { identity: 5, stab: -10 } },
      { t: L("Let them go, hoping they learn to defend us", "让他们去，盼着他们学会保护我们"), fx: { identity: -20, research: 0.03 } },
      { t: L("Protest and petition", "抗议与请愿"), fx: { identity: -5, stab: -5, rel: -1 } }
    ] });
  add({ id: "land_claims", era: [7, 9], w: 2, c: s => s.flags.reservation, kind: "good", cat: "social", img: "I09", t: L("The land claims", "土地诉讼"),
    x: L("A new generation of lawyers, elders and activists takes the old treaties to court, and the world is watching.", "新一代的律师、长老和社会活动家把旧条约告上了法庭，全世界都在关注。"),
    opts: [
      { t: L("Pursue the claims to the end", "把诉讼进行到底"), fx: { realm: 1, identity: 15, stab: 5, prosp: -0.03 } },
      { t: L("Settle for compensation", "接受赔偿和解"), fx: { prosp: 0.08, identity: 5 } }
    ] });

  // --- Forced opening (follows a closed-country policy; see decision CLOSE)
  add({ id: "black_ships", era: [5, 6], w: 3, c: s => (s.flags.isolated || s.flags.closed || s.flags.oneport) && !s.flags.opened && !vassal(s), kind: "bad", cat: "war", img: "H07", t: L("Ships of iron at the harbour", "钢铁战舰驶入港口"),
    x: L("Smoking, steam-driven warships anchor in your harbour. Their admiral demands open ports, trading rights and coaling stations, and points to his guns.", "冒着浓烟的蒸汽战舰在你的港口下锚。舰队司令要求开放港口、通商权和加煤站，并指了指他的大炮。"),
    opts: [
      { t: L("Open the ports", "开放港口"), fx: { flag: { opened: true, unequal: true, isolated: false, closed: false, oneport: false }, prosp: -0.05, stab: -10, identity: -5, queue: [{ ev: "modernize_question", d: [1, 2], p: 1 }] } },
      { t: L("Refuse, and fire on them", "拒绝，并向他们开炮"), fx: { battle: { foe: "fleet", str: 2.2, win: { stab: 10, rel: -1, queue: [{ ev: "black_ships", d: [3, 6], p: 0.8, hint: L("They will be back, with more ships.", "他们会回来的，带着更多的战舰。") }] },
        lose: { flag: { opened: true, unequal: true, isolated: false, closed: false, oneport: false }, realm: -1, prosp: -0.15, stab: -15, queue: [{ ev: "modernize_question", d: [1, 2], p: 1 }] } } } },
      { t: L("Stall them with endless talks", "用没完没了的谈判拖住他们"), fx: { stab: -3, queue: [{ ev: "black_ships", d: [2, 4], p: 0.9, hint: L("Talks can only buy time.", "谈判只能争取时间。") }] } }
    ] });
  add({ id: "modernize_question", era: [5, 7], w: 0, kind: "neutral", cat: "social", img: "I10", t: L("Change or perish", "变革，还是灭亡"),
    x: L("The foreigners' guns have shown how far behind you are. Young officials say you must learn everything from them, at once. The old court says that would destroy who you are.", "外国人的大炮让你们看清了自己落后了多远。年轻的官员说必须马上向他们学习一切。旧朝廷则说，这样会毁掉你们的根本。"),
    opts: [
      { t: L("Remake the country from top to bottom", "自上而下彻底改造国家"), fx: { freeTech: true, techChance: 1, focus: { Wpn: 1.2, Enr: 1.2, Know: 1.2 }, stab: -10, identity: -10, decaySet: 15, tag: "modernizers", queue: [{ ev: "treaties_revised", d: [4, 8], p: 0.8 }] } },
      { t: L("Borrow their machines, keep our ways", "借用他们的机器，保留我们的方式"), fx: { techChance: 0.7, stab: -3, identity: -3, queue: [{ ev: "drug_trade", d: [1, 4], p: 0.5 }] } },
      { t: L("Return to the old ways", "回归旧道"), fx: { stab: 10, identity: 10, decay: 10, timed: [{ k: "research", v: -0.1, n: 4 }], queue: [{ ev: "war_colonial", d: [2, 4], p: 0.7, hint: L("Weakness invites the hungry.", "软弱会招来贪婪的人。") }] } }
    ] });
  add({ id: "drug_trade", era: [5, 6], w: 1.5, c: s => s.flags.unequal, kind: "bad", cat: "econ", img: "I14", t: L("A trade in poison", "毒品贸易"),
    x: L("Foreign merchants pay for your silk and tea with a cheap, addictive drug. Silver drains out of the country, and the dens fill.", "外国商人用一种廉价的成瘾毒品来换你们的丝绸和茶叶。白银源源流出国境，烟馆里人满为患。"),
    opts: [
      { t: L("Ban it and burn the stocks", "禁绝它，焚毁存货"), fx: { stab: 5, health: 0.02, queue: [{ ev: "war_colonial", d: [1, 3], p: 0.7, hint: L("The merchants' governments will not take this quietly.", "那些商人背后的政府不会善罢甘休。") }] } },
      { t: L("Legalise and tax it", "合法化并征税"), fx: { prosp: 0.03, health: -0.05, stab: -5, decay: 5 } },
      { t: L("Let it be", "听之任之"), fx: { prosp: -0.1, health: -0.05, stab: -10, decay: 10 } }
    ] });
  add({ id: "treaties_revised", era: [5, 8], w: 0, qc: s => s.flags.unequal, kind: "good", cat: "econ", img: "I14", t: L("Equal at last", "终于平起平坐"),
    x: L("Your new navy and factories have made the foreigners think again. One by one, the unequal treaties are torn up.", "你们新建的海军和工厂让外国人不得不重新掂量。不平等条约被一个接一个地废除了。"),
    fx: { flag: { unequal: false }, stab: 8, prosp: 0.05, identity: 5 } });

  // --- Social hierarchy (see H.hierTarget and H.tension in engine.js)
  add({ id: "class_struggle", era: [2, 9], w: 3, c: s => H.tension(s) >= 40, kind: "bad", cat: "social", img: "I06", t: L("Those below rise against those above", "下层起来反抗上层"),
    x: L("The many who work the fields and workshops no longer accept that a few should own them, judge them and command them by birth.", "在田间和作坊里劳作的大多数人，再也不接受少数人凭出身占有他们、审判他们、命令他们。"),
    opts: [
      { t: L("Grant rights to the lower orders", "赋予下层权利"), fx: { hier: -12, stab: 5, prosp: -0.05 } },
      { t: L("Open the ranks to talent", "唯才是举，打开上升之路"), c: s => has(s, "writing"), lock: L("Needs Writing", "需要文字"), fx: { hier: -5, tag: "open_ranks", stab: 2 } },
      { t: L("Crush the unrest", "镇压动乱"), fx: { battle: { foe: "rebels", str: 0.6, win: { stab: 5, hier: 5 }, lose: { stab: -15, hier: -10, pop: -0.03 } } } }
    ] });
  add({ id: "castes_harden", era: [2, 6], w: 1.5, c: s => s.hier >= 65 && !s.tags.rigid_order && H.tension(s) < 40, kind: "neutral", cat: "social", img: "I09", t: L("Birth decides everything", "出身决定一切"),
    x: L("Priests, warriors, traders and labourers each keep to their own place, marry within it and pass it on to their children. Many find comfort in knowing their place.", "祭司、武士、商人和劳工各安其位，内部通婚，世代相传。许多人因知道自己的位置而感到安心。"),
    opts: [
      { t: L("Write the orders into sacred law", "把等级写进神圣律法"), fx: { tag: "rigid_order", hier: 10, zeal: 5 } },
      { t: L("Keep some doors open", "留下几扇上升之门"), fx: { hier: -5, stab: -3 } }
    ] });
  add({ id: "flat_village", era: [1, 5], w: 1.5, c: s => s.hier <= 25 && s.era >= 1, kind: "good", cat: "social", img: "E03", t: L("Shared fields, shared decisions", "共耕共议"),
    x: L("No family stands far above another. Fields are shared out by turn and disputes are settled by everyone together.", "没有哪个家族高高在上。田地轮流分配，纠纷由大家共同裁决。"),
    opts: [
      { t: L("Keep it this way", "保持这样"), fx: { stab: 3, focus: { Know: 1.05 } } },
      { t: L("Let able families rise", "让能干的家族出人头地"), fx: { prosp: 0.05, hier: 10 } }
    ] });

  // --- Fragmentation: feudal lords and kin peoples (see splitKin in engine.js)
  const kinRoom = s => s.rivals.filter(r => r.kin && !r.gone).length < 2;
  add({ id: "clans_part", era: [0, 2], w: 2, c: s => s.turn >= 4 && s.pop > 80 && kinRoom(s) && !s.flags.vassal, kind: "neutral", cat: "social", img: "E05", t: L("The clans quarrel", "氏族起了争执"),
    x: L("Two clans can no longer share the same hunting grounds and springs. One of them talks of moving over the hills to start again.", "两个氏族再也无法共用同一片猎场和泉水。其中一个说要翻过山去，重新开始。"),
    opts: [
      { t: L("Let them go in peace", "让他们和平离开"), fx: { kinSplit: { share: 0.2, rel: 3 }, stab: 5 } },
      { t: L("Settle it in a council of all clans", "召集各氏族议事解决"), fx: { stab: -3, inst: "customary_law" } },
      { t: L("Drive them out", "把他们赶走"), fx: { kinSplit: { share: 0.2, rel: 1 }, stab: 3, mil: 0.03 } }
    ] });
  add({ id: "provinces_drift", era: [3, 8], w: 2, c: s => s.realm - s.colonies >= 4 && (s.decay >= 50 || H.overreach(s) >= 1) && kinRoom(s), kind: "bad", cat: "social", img: "I05", t: L("Governors who rule like kings", "像国王一样统治的总督"),
    x: L("The governors of the far provinces collect their own taxes, command their own armies and name their own sons as heirs.", "边远行省的总督自行征税、自掌兵权，还立自己的儿子为继承人。"),
    opts: [
      { t: L("Recall and rotate the governors", "召回并轮换总督"), fx: { decay: -5, stab: -5, prosp: -0.03 } },
      { t: L("Give the provinces more say", "给各行省更多发言权"), fx: { stab: 5, prosp: -0.05, inst: "citizenship" } },
      { t: L("Let the far provinces go", "放弃边远行省"), fx: { kinSplit: { share: 0.15, land: true, rel: 2 }, stab: 5 } }
    ] });
  add({ id: "lords_defy", era: [3, 6], w: 3, c: s => s.system === "feudal" && (s.loyalty == null ? 70 : s.loyalty) < 60, kind: "bad", cat: "social", img: "I05", t: L("The lords defy the crown", "诸侯违抗王命"),
    x: L("The dukes and earls who hold your lands now keep the taxes, raise their own castles and come to court only when it suits them.", "替你掌管土地的公爵和伯爵们如今截留税收、自建城堡，只在对自己有利时才来朝见。"),
    opts: [
      { t: L("Bind them with royal marriages", "以王室联姻笼络他们"), fx: { loyalty: 15, prosp: -0.03 } },
      { t: L("Raise a royal army against them", "组建王室军队讨伐他们"), fx: { battle: { foe: "lords", str: 0.8, win: { loyalty: 25, stab: 5, decay: -5 }, lose: { loyalty: -10, stab: -8, kinSplit: { share: 0.15, land: true, rel: 1 } } } } },
      { t: L("Let them keep their taxes", "任由他们截留税收"), fx: { loyalty: 10, prosp: -0.08, decay: 5 } }
    ] });
  add({ id: "duchy_secedes", era: [3, 9], w: 0, qc: s => s.system === "feudal", kind: "bad", cat: "social", img: "I06", t: L("A duchy breaks away", "公国自立"),
    x: L("The greatest of your dukes has crowned himself king of his own lands. Other lords are waiting to see what you do.", "你最强大的公爵为自己的领地加冕称王。其他诸侯都在观望你会怎么做。"),
    opts: [
      { t: L("Let them go", "随他们去"), fx: { loyalty: 20, kinSplit: { share: 0.15, land: true, rel: 2 } } },
      { t: L("Bring the duke to heel", "迫使公爵就范"), fx: { battle: { foe: "duchy", str: 0.9, win: { loyalty: 20, stab: 5 }, lose: { loyalty: 10, stab: -10, kinSplit: { share: 0.15, land: true, rel: 0 } } } } }
    ] });
  add({ id: "kin_reunion", kinEv: true, era: [1, 9], w: 2.5, c: s => !s.flags.vassal && s.rivals.some(r => r.met && r.kin && !r.gone && r.kinship >= 50), kind: "neutral", cat: "social", img: "I14", t: L("One people again?", "重新成为一个民族？"),
    x: L("{rival} share your ancestors, your gods and most of your words. Some of their elders speak of becoming one people again.", "{rival}与你们有共同的祖先、共同的神灵，语言也大多相通。他们的一些长老说起要重新合为一族。"),
    opts: [
      { t: L("Unite the ruling families by marriage", "让统治家族联姻合一"), c: s => s.era >= 2, lock: L("Needs the Bronze Age", "需要青铜时代"), fx: { gamble: { p: 0.5, win: { reunite: true, stab: 3 }, lose: { relRival: -1 } } } },
      { t: L("Propose a union of equals", "提议平等联合"), fx: { gamble: { p: 0.4, win: { reunite: true, stab: -3 }, lose: { relRival: -1 } } } },
      { t: L("Bring them back by force", "以武力迫使他们回归"), fx: { rel: -1, battle: { foe: "kin", str: 0.7, win: { reunite: true, stab: -5 }, lose: { relRival: -1, stab: -5 } } } },
      { t: L("Let them go their own way", "让他们走自己的路"), fx: { relRival: 1, stab: 2 } }
    ] });

  // --- The dynastic cycle (forced by the engine when decay crosses 45, 65 and 85)
  add({ id: "land_grab", era: [2, 9], w: 0, kind: "bad", cat: "social", img: "I06", t: L("Land in a few hands", "土地集中到少数人手里"),
    x: L("Great families have bought up or seized the land of ruined farmers. Fewer people pay taxes, and more work for a lord.", "豪门大族收购或强占了破产农民的土地。纳税的人越来越少，给地主干活的人越来越多。"),
    opts: [
      { t: L("Land reform: give the land back to farmers", "土地改革：把土地还给农民"), fx: { decay: -25, stab: -8, prosp: -0.05 } },
      { t: L("Tax the great estates", "向大庄园征税"), fx: { decay: -12, prosp: 0.03, stab: -3 } },
      { t: L("Leave it be", "听之任之"), fx: { prosp: 0.05, decay: 8 } }
    ] });
  add({ id: "corrupt_court", era: [2, 9], w: 0, kind: "bad", cat: "social", img: "I05", t: L("A corrupt court", "腐败的朝廷"),
    x: L("Offices are bought and sold. Officials who paid for their posts squeeze the provinces to earn it back.", "官职被明码标价地买卖。花钱买官的官员压榨地方，好把本钱捞回来。"),
    opts: [
      { t: L("Purge the officials", "清洗官员"), fx: { decay: -20, stab: -10 } },
      { t: L("Choose officials by examination", "以考试选拔官员"), c: s => has(s, "writing"), lock: L("Needs Writing", "需要文字"), fx: { decay: -15, prosp: -0.03, inst: "bureaucracy", tag: "scholar_officials" } },
      { t: L("Look the other way", "睁一只眼闭一只眼"), fx: { decay: 5, prosp: 0.03 } }
    ] });
  add({ id: "mandate_lost", era: [2, 9], w: 0, kind: "bad", cat: "social", img: "I07", t: L("Heaven withdraws its favour", "天命已失"),
    x: L("Floods, hunger and rebellion all come at once, and people say the rulers have lost the right to rule. Armies of the desperate march on the capital.", "洪水、饥荒和叛乱接踵而至，人们说统治者已经失去了统治的资格。走投无路的人们组成大军，向都城进发。"),
    opts: [
      { t: L("A rebel leader founds a new dynasty", "起义领袖开创新的王朝"), fx: { decaySet: 15, stab: -15, pop: -0.05, prosp: -0.05 } },
      { t: L("The rebels build a new government: a republic", "起义者建立新政府：共和国"), fx: s => ({ system: newRepublic(s), decaySet: 0, stab: -20, pop: -0.05, prosp: -0.05, tag: "revolutionary", inst: s.era >= 4 ? "parliament" : "citizenship", counter: "revolutions" }) },
      { t: L("Crush the rebels and hold the throne", "镇压叛军，守住王位"), fx: { battle: { foe: "rebels", str: 1.0, win: { decay: -25, stab: -5 }, lose: { decaySet: 15, stab: -25, pop: -0.1 } } } },
      { t: L("Invite outside strongmen to restore order", "请外部强人来恢复秩序"), c: s => s.rivals.some(r => r.met), lock: L("No foreign power to call on", "没有可求助的外国势力"), fx: { decaySet: 20, stab: 10, flag: "vassal", system: null } }
    ] });

  // --- Governing worlds beyond the home world (Endless mode)
  add({ id: "world_union", era: [9, 9], w: 5, c: s => s.endless && !s.flags.worldUnion && (s.colonies >= 2 || s.rivals.some(r => r.space && !r.gone)) && s.rivals.some(r => r.met && !r.gone && !r.space && !r.kin),
    kind: "neutral", cat: "space", img: "K06", t: L("One world, many worlds", "一个母星，众多世界"),
    x: L("Next to the Martians and the starfarers, the old nations of the home world suddenly look alike. Leaders gather to talk of a single union of the home world.", "与火星人和星际航行者相比，母星上的古老国家忽然显得彼此相像。各国领袖聚在一起，商议建立统一的母星联盟。"),
    opts: [
      { t: L("Lead the union", "领导这个联盟"), c: s => s.rivals.some(r => r.met && !r.gone && !r.space && r.rel >= 2), lock: L("No friendly nation would follow you", "没有友好的国家愿意追随你"),
        fx: { mergeEarth: "lead", system: "planetary_union", flag: "worldUnion", stab: -3, spaceReset: true } },
      { t: L("Join as an equal member", "以平等成员身份加入"), fx: { mergeEarth: "join", system: "planetary_union", flag: "worldUnion", stab: 8, prosp: 0.05, spaceReset: true } },
      { t: L("Stay sovereign", "保持主权独立"), fx: { flag: "worldUnion", stab: 3, rel: -1 } }
    ] });

  add({ id: "colony_independence", era: [9, 9], w: 0, kind: "bad", cat: "space", img: "K10", t: L("The colonies declare independence", "殖民地宣布独立"),
    x: L("Orders from home take twenty minutes to arrive and months to matter. The colonists, born under another sky, have voted to govern themselves.", "来自母星的命令要二十分钟才能送达，要几个月才见效果。在另一片天空下出生的殖民者投票决定自己管理自己。"),
    opts: [
      { t: L("Let them go in friendship", "友好地放手"), fx: { loseColony: true, kinSplit: { rel: 3, kinShare: 0.05, space: "mars", gov: "habitat_technocracy" }, stab: 3, spaceReset: true } },
      { t: L("Offer them an equal seat in a federation", "邀请他们以平等身份加入联邦"), fx: { system: "interplanetary_federation", stab: -3, spaceReset: true } },
      { t: L("Blockade their supply ships", "封锁他们的补给船"), fx: { rel: -1, battle: { foe: "colony", str: 1.1, win: { stab: -5, spaceReset: true }, lose: { loseColony: true, kinSplit: { rel: 0, kinShare: 0.05, space: "mars", gov: "habitat_technocracy" }, stab: -10, spaceReset: true } } } }
    ] });

  // ============================================================ Disaster responses
  // Extra options added to every natural disaster when the state has the means for them (see H.eventOf in engine.js).
  // scale: multiplier on the base option's population and harvest losses.
  H.GOV = {
    autocratic: ["tyranny", "absolute", "junta", "ultranationalist", "divine_right", "bureau_empire", "early_empire", "colonial_empire"],
    democratic: ["republic", "direct_democracy", "constitutional", "parliamentary", "federal", "liberal_democracy", "social_democracy", "interplanetary_federation"],
    theocratic: ["theocracy", "theo_chiefdom", "ecclesiastical", "divine_right"]
  };
  H.ENDURE = L("Endure it as best we can", "尽力挺过去");
  H.DISASTER_RESPONSES = [
    { id: "granaries", t: L("Open the state granaries", "开仓放粮"), scale: 0.6, trust: true,
      c: s => !!(s.inst.bureaucracy || s.inst.census), fx: { prosp: -0.03, stab: 2 } },
    { id: "army", t: L("Send in the army", "派军队救灾"), scale: 0.65,
      c: s => !!s.inst.standing_army, fx: { stab: 2, timed: [{ k: "mil", v: -0.1, n: 2 }] } },
    { id: "aid", t: L("Call for international aid", "请求国际援助"), scale: 0.55, trust: true,
      c: s => s.era >= 7 && s.rivals.some(r => r.met && r.rel >= 2), fx: { rel: 1, stab: 1 } },
    { id: "insurance", t: L("Insurance and reconstruction", "保险理赔与重建"), scale: 0.85, noProspLoss: true, trust: true,
      c: s => has(s, "probability") && ["banking", "exchange", "central_bank"].some(e => s.econ.includes(e)), fx: { prosp: 0.02 } },
    { id: "coverup", t: L("Play down the damage", "淡化灾情"), scale: 1.1,
      c: s => H.GOV.autocratic.includes(s.system), fx: { stab: 4, timed: [{ k: "stabT", v: -1, n: 4 }] } }
  ];

  H.EVENTS = E;
  H.EVENT_BY_ID = {};
  E.forEach(e => { H.EVENT_BY_ID[e.id] = e; });
})();
