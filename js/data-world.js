/* Humanitas — world data: eras, starting places, technologies, milestones, institutions, systems, ideas. */
(function () {
  "use strict";
  const H = window.H, L = H.L;

  // ---------------------------------------------------------------- Eras
  H.ERAS = [
    { n: L("Paleolithic", "旧石器时代"), step: 6000, value: 10, foot: 0, r: 0.2, K: 1, typ: 150, le: 29, nominal: -70000, banner: "B01", style: "ancient",
      intro: L("They walk upright now, a few dozen of them, along the water's edge. They shape stones by striking one against another. They have learned to keep fire alive through the night, and the night is less frightening for it. What they do next is up to you.",
        "他们如今直立行走，几十个人，沿着水边前行。他们用石头互相敲击，打出工具。他们学会了让火整夜不灭，黑夜因此不再那么可怕。接下来他们做什么，由你决定。") },
    { n: L("Neolithic", "新石器时代"), step: 400, value: 15, foot: -1, r: 0.45, K: 40, typ: 6000, le: 27, nominal: -10000, banner: "B02", ms: "F01", style: "ancient",
      intro: L("A young woman spends a whole winter rubbing an axe-head against wet sandstone. In spring it shines like still water, and it cuts better than any flaked blade. Fields, herds and villages are now within reach.",
        "一个年轻女子花了整整一个冬天，把一柄石斧在湿砂岩上反复研磨。到了春天，它亮得像静止的水面，比任何打制的石刃都锋利。田地、畜群与村落，如今都触手可及。") },
    { n: L("Bronze Age", "青铜时代"), step: 150, value: 25, foot: -1, r: 0.4, K: 1000, typ: 200000, le: 29, nominal: -3300, banner: "B03", ms: "F02", style: "ancient",
      intro: L("The first bronze blade cools in its mould. Metal is power now: whoever controls copper and tin controls the weapons, the tools and the trade between cities.",
        "第一把青铜刀在模子里慢慢冷却。金属从此意味着权力：谁掌握了铜和锡，谁就掌握了武器、工具，以及城市之间的贸易。") },
    { n: L("Classical Age", "古典时代"), step: 75, value: 40, foot: -2, r: 0.32, K: 20000, typ: 3e6, le: 31, nominal: -800, banner: "B04", ms: "F03", style: "ancient",
      intro: L("Iron is cheap and everywhere, and ideas travel as fast as merchants. Philosophers argue in the squares; states grow into republics and empires.",
        "铁变得便宜而随处可得，思想跟着商人一起传播。哲学家在广场上辩论，国家成长为共和国与帝国。") },
    { n: L("Medieval Age", "中世纪"), step: 50, value: 60, foot: -2, r: 0.15, K: 60000, typ: 1.5e7, le: 31, nominal: 500, banner: "B05", ms: "F05", style: "ancient",
      intro: L("Crown and altar now share the world between them. Castles rise, monasteries copy old books, and merchants learn to move money with a letter.",
        "王冠与祭坛如今分享着这个世界。城堡拔地而起，修院抄写古书，商人学会了用一纸信函调动钱财。") },
    { n: L("Enlightenment", "启蒙时代"), step: 25, value: 85, foot: -2, r: 0.15, K: 120000, typ: 4e7, le: 36, nominal: 1500, banner: "B06", ms: "F06", style: "ledger",
      intro: L("The printed word has broken the old monopoly on truth. Reason, experiment and argument become the tools of a new age, and ships cross every ocean.",
        "印刷的文字打破了对真理的旧垄断。理性、实验与辩论成为新时代的工具，船只横渡每一片海洋。") },
    { n: L("Industrial Age", "工业时代"), step: 15, value: 115, foot: -5, r: 0.25, K: 400000, typ: 1.2e8, le: 46, nominal: 1760, banner: "B07", ms: "F07", style: "ledger",
      intro: L("A working steam engine breathes in the mine. Machines now do the work of a hundred hands, and the cities fill with smoke, wages and new ideas.",
        "一台真正能工作的蒸汽机在矿井边喘息。机器如今能做一百双手的工作，城市里充满了煤烟、工资与新思想。") },
    { n: L("Atomic Age", "原子能时代"), step: 10, value: 150, foot: -5, r: 0.18, K: 1.2e6, typ: 4e8, le: 62, nominal: 1945, banner: "B08", ms: "F08", style: "glass",
      intro: L("Your scientists have split the atom. A new sun rose over the desert, and the world will never again be quite as safe.",
        "你的科学家分裂了原子。一轮新的太阳在沙漠上升起，世界再也不会像从前那样安全。") },
    { n: L("Information Age", "信息时代"), step: 5, value: 190, foot: -3, r: 0.05, K: 1.6e6, typ: 6e8, le: 76, nominal: 1990, banner: "B09", ms: "F09", style: "glass",
      intro: L("The network has gone mainstream. Every home is a window on the whole world, and knowledge doubles faster than anyone can read it.",
        "网络走进了千家万户。每个家庭都是一扇通向整个世界的窗，知识翻倍的速度比任何人能读完的还快。") },
    { n: L("AI Age", "AI 时代"), step: 5, value: 235, foot: -1, r: 0.02, K: 1.8e6, typ: 7e8, le: 85, nominal: 2025, banner: "B10", ms: "J01", style: "glass",
      intro: L("The first large language model speaks. Your civilization has built a mind from its own words.",
        "第一个大型语言模型开口说话。你的文明用自己的语言，造出了一颗心智。") }
  ];

  // ---------------------------------------------------------------- Environments
  // food/stone/def/trade: 0..3. hz: base hazard weights. eco: starting Ecology.
  H.ENVS = {
    E1: { n: L("River Valley Floodplain", "河谷泛滥平原"), img: "C01", food: 3, stone: 2, def: 1, trade: 3, eco: 85, coast: false, horses: 0.6,
      d: L("Your people live where a broad, slow river spreads rich silt across a wide valley.", "你的族群生活在一条宽阔缓慢的大河旁，河水把肥沃的淤泥铺满整片谷地。"),
      hz: { flood: 3, bigflood: 2, drought: 1.5 } },
    E2: { n: L("River Delta", "河流三角洲"), img: "C02", food: 3, stone: 1, def: 1, trade: 3, eco: 85, coast: true, horses: 0.2,
      d: L("Your people live where a broad river splits into a hundred channels before reaching the sea.", "你的族群生活在一条大河入海之前分成上百条水道的地方。"),
      hz: { flood: 3, bigflood: 3, cyclone: 2, tsunami: 1, fever: 2 } },
    E3: { n: L("Mountain Valley", "山谷"), img: "C03", food: 2, stone: 3, def: 3, trade: 1, eco: 85, coast: false, horses: 0.4, mountain: true,
      d: L("Your people live in a steep valley where springs burst from the rock and flint streaks the cliffs.", "你的族群生活在一条陡峭的山谷里，泉水从岩石中涌出，悬崖上布满燧石的纹路。"),
      hz: { landslide: 3, quake: 1.5, winter: 2, glof: 1 } },
    E4: { n: L("Great Lakeshore", "大湖湖岸"), img: "C04", food: 3, stone: 2, def: 2, trade: 2, eco: 85, coast: false, horses: 0.5,
      d: L("Your people live on the shore of a lake so wide it looks like a sea, fed by rivers from the hills.", "你的族群生活在一片宽阔如海的湖泊岸边，山间的河流不断注入其中。"),
      hz: { flood: 2, winter: 2 } },
    E5: { n: L("Coastal Estuary", "河口湾"), img: "C05", food: 3, stone: 2, def: 1, trade: 3, eco: 85, coast: true, horses: 0.3,
      d: L("Your people live where a river meets the sea, among mudflats, shellfish beds and tidal pools.", "你的族群生活在河流与大海交汇之处，四周是泥滩、贝床与潮池。"),
      hz: { tsunami: 2, cyclone: 2, flood: 1 } },
    E6: { n: L("Desert River Corridor", "沙漠河廊"), img: "C06", food: 2, stone: 2, def: 3, trade: 2, eco: 65, coast: false, horses: 0.3, arid: true,
      d: L("Your people live on a narrow ribbon of green where one great river cuts through endless desert.", "你的族群生活在一条狭长的绿带上，一条大河从无边的沙漠中穿过。"),
      hz: { drought: 3, locusts: 3, sandstorm: 3 } },
    E7: { n: L("Rift Valley Lakes", "裂谷湖群"), img: "C07", food: 3, stone: 3, def: 2, trade: 2, eco: 85, coast: false, horses: 0.2, volcanic: true,
      d: L("Your people live beside a chain of lakes in a great rift, where hot springs steam and obsidian glitters.", "你的族群生活在大裂谷中的一串湖泊旁，温泉蒸腾，黑曜石闪闪发光。"),
      hz: { eruption: 3, quake: 2, drought: 2, wildfire: 1 } },
    E8: { n: L("Rainforest River Basin", "雨林河流盆地"), img: "C08", food: 3, stone: 1, def: 2, trade: 2, eco: 95, coast: false, horses: 0,
      d: L("Your people live by a wide brown river under a rainforest canopy that never stops dripping.", "你的族群生活在一条宽阔的褐色大河边，头顶是永远在滴水的雨林树冠。"),
      hz: { flood: 3, bigflood: 1, landslide: 1, fever: 3 } },
    E9: { n: L("Steppe River", "草原河流"), img: "C09", food: 2, stone: 1, def: 0, trade: 3, eco: 75, coast: false, horses: 1,
      d: L("Your people live by a river winding across an endless grassland under a huge sky.", "你的族群生活在一条蜿蜒穿过无边草原的河边，头顶是辽阔的天空。"),
      hz: { drought: 3, wildfire: 3, winter: 3, sandstorm: 1, locusts: 1 } },
    E10: { n: L("Volcanic Island Streams", "火山岛溪流"), img: "C10", food: 2, stone: 2, def: 3, trade: 2, eco: 85, coast: true, horses: 0, volcanic: true, island: true,
      d: L("Your people live on a green island rising from the ocean, where clear streams run down a smoking mountain.", "你的族群生活在一座从海中升起的绿色岛屿上，清澈的溪流从冒烟的山上流下。"),
      hz: { eruption: 3, tsunami: 3, quake: 2, cyclone: 2 } },
    E11: { n: L("Karst Springs Plateau", "喀斯特泉水高原"), img: "C11", food: 2, stone: 3, def: 3, trade: 1, eco: 85, coast: false, horses: 0.2,
      d: L("Your people live among limestone towers and caves, where turquoise springs well up from underground rivers.", "你的族群生活在石灰岩峰林与洞穴之间，碧绿的泉水从地下河中涌出。"),
      hz: { flood: 2, sinkhole: 3, landslide: 2 } },
    E12: { n: L("Glacial Meltwater Valley", "冰川融水谷"), img: "C12", food: 1, stone: 2, def: 2, trade: 0, eco: 75, coast: false, horses: 0.1, mountain: true,
      d: L("Your people live in a wide valley below a great glacier, where milky meltwater braids across the gravel.", "你的族群生活在一座巨大冰川下的宽谷里，乳白色的融水在砾石滩上交织流淌。"),
      hz: { glof: 3, landslide: 3, winter: 3 } }
  };

  // Climate compatibility: 2 = common, 1 = rare
  const CC = {
    E1: [1, 2, 2, 1, 2, 2, 2, 2, 2, 1, 0, 0], E2: [2, 2, 2, 2, 1, 2, 2, 1, 1, 1, 0, 1],
    E3: [1, 1, 1, 0, 1, 2, 2, 2, 2, 1, 2, 0], E4: [1, 1, 2, 0, 1, 1, 2, 2, 2, 2, 1, 0],
    E5: [2, 2, 2, 1, 1, 2, 2, 2, 2, 1, 0, 1], E6: [0, 0, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0],
    E7: [1, 1, 2, 0, 1, 1, 1, 0, 0, 0, 2, 0], E8: [2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    E9: [0, 0, 1, 1, 2, 0, 0, 0, 2, 1, 0, 0], E10: [2, 2, 1, 0, 0, 1, 2, 2, 0, 1, 1, 1],
    E11: [1, 2, 1, 0, 0, 2, 2, 1, 1, 0, 1, 0], E12: [0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 2]
  };
  H.ENV_CLIM = CC;

  H.CLIMS = {
    C1: { n: L("Tropical rainforest", "热带雨林气候"), d: L("It is hot and wet all year.", "这里终年炎热潮湿。"), hz: { flood: 2, landslide: 1, fever: 2 }, tropical: true, crops: "tubers", icon: "D16" },
    C2: { n: L("Tropical monsoon", "热带季风气候"), d: L("Rain comes in a single violent season.", "雨水集中在一个狂暴的季节里倾泻而下。"), hz: { flood: 2, monsoon: 2, cyclone: 2, fever: 1.5 }, tropical: true, crops: "rice", icon: "D17" },
    C3: { n: L("Tropical savanna", "热带稀树草原气候"), d: L("The year turns between a wet season and a long dry one.", "一年在雨季与漫长的旱季之间轮转。"), hz: { drought: 2, wildfire: 2, locusts: 2, fever: 1 }, tropical: true, dry: true, crops: "millet", icon: "D18" },
    C4: { n: L("Hot desert", "热带沙漠气候"), d: L("Rain almost never falls, and the sun is merciless.", "这里几乎从不下雨，烈日毫不留情。"), hz: { drought: 3, sandstorm: 2 }, dry: true, crops: "river", icon: "D19" },
    C5: { n: L("Semi-arid steppe", "半干旱草原气候"), d: L("Dry grass, wide skies, and hard winters.", "干燥的草、辽阔的天空，还有严酷的冬天。"), hz: { drought: 2, winter: 1, sandstorm: 1, locusts: 1 }, dry: true, crops: "wheat", icon: "D20" },
    C6: { n: L("Mediterranean", "地中海气候"), d: L("Summers are dry and golden; winters are mild and wet.", "夏季干燥金黄，冬季温和多雨。"), hz: { wildfire: 2, drought: 1 }, dry: true, crops: "wheat", icon: "D21" },
    C7: { n: L("Humid subtropical", "亚热带湿润气候"), d: L("Summers are hot and heavy with rain; winters are mild.", "夏季炎热多雨，冬季温和。"), hz: { flood: 1, cyclone: 1.5 }, crops: "rice", icon: "D22" },
    C8: { n: L("Oceanic", "温带海洋性气候"), d: L("The weather is mild, wet and grey for much of the year.", "这里一年中大多数时候温和、潮湿、多云。"), hz: { cyclone: 0.5 }, crops: "wheat", icon: "D23" },
    C9: { n: L("Humid continental", "温带大陆性湿润气候"), d: L("Summers are hot and winters bitterly cold.", "夏季炎热，冬季严寒。"), hz: { winter: 2, drought: 1 }, cold: true, crops: "wheat", icon: "D24" },
    C10: { n: L("Subarctic", "亚寒带气候"), d: L("Winters are long and dark; summer is brief.", "冬季漫长黑暗，夏季转瞬即逝。"), hz: { winter: 3 }, cold: true, crops: "hardy", icon: "D25" },
    C11: { n: L("Highland", "高山气候"), d: L("The air is thin and cool, and the weather changes in an hour.", "空气稀薄清凉，天气一个时辰就能变好几回。"), hz: { landslide: 1, winter: 2 }, cold: true, crops: "hardy", icon: "D26" },
    C12: { n: L("Tundra", "苔原气候"), d: L("The ground is frozen for most of the year.", "大地一年中大部分时间都冻结着。"), hz: { winter: 3 }, cold: true, crops: "none", icon: "D27" }
  };

  H.GEOS = {
    G1: { n: L("Stable ground", "稳定地块"), d: L("The ground beneath them is old and quiet.", "他们脚下的大地古老而安静。"), quake: 0, erupt: 0 },
    G2: { n: L("Plate boundary", "板块边界"), d: L("Far away, the ground sometimes trembles.", "远方的大地有时会颤动。"), quake: 2, erupt: 0 },
    G3: { n: L("Volcanic zone", "火山带"), d: L("A mountain nearby breathes smoke, and its ash makes the soil rich.", "附近一座山在吐着烟，它的火山灰让土地格外肥沃。"), quake: 0.5, erupt: 1 },
    G4: { n: L("Volcano on a plate boundary", "板块边界上的火山带"), d: L("The ground trembles and a mountain smokes: the richest soil, and the greatest danger.", "大地颤动，山在冒烟：这里有最肥沃的土地，也有最大的危险。"), quake: 2, erupt: 1 }
  };

  // ---------------------------------------------------------------- Resources
  H.RES = {
    copper: L("Copper", "铜"), tin: L("Tin", "锡"), iron: L("Iron ore", "铁矿"), coal: L("Coal", "煤"),
    oil: L("Oil", "石油"), uranium: L("Uranium", "铀"), gems: L("Jade & gemstones", "玉石与宝石"), salt: L("Salt", "盐"), horses: L("Wild horses", "野马")
  };

  // ---------------------------------------------------------------- Branches
  H.BRANCHES = {
    Wpn: L("Weapons", "武器"), Tool: L("Tools", "工具"), Agr: L("Agriculture", "农业"), Con: L("Construction", "建筑"),
    Med: L("Medicine", "医学"), Nav: L("Navigation", "航行"), Know: L("Knowledge", "知识"), Enr: L("Energy", "能源"), Info: L("Information", "信息")
  };

  // ---------------------------------------------------------------- Technologies
  // [id, era, branch, requires[], en, zh, extra]
  const T = [
    // Paleolithic
    ["stone_tools", 0, "Tool", [], "Simple Stone Tools", "简单石器", { start: true }],
    ["fire", 0, "Enr", [], "Controlled Fire", "控制用火", { start: true }],
    ["hand_axe", 0, "Tool", ["stone_tools"], "Hand Axe", "手斧"],
    ["fire_spear", 0, "Wpn", ["fire"], "Fire-hardened Spear", "火烤硬木矛"],
    ["stone_spear", 0, "Wpn", ["hand_axe"], "Stone-tipped Spear", "石尖矛"],
    ["cooking", 0, "Med", ["fire"], "Cooking", "烹饪", { fx: { health: 0.05 } }],
    ["cordage", 0, "Tool", [], "Cordage & Rope", "绳索"],
    ["traps", 0, "Tool", ["cordage"], "Traps & Snares", "陷阱与套索", { fx: { food: 0.03 } }],
    ["hide_clothing", 0, "Tool", ["hand_axe"], "Hide Clothing", "兽皮衣物"],
    ["shelters", 0, "Con", [], "Shelters & Huts", "棚屋"],
    ["bone_tools", 0, "Tool", ["hand_axe"], "Bone Tools & Needle", "骨器与骨针"],
    ["harpoon", 0, "Nav", ["bone_tools"], "Harpoon & Fish Hook", "鱼叉与鱼钩", { fx: { food: 0.03 } }],
    ["raft", 0, "Nav", ["cordage"], "Raft", "木筏"],
    ["spear_thrower", 0, "Wpn", ["stone_spear"], "Spear-thrower", "投矛器"],
    ["bow", 0, "Wpn", ["spear_thrower", "cordage"], "Bow and Arrow", "弓箭"],
    ["grinding_stones", 0, "Agr", [], "Grinding Stones", "磨石", { fx: { food: 0.03 } }],
    ["baskets", 0, "Tool", ["cordage"], "Baskets", "篮筐"],
    ["cave_art", 0, "Know", ["fire"], "Pigments & Cave Art", "颜料与洞穴壁画", { fx: { stab: 3 } }],
    ["herbal_lore", 0, "Med", [], "Herbal Lore", "草药知识", { fx: { health: 0.05 } }],
    // Neolithic
    ["polished_stone", 1, "Tool", ["hand_axe"], "Ground & Polished Stone Tools", "磨制石器", { trig: true }],
    ["jade", 1, "Tool", ["grinding_stones"], "Jade & Gemstone Ornaments", "玉石与宝石饰品", { trig: true, res: "gems" }],
    ["agriculture", 1, "Agr", ["grinding_stones"], "Plant Domestication", "植物驯化（农业）", { fx: { food: 0.1, K: 0.2 } }],
    ["animal_dom", 1, "Agr", ["traps"], "Animal Domestication", "动物驯化", { fx: { food: 0.05 } }],
    ["pottery", 1, "Tool", ["fire"], "Pottery & Kilns", "陶器与窑"],
    ["weaving", 1, "Tool", ["cordage"], "Weaving & Loom", "纺织与织机"],
    ["sickle", 1, "Agr", ["agriculture"], "Stone Sickle", "石镰", { fx: { food: 0.03 } }],
    ["granary", 1, "Con", ["pottery"], "Granary & Storage", "粮仓", { fx: { droughtDmg: -0.15, famine: -0.2 } }],
    ["mudbrick", 1, "Con", ["shelters"], "Mud-brick & Timber Houses", "泥砖与木屋", { fx: { K: 0.1 } }],
    ["irrigation", 1, "Agr", ["agriculture"], "Irrigation Ditches", "灌溉沟渠", { fx: { droughtDmg: -0.1, food: 0.05 } }],
    ["canoe", 1, "Nav", ["polished_stone"], "Dugout Canoe", "独木舟"],
    ["ard", 1, "Agr", ["animal_dom", "agriculture"], "Ard (scratch plough)", "原始犁", { fx: { food: 0.05 } }],
    ["megalith", 1, "Con", ["polished_stone"], "Megalith Construction", "巨石建筑", { fx: { stab: 3 } }],
    ["fermentation", 1, "Agr", ["pottery"], "Fermentation", "发酵", { fx: { stab: 2 } }],
    ["copper_working", 1, "Tool", ["pottery"], "Native Copper Working", "自然铜加工", { res: "copper" }],
    ["terraces", 1, "Agr", ["agriculture"], "Terrace Farming", "梯田", { fx: { landslideRisk: -0.3, K: 0.1 } }],
    // Bronze
    ["bronze", 2, "Tool", ["copper_working", "pottery"], "Bronze Casting", "青铜铸造", { trig: true, res: "tin" }],
    ["writing", 2, "Know", ["pottery"], "Writing", "文字"],
    ["wheel", 2, "Tool", ["mudbrick"], "Wheel & Cart", "轮子与车"],
    ["potters_wheel", 2, "Tool", ["wheel"], "Potter's Wheel", "陶轮"],
    ["sailboat", 2, "Nav", ["canoe", "weaving"], "Sailboat", "帆船"],
    ["calendar", 2, "Know", ["megalith"], "Calendar", "历法", { fx: { food: 0.03 } }],
    ["mathematics", 2, "Know", ["writing"], "Mathematics", "数学", { fx: { research: 0.03 } }],
    ["canals", 2, "Agr", ["irrigation"], "Irrigation Canals", "灌溉运河", { fx: { floodRisk: -0.2, floodDmg: -0.15, food: 0.08, K: 0.1 } }],
    ["monumental", 2, "Con", ["mathematics"], "Monumental Architecture", "纪念性建筑", { fx: { stab: 5 } }],
    ["weights", 2, "Know", ["mathematics"], "Standard Weights & Measures", "标准度量衡"],
    ["horse", 2, "Agr", ["animal_dom"], "Horse Domestication & Riding", "驯马与骑乘", { res: "horses", fx: { mil: 0.05 } }],
    ["chariot", 2, "Wpn", ["wheel", "horse"], "Chariot", "战车"],
    ["lost_wax", 2, "Tool", ["bronze"], "Lost-wax Casting", "失蜡铸造"],
    ["glass", 2, "Tool", ["pottery"], "Glassmaking", "玻璃制造"],
    ["astronomy", 2, "Know", ["calendar"], "Astronomy", "天文学"],
    ["early_medicine", 2, "Med", ["writing", "herbal_lore"], "Early Medicine", "早期医学", { fx: { health: 0.05 } }],
    ["composite_bow", 2, "Wpn", ["bow"], "Composite Bow", "复合弓"],
    // Classical
    ["iron", 3, "Tool", ["bronze"], "Iron Smelting", "冶铁", { trig: true, res: "iron" }],
    ["alphabet", 3, "Know", ["writing"], "Alphabet", "字母"],
    ["coinage", 3, "Know", ["weights"], "Coinage", "铸币"],
    ["geometry", 3, "Know", ["mathematics"], "Geometry & Logic", "几何与逻辑", { fx: { K: 0.05 } }],
    ["zero", 3, "Know", ["mathematics"], "Zero & Place-Value Numerals", "零与位值记数法", { fx: { research: 0.05, prospT: 0.005 } }],
    ["iron_plough", 3, "Agr", ["iron"], "Iron Plough", "铁犁", { fx: { food: 0.08 } }],
    ["arch", 3, "Con", ["geometry"], "Arch, Vault & Dome", "拱、穹顶与圆顶"],
    ["concrete", 3, "Con", ["pottery"], "Concrete", "混凝土", { fx: { floodRisk: -0.1, quakeDmg: -0.05, floodDmg: -0.05 } }],
    ["aqueduct", 3, "Con", ["arch"], "Aqueduct", "引水渠", { fx: { droughtDmg: -0.1, health: 0.05, K: 0.1 } }],
    ["roads", 3, "Con", ["concrete"], "Road Network", "道路网", { fx: { prosp: 0.05 } }],
    ["water_wheel", 3, "Enr", ["wheel"], "Water Wheel", "水车"],
    ["galley", 3, "Nav", ["sailboat", "iron"], "Galley", "桨帆战船"],
    ["siege", 3, "Wpn", ["geometry"], "Siege Engines", "攻城器械"],
    ["crossbow", 3, "Wpn", ["iron"], "Crossbow", "弩"],
    ["crucible_steel", 3, "Tool", ["iron"], "Crucible Steel", "坩埚钢"],
    ["paper", 3, "Know", ["writing"], "Paper", "纸"],
    ["cartography", 3, "Nav", ["geometry", "astronomy"], "Cartography", "制图学"],
    ["rational_medicine", 3, "Med", ["early_medicine"], "Rational Medicine", "理性医学", { fx: { health: 0.05 } }],
    ["lighthouse", 3, "Nav", ["concrete", "sailboat"], "Lighthouse & Harbours", "灯塔与港口", { fx: { prosp: 0.03 } }],
    // Medieval
    ["heavy_plough", 4, "Agr", ["iron_plough"], "Heavy Plough", "重犁", { fx: { food: 0.05, eco: -5 } }],
    ["horse_collar", 4, "Agr", ["horse"], "Horse Collar", "挽马颈圈", { fx: { food: 0.03 } }],
    ["three_field", 4, "Agr", ["heavy_plough"], "Three-field Rotation", "三圃轮作", { fx: { food: 0.05, ecoT: 1 } }],
    ["stirrup", 4, "Wpn", ["horse"], "Stirrup & Heavy Cavalry", "马镫与重骑兵"],
    ["windmill", 4, "Enr", ["water_wheel"], "Windmill", "风车"],
    ["castles", 4, "Con", ["arch"], "Castles & Fortification", "城堡与要塞", { fx: { def: 0.2 } }],
    ["compass", 4, "Nav", ["iron"], "Magnetic Compass", "磁罗盘"],
    ["woodblock", 4, "Know", ["paper"], "Woodblock Printing", "雕版印刷"],
    ["printing", 4, "Know", ["paper", "bronze"], "Movable Type & Printing Press", "活字印刷与印刷机"],
    ["distillation", 4, "Med", ["glass"], "Distillation & Alchemy", "蒸馏与炼金术"],
    ["gunpowder", 4, "Wpn", ["distillation"], "Gunpowder", "火药"],
    ["cannon", 4, "Wpn", ["gunpowder"], "Cannon", "火炮"],
    ["clock", 4, "Tool", ["water_wheel"], "Mechanical Clock", "机械钟"],
    ["eyeglasses", 4, "Med", ["glass"], "Eyeglasses", "眼镜"],
    ["algebra", 4, "Know", ["mathematics"], "Algebra", "代数", { fx: { research: 0.03 } }],
    ["blast_furnace", 4, "Tool", ["crucible_steel", "water_wheel"], "Blast Furnace", "高炉"],
    ["caravel", 4, "Nav", ["compass"], "Ocean-going Ships", "远洋帆船"],
    ["hospitals", 4, "Med", ["rational_medicine"], "Hospitals & Quarantine", "医院与检疫", { fx: { health: 0.05 } }],
    // Enlightenment
    ["sci_method", 5, "Know", ["printing"], "Scientific Method", "科学方法", { fx: { research: 0.1 } }],
    ["telescope", 5, "Know", ["eyeglasses"], "Telescope", "望远镜"],
    ["microscope", 5, "Med", ["eyeglasses"], "Microscope", "显微镜"],
    ["calculus", 5, "Know", ["algebra"], "Calculus", "微积分", { fx: { research: 0.05 } }],
    ["probability", 5, "Know", ["algebra"], "Probability & Statistics", "概率与统计", { fx: { famine: -0.1, health: 0.03 } }],
    ["mechanics", 5, "Know", ["calculus", "telescope"], "Classical Mechanics", "经典力学"],
    ["chronometer", 5, "Nav", ["clock"], "Marine Chronometer", "航海天文钟"],
    ["musket", 5, "Wpn", ["cannon"], "Flintlock Musket & Bayonet", "燧发枪与刺刀"],
    ["inoculation", 5, "Med", ["microscope"], "Smallpox Inoculation", "天花接种", { fx: { health: 0.08 } }],
    ["seed_drill", 5, "Agr", ["three_field"], "Seed Drill & New Rotation", "播种机与新轮作", { fx: { food: 0.08, ecoT: 1 } }],
    ["vacuum", 5, "Know", ["glass", "mechanics"], "Barometer & Vacuum Pump", "气压计与真空泵"],
    ["encyclopedia", 5, "Know", ["printing"], "Encyclopedia", "百科全书"],
    ["lightning_rod", 5, "Enr", ["sci_method"], "Lightning Rod", "避雷针"],
    ["chemistry", 5, "Know", ["distillation", "sci_method"], "Chemistry", "化学"],
    ["balloon", 5, "Nav", ["chemistry"], "Hot-air Balloon", "热气球"],
    ["coke", 5, "Enr", ["blast_furnace"], "Coke Smelting", "焦炭冶炼", { res: "coal" }],
    // Industrial
    ["steam", 6, "Enr", ["blast_furnace", "vacuum"], "Steam Engine", "蒸汽机", { trig: true, res: "coal" }],
    ["textile", 6, "Tool", ["steam"], "Mechanized Textile Mill", "机械纺织厂"],
    ["railway", 6, "Nav", ["steam"], "Railway", "铁路", { fx: { prosp: 0.05 } }],
    ["steamship", 6, "Nav", ["steam"], "Steamship", "蒸汽船"],
    ["electricity", 6, "Enr", ["lightning_rod", "chemistry"], "Electricity", "电学"],
    ["telegraph", 6, "Info", ["electricity"], "Telegraph", "电报", { fx: { stormDmg: -0.1, floodDmg: -0.05 } }],
    ["bessemer", 6, "Tool", ["coke"], "Bessemer Steel", "转炉炼钢", { fx: { quakeDmg: -0.2 } }],
    ["generator", 6, "Enr", ["electricity"], "Electric Generator", "发电机"],
    ["telephone", 6, "Info", ["telegraph"], "Telephone", "电话"],
    ["light", 6, "Enr", ["generator"], "Electric Light", "电灯"],
    ["combustion", 6, "Enr", ["bessemer"], "Internal Combustion Engine", "内燃机", { res: "oil" }],
    ["germ_theory", 6, "Med", ["microscope"], "Germ Theory & Antisepsis", "细菌学说与消毒", { fx: { health: 0.1 } }],
    ["anaesthesia", 6, "Med", ["chemistry"], "Anaesthesia", "麻醉"],
    ["fertilizer", 6, "Agr", ["chemistry", "textile"], "Synthetic Fertilizer", "合成化肥", { fx: { food: 0.15, K: 0.15 } }],
    ["interchangeable", 6, "Tool", ["bessemer"], "Interchangeable Parts", "可互换零件"],
    ["machine_gun", 6, "Wpn", ["bessemer", "chemistry"], "Machine Gun", "机枪"],
    ["automobile", 6, "Nav", ["combustion"], "Automobile", "汽车"],
    ["airplane", 6, "Nav", ["combustion"], "Airplane", "飞机"],
    ["radio", 6, "Info", ["electricity"], "Radio", "无线电"],
    ["radioactivity", 6, "Know", ["electricity", "chemistry"], "Radioactivity", "放射性"],
    ["non_euclid", 6, "Know", ["calculus"], "Non-Euclidean Geometry", "非欧几何", { fx: { research: 0.03 } }],
    // Atomic
    ["fission", 7, "Enr", ["radioactivity"], "Nuclear Fission", "核裂变", { early: true }],
    ["bomb", 7, "Wpn", ["fission", "interchangeable"], "Nuclear Bomb", "核弹", { trig: true, res: "uranium" }],
    ["nuclear_power", 7, "Enr", ["fission"], "Nuclear Power", "核电"],
    ["antibiotics", 7, "Med", ["germ_theory"], "Antibiotics", "抗生素", { fx: { health: 0.12 } }],
    ["jet", 7, "Nav", ["airplane"], "Jet Engine", "喷气发动机"],
    ["radar", 7, "Info", ["radio"], "Radar", "雷达", { fx: { stormDmg: -0.25 } }],
    ["rocketry", 7, "Nav", ["chemistry", "combustion"], "Rocketry", "火箭"],
    ["computation", 7, "Know", ["non_euclid", "probability"], "Logic & Theory of Computation", "逻辑与计算理论"],
    ["info_theory", 7, "Info", ["computation", "radio"], "Information Theory & Cryptography", "信息论与密码学", { fx: { mil: 0.05 } }],
    ["computer", 7, "Info", ["radio", "computation"], "Electronic Computer", "电子计算机"],
    ["transistor", 7, "Info", ["radio"], "Transistor", "晶体管"],
    ["tv", 7, "Info", ["radio"], "Television", "电视"],
    ["plastics", 7, "Tool", ["chemistry"], "Plastics", "塑料", { fx: { ecoT: -1 } }],
    ["green_rev", 7, "Agr", ["fertilizer"], "Green Revolution Crops", "绿色革命作物", { fx: { food: 0.15, K: 0.2, eco: -3 } }],
    ["dna", 7, "Med", ["chemistry", "microscope"], "DNA Structure", "DNA 结构"],
    ["pill", 7, "Med", ["chemistry"], "Oral Contraceptive", "口服避孕药"],
    ["satellite", 7, "Info", ["rocketry"], "Artificial Satellite", "人造卫星", { fx: { stormDmg: -0.15, floodDmg: -0.1, droughtDmg: -0.1 } }],
    ["ic", 7, "Info", ["transistor"], "Integrated Circuit", "集成电路"],
    ["laser", 7, "Info", ["transistor"], "Laser", "激光"],
    ["vaccines", 7, "Med", ["germ_theory"], "Mass Vaccines", "大规模疫苗", { fx: { health: 0.1 } }],
    // Information
    ["microprocessor", 8, "Info", ["ic"], "Microprocessor", "微处理器", { early: true }],
    ["pc", 8, "Info", ["microprocessor"], "Personal Computer", "个人电脑", { early: true }],
    ["network", 8, "Info", ["computer", "info_theory"], "Packet-switched Network", "分组交换网络", { early: true }],
    ["internet", 8, "Info", ["pc", "network"], "Internet Boom", "互联网繁荣", { trig: true }],
    ["mobile", 8, "Info", ["microprocessor"], "Mobile Phone", "移动电话"],
    ["fibre", 8, "Info", ["laser"], "Fibre Optics", "光纤"],
    ["gps", 8, "Nav", ["satellite"], "GPS", "卫星定位"],
    ["smartphone", 8, "Info", ["mobile", "internet"], "Smartphone", "智能手机"],
    ["cloud", 8, "Info", ["internet"], "Cloud Computing", "云计算"],
    ["genome", 8, "Med", ["dna", "computer"], "Genome Sequencing", "基因组测序", { fx: { health: 0.05 } }],
    ["gene_edit", 8, "Med", ["genome"], "Gene Editing", "基因编辑"],
    ["semis", 8, "Info", ["ic"], "Advanced Semiconductors", "先进半导体"],
    ["solar", 8, "Enr", ["semis"], "Solar & Wind Power", "太阳能与风能", { fx: { ecoT: 1 } }],
    ["robotics", 8, "Tool", ["microprocessor"], "Industrial Robotics", "工业机器人"],
    ["ml", 8, "Info", ["computer", "cloud", "probability"], "Machine Learning", "机器学习"],
    ["social", 8, "Info", ["internet"], "Social Media", "社交媒体"],
    // AI
    ["llm", 9, "Info", ["ml", "semis", "cloud"], "Large Language Model", "大型语言模型", { trig: true }],
    ["ai_medicine", 9, "Med", ["llm"], "AI-designed Medicines", "AI 设计的药物", { fx: { health: 0.1 } }],
    ["autonomous", 9, "Nav", ["llm", "robotics"], "Autonomous Vehicles", "自动驾驶"],
    ["gp_robots", 9, "Tool", ["robotics", "llm"], "General-purpose Robots", "通用机器人"],
    ["quantum", 9, "Info", ["semis"], "Quantum Computing", "量子计算", { fx: { research: 0.15 } }],
    ["fusion", 9, "Enr", ["nuclear_power"], "Fusion Power", "核聚变发电", { fx: { ecoT: 2 } }],
    ["bci", 9, "Med", ["llm", "genome"], "Brain–Computer Interface", "脑机接口"],
    ["longevity", 9, "Med", ["gene_edit", "llm"], "Longevity Therapies", "长寿疗法", { fx: { health: 0.1 } }],
    // Frontier: speculative technologies, researched only in Endless mode
    ["agi", 9, "Info", ["llm", "quantum"], "Artificial General Intelligence", "通用人工智能", { frontier: true, fx: { research: 0.2 } }],
    ["nanofab", 9, "Tool", ["gp_robots"], "Molecular Nanofabrication", "分子纳米制造", { frontier: true }],
    ["fusion_grid", 9, "Enr", ["fusion"], "Fusion Grid", "聚变电网", { frontier: true, fx: { ecoT: 2 } }],
    ["carbon_capture", 9, "Enr", ["fusion"], "Atmospheric Carbon Capture", "大气碳捕集", { frontier: true, fx: { stormRisk: -0.2, droughtRisk: -0.1, ecoT: 3 } }],
    ["vertical_farms", 9, "Agr", ["gp_robots", "solar"], "Automated Vertical Farms", "自动化垂直农场", { frontier: true, fx: { food: 0.1, K: 0.1 } }],
    ["synthetic_bio", 9, "Med", ["gene_edit", "ai_medicine"], "Synthetic Biology", "合成生物学", { frontier: true, fx: { health: 0.05 } }],
    ["ageless", 9, "Med", ["longevity", "synthetic_bio"], "Ageless Medicine", "抗衰老医学", { frontier: true, fx: { health: 0.1 } }],
    ["rewilding", 9, "Agr", ["vertical_farms", "carbon_capture"], "Planetary Rewilding", "全球再野化", { frontier: true, fx: { floodRisk: -0.2, droughtRisk: -0.2, landslideRisk: -0.2, fireRisk: -0.2, ecoT: 3 } }],
    ["mind_upload", 9, "Med", ["bci", "agi"], "Mind Uploading", "意识上传", { frontier: true }],
    ["space_elevator", 9, "Con", ["nanofab"], "Space Elevator", "太空电梯", { frontier: true }],
    ["lunar_industry", 9, "Tool", ["space_elevator", "gp_robots"], "Lunar Industry", "月球工业", { frontier: true, fx: { prospT: 0.3 } }],
    ["orbital_habitats", 9, "Con", ["space_elevator", "fusion_grid"], "Orbital Habitats", "轨道栖居地", { frontier: true, fx: { K: 0.2, spaceCol: true } }],
    ["mars_colony", 9, "Nav", ["orbital_habitats"], "Mars Colony", "火星殖民地", { frontier: true, fx: { K: 0.1, spaceCol: true } }],
    ["fusion_drive", 9, "Nav", ["fusion_grid", "lunar_industry"], "Fusion Drive", "聚变推进", { frontier: true }],
    ["terraforming", 9, "Enr", ["mars_colony", "carbon_capture"], "Terraforming", "行星地球化改造", { frontier: true, fx: { K: 0.2 } }],
    ["interstellar", 9, "Nav", ["fusion_drive", "agi"], "Interstellar Probe", "星际探测器", { frontier: true }]
  ];
  H.TECHS = {};
  H.TECH_LIST = [];
  T.forEach(function (r) {
    const x = r[6] || {};
    const t = { id: r[0], era: r[1], br: r[2], req: r[3], n: L(r[4], r[5]), trig: !!x.trig, early: !!x.early, start: !!x.start, frontier: !!x.frontier, res: x.res || null, fx: x.fx || null };
    H.TECHS[t.id] = t; H.TECH_LIST.push(t);
  });

  // ---------------------------------------------------------------- Economy milestones
  H.ECON = {
    self: { p: 100, n: L("Self-sufficiency", "自给自足") },
    barter: { p: 150, n: L("Barter", "物物交换") },
    surplus: { p: 100, n: L("Agricultural Surplus", "农业剩余") },
    workshops: { p: 80, n: L("Small Workshops", "小作坊") },
    currency: { p: 200, n: L("Currency", "货币") },
    trade_routes: { p: 150, n: L("Long-distance Trade Routes", "长途贸易路线") },
    guilds: { p: 120, n: L("Guilds & Chartered Markets", "行会与特许市场") },
    banking: { p: 300, n: L("Banking", "银行业") },
    factories: { p: 100, n: L("Small Factories", "小工厂") },
    colonization: { p: 400, n: L("Overseas Colonization", "海外殖民") },
    trade_network: { p: 400, n: L("Overseas Trade Network", "海外贸易网络") },
    exchange: { p: 400, n: L("Stock & Commodity Exchange", "证券与商品交易所") },
    central_bank: { p: 250, n: L("Central Bank", "中央银行") },
    mass_prod: { p: 400, n: L("Assembly-line Production", "流水线大生产") },
    welfare_econ: { p: 250, n: L("Welfare & Consumer Economy", "福利与消费经济") },
    digital: { p: 350, n: L("Digital Economy", "数字经济") },
    automation: { p: 500, n: L("Unmanned Automated Production", "无人自动化生产") }
  };

  // ---------------------------------------------------------------- Institutions
  H.INST = {
    leadership: { p: 50, n: L("Recognized Leadership", "公认的领导") },
    customary_law: { p: 80, n: L("Customary Law & Elders' Courts", "习惯法与长老裁判") },
    chieftaincy: { p: 80, n: L("Hereditary Chieftaincy", "世袭酋长制") },
    priesthood: { p: 100, n: L("Organized Priesthood", "有组织的祭司阶层") },
    written_law: { p: 150, n: L("Written Law Code", "成文法典") },
    bureaucracy: { p: 200, n: L("Professional Bureaucracy", "职业官僚体系") },
    standing_army: { p: 120, n: L("Standing Army", "常备军") },
    citizenship: { p: 150, n: L("Citizenship", "公民身份") },
    census: { p: 150, n: L("Taxation & Census", "税收与户籍") },
    exams: { p: 200, n: L("Merit Examinations", "科举考试") },
    charters: { p: 200, n: L("Chartered Rights", "特许权利") },
    parliament: { p: 250, n: L("Representative Assembly", "代议会议") },
    consulates: { p: 150, n: L("Commercial Treaties & Consulates", "商约与领事馆") },
    constitution: { p: 300, n: L("Written Constitution", "成文宪法") },
    courts: { p: 300, n: L("Independent Courts", "独立法院") },
    suffrage: { p: 300, n: L("Universal Suffrage", "普选权") },
    welfare: { p: 300, n: L("Social Insurance", "社会保险") },
    intl_treaties: { p: 400, n: L("International Treaties", "国际条约与组织") },
    egov: { p: 400, n: L("E-government & Digital Identity", "电子政务与数字身份") },
    ai_admin: { p: 500, n: L("AI-assisted Administration", "AI 辅助行政") }
  };

  // ---------------------------------------------------------------- Political systems
  // m: modifiers. stabT = stability per turn, research, mil, prospT
  H.SYSTEMS = {
    kin_band: { era: 0, n: L("Kin Band", "血缘群队"), m: {}, s: L("High cohesion while small", "人少时凝聚力极强") },
    egalitarian: { era: 0, n: L("Egalitarian Assembly", "平等议事会"), m: { stabT: 0.5, mil: -0.1 }, s: L("Consensus, slow to act", "共识决策，行动迟缓") },
    tribal_council: { era: 1, n: L("Tribal Council", "部落议会"), m: { stabT: 0.5 }, s: L("Alliances, weak centre", "善于结盟，中央薄弱") },
    chiefdom: { era: 1, n: L("Chiefdom", "酋邦"), m: { mil: 0.1 }, s: L("Redistribution, succession crises", "再分配，继承危机") },
    theo_chiefdom: { era: 1, n: L("Theocratic Chiefdom", "神权酋邦"), m: { stabT: 1, research: -0.05 }, s: L("Monuments, knowledge tied to faith", "纪念建筑，知识依附信仰") },
    city_state: { era: 2, n: L("City-State", "城邦"), m: { research: 0.1, mil: -0.05 }, s: L("Trade and learning, small", "贸易与学问，规模小") },
    early_monarchy: { era: 2, n: L("Early Monarchy", "早期君主制"), m: { mil: 0.15 }, s: L("Efficient, succession crises", "高效，继承危机") },
    theocracy: { era: 2, n: L("Theocracy", "神权政体"), m: { stabT: 1, research: -0.05 }, s: L("Stable, resists change", "稳定，抗拒变革") },
    early_empire: { era: 2, n: L("Early Empire", "早期帝国"), m: { mil: 0.25, stabT: -0.5 }, s: L("Scale and armies, overstretch", "规模与军队，过度扩张") },
    khanate: { era: 2, n: L("Nomadic Khanate", "游牧汗国"), m: { mil: 0.4, stabT: -0.5 }, s: L("Fearsome cavalry, fragile", "骑兵可怕，结构脆弱") },
    republic: { era: 3, n: L("Republic", "共和国"), m: { research: 0.05, stabT: 0.5, prospT: 0.005 }, s: L("Prosperous, factional", "繁荣，派系纷争") },
    direct_democracy: { era: 3, n: L("Direct Democracy", "直接民主"), m: { research: 0.15, stabT: -0.5 }, s: L("Brilliant, volatile", "才智横溢，动荡不定") },
    oligarchy: { era: 3, n: L("Oligarchy", "寡头政体"), m: { prospT: 0.01, stabT: -0.5 }, s: L("Rich elites, unrest", "精英富有，民间不满") },
    tyranny: { era: 3, n: L("Tyranny", "僭主政治"), m: { research: 0.05, stabT: -1 }, s: L("Fast decisions, coups", "决策迅速，政变频仍") },
    bureau_empire: { era: 3, n: L("Bureaucratic Empire", "官僚帝国"), m: { mil: 0.15, stabT: 0.5 }, s: L("Long-lasting, stagnant", "长久，停滞") },
    confederation: { era: 3, n: L("Confederation", "邦联"), m: { stabT: 0.5, mil: -0.1 }, s: L("Local autonomy, secession", "地方自治，分离风险") },
    feudal: { era: 4, n: L("Feudal Monarchy", "封建君主制"), m: { mil: 0.2, stabT: -0.3 }, s: L("Knights, private wars", "骑士，私战") },
    divine_right: { era: 4, n: L("Divine-right Monarchy", "君权神授君主制"), m: { stabT: 0.8 }, s: L("Stable until the Reformation", "宗教改革前很稳定") },
    ecclesiastical: { era: 4, n: L("Ecclesiastical State", "教权国家"), m: { stabT: 1.2, research: -0.15 }, s: L("Very stable, closed", "极稳定，封闭") },
    merchant_republic: { era: 4, n: L("Merchant Republic", "商人共和国"), m: { prospT: 0.01, mil: -0.1, research: 0.05 }, s: L("Wealth and banking, small army", "财富与银行，军队弱小") },
    absolute: { era: 5, n: L("Absolute Monarchy", "绝对君主制"), m: { mil: 0.1 }, s: L("Efficient, revolution risk", "高效，有革命风险") },
    constitutional: { era: 5, n: L("Constitutional Monarchy", "君主立宪制"), m: { stabT: 1, prospT: 0.005 }, s: L("Stable, slow reform", "稳定，改革缓慢") },
    parliamentary: { era: 5, n: L("Parliamentary Republic", "议会共和制"), m: { stabT: 0.5, research: 0.1 }, s: L("Debate, coalition crises", "辩论，联合政府危机") },
    federal: { era: 5, n: L("Federal Republic", "联邦共和制"), m: { stabT: 0.3, research: 0.05 }, s: L("Scale with autonomy", "规模与自治兼得") },
    liberal_democracy: { era: 6, n: L("Liberal Democracy", "自由民主制"), m: { research: 0.2, stabT: -0.3, prospT: 0.005 }, s: L("Innovative, polarized", "创新，两极分化") },
    socialist: { era: 6, n: L("Socialist State", "社会主义国家"), m: { research: -0.1, stabT: 0.3 }, s: L("Planning, stagnation", "计划，停滞") },
    junta: { era: 6, n: L("Military Junta", "军政府"), m: { mil: 0.4, stabT: -1 }, s: L("Strong army, isolation", "军力强，孤立") },
    ultranationalist: { era: 6, n: L("Ultranationalist State", "极端民族主义国家"), m: { mil: 0.5, stabT: -0.5 }, s: L("Mobilization, war risk", "高度动员，战争风险") },
    colonial_empire: { era: 6, n: L("Colonial Empire", "殖民帝国"), m: { prospT: 0.01, stabT: -0.5 }, s: L("Wealth, independence wars", "财富，独立战争") },
    social_democracy: { era: 6, n: L("Social Democracy", "社会民主制"), m: { stabT: 1.2, research: 0.05, prospT: -0.003 }, s: L("Stable, higher taxes", "稳定，高税收") },
    developmental: { era: 7, n: L("One-party Developmental State", "一党发展型国家"), m: { research: 0.15, stabT: 0.3 }, s: L("Fast growth, less freedom", "高速增长，自由较少") },
    supranational: { era: 7, n: L("Supranational Union Member", "超国家联盟成员"), m: { prospT: 0.01, stabT: 0.3 }, s: L("Peace, sovereignty debates", "和平，主权之争") },
    digital_democracy: { era: 8, n: L("Digital Democracy", "数字民主"), m: { research: 0.15 }, s: L("Participation, misinformation", "广泛参与，虚假信息") },
    technocracy: { era: 8, n: L("Technocracy", "技术官僚统治"), m: { research: 0.3, stabT: -0.3 }, s: L("Research, legitimacy", "研究，合法性问题") },
    surveillance: { era: 8, n: L("Surveillance State", "监控国家"), m: { stabT: 1, research: -0.2 }, s: L("Control, dissent", "控制，异见") },
    ai_governance: { era: 9, n: L("AI-assisted Governance", "AI 辅助治理"), m: { research: 0.3, stabT: 0.5 }, s: L("Powerful, accountability", "强大，问责难题") },
    interplanetary_federation: { era: 9, n: L("Interplanetary Federation", "星际联邦"), m: { stabT: 0.5, prospT: 0.01, research: 0.1 }, s: L("Equal worlds, slow decisions", "各世界平等，决策缓慢") },
    charter_company: { era: 9, n: L("Charter Company Directorate", "特许公司董事会"), m: { prospT: 0.03, stabT: -0.5 }, s: L("Rich outposts, restless workers", "前哨富裕，工人不安") },
    habitat_technocracy: { era: 9, n: L("Habitat Technocracy", "栖居地技术官僚制"), m: { research: 0.3, stabT: 1 }, s: L("Life support first, dissent is dangerous", "生命维持至上，异见危险") },
    planetary_union: { era: 9, n: L("Planetary Union", "行星联盟"), m: { stabT: 0.8, prospT: 0.01, research: 0.1 }, s: L("One home world, one voice", "一个母星，一个声音") },
    generation_council: { era: 9, n: L("Generation-ship Council", "世代飞船议会"), m: { stabT: 1 }, s: L("Order kept across centuries", "跨越数百年的秩序") }
  };

  // ---------------------------------------------------------------- Ideas: folk beliefs, philosophies, ideologies
  // c: condition to appear; m: modifiers {stabT, research, mil, prospT, ecoT, zealT}; z: one-time zeal; stab: one-time; br: branch boosts
  const has = (s, id) => s.techs.includes(id);
  const tag = (s, id) => !!s.tags[id];
  const idea = (s, id) => s.ideas.includes(id);
  const sys = (s, list) => list.includes(s.system);
  H.IDEAS = {
    animism: { era: 0, folk: true, n: L("Animism", "万物有灵"), m: { stabT: 0.3, ecoT: 0.2 }, lean: "pantheism" },
    totemism: { era: 0, folk: true, n: L("Totemism", "图腾崇拜"), m: { mil: 0.03 }, lean: "polytheism", c: s => tag(s, "hunter") || tag(s, "wanderers") },
    shamanism: { era: 0, folk: true, n: L("Shamanism", "萨满信仰"), m: { stabT: 0.3 }, br: { Med: 1.1 }, lean: "polytheism" },
    ancestor: { era: 0, folk: true, n: L("Ancestor Veneration", "祖先崇拜"), m: { stabT: 0.5 }, lean: "nontheistic" },
    fire_cult: { era: 0, folk: true, n: L("Fire Cult", "火之崇拜"), m: { stabT: 0.5 }, lean: "monotheism" },
    fertility: { era: 1, folk: true, n: L("Earth-Mother Cult", "大地母亲崇拜"), m: { stabT: 0.3, growth: 0.05 }, lean: "polytheism", c: s => has(s, "agriculture") },
    divine_kingship: { era: 2, n: L("Divine Kingship", "神圣王权"), stab: 3, m: { stabT: 0.3 }, c: s => s.religion && sys(s, ["early_monarchy", "early_empire", "theocracy", "chiefdom", "theo_chiefdom"]) },
    astrology: { era: 2, n: L("Astrology", "占星术"), br: { Know: 1.05 }, c: s => has(s, "astronomy") },
    natural_phil: { era: 3, n: L("Natural Philosophy", "自然哲学"), br: { Know: 1.2 }, c: s => has(s, "writing") && (tag(s, "academies") || s.flags.philosopher) },
    platonism: { era: 3, n: L("Platonism", "柏拉图主义"), br: { Know: 1.1 }, c: s => idea(s, "natural_phil") },
    aristotelianism: { era: 3, n: L("Aristotelianism", "亚里士多德主义"), br: { Know: 1.15, Med: 1.05 }, c: s => idea(s, "natural_phil") },
    stoicism: { era: 3, n: L("Stoicism", "斯多葛主义"), m: { stabT: 0.5, zealT: -1 }, c: s => idea(s, "natural_phil") },
    epicureanism: { era: 3, n: L("Epicureanism", "伊壁鸠鲁主义"), m: { stabT: 0.3, zealT: -1 }, br: { Know: 1.05 }, c: s => idea(s, "natural_phil") },
    sophism: { era: 3, n: L("Sophism & Rhetoric", "智者学派与修辞术"), m: { stabT: -0.3, research: 0.05 }, c: s => sys(s, ["republic", "direct_democracy", "city_state"]) },
    confucianism: { era: 3, n: L("Confucianism", "儒家"), m: { stabT: 1, zealT: -1 }, c: s => has(s, "writing") && (s.inst.bureaucracy || s.inst.exams) },
    daoism: { era: 3, n: L("Philosophical Daoism", "道家哲学"), m: { stabT: 0.3, zealT: -1 }, br: { Med: 1.1 }, c: s => idea(s, "natural_phil") || (s.religion && s.religion.type === "pantheism") },
    legalism: { era: 3, n: L("Legalism", "法家"), m: { stabT: -0.5 }, inst: "census", c: s => s.inst.written_law && sys(s, ["early_monarchy", "early_empire", "bureau_empire", "tyranny"]) },
    mohism: { era: 3, n: L("Mohism", "墨家"), br: { Con: 1.15 }, m: { stabT: 0.3 }, c: s => has(s, "writing") && (s.counters.wars || 0) >= 2 },
    divine_right: { era: 4, n: L("Divine Right of Kings", "君权神授说"), z: 10, m: { stabT: 0.3 }, c: s => !!s.religion && H.Cond.monarchy(s) },
    scholasticism: { era: 4, n: L("Scholasticism", "经院哲学"), br: { Know: 1.1 }, c: s => tag(s, "scholastics") && idea(s, "aristotelianism") },
    chivalry: { era: 4, n: L("Chivalry", "骑士精神"), m: { mil: 0.08 }, c: s => s.system === "feudal" },
    neo_confucianism: { era: 4, n: L("Neo-Confucianism", "理学"), m: { stabT: 0.5 }, c: s => idea(s, "confucianism") && (has(s, "woodblock") || has(s, "printing")) },
    humanism: { era: 4, n: L("Renaissance Humanism", "文艺复兴人文主义"), z: -10, br: { Know: 1.2 }, c: s => has(s, "printing") },
    empiricism: { era: 5, n: L("Empiricism", "经验主义"), m: { zealT: -1 }, br: { Know: 1.15, Med: 1.1 }, c: s => has(s, "sci_method") },
    rationalism: { era: 5, n: L("Rationalism", "理性主义"), m: { zealT: -1 }, br: { Know: 1.15 }, c: s => has(s, "sci_method") && has(s, "calculus") },
    social_contract: { era: 5, n: L("Social Contract Theory", "社会契约论"), m: { stabT: -0.3 }, c: s => has(s, "printing") && !!s.inst.parliament },
    liberalism: { era: 5, n: L("Classical Liberalism", "古典自由主义"), m: { prospT: 0.01, zealT: -1 }, c: s => idea(s, "social_contract") && (s.econ.includes("exchange") || s.econ.includes("banking")) },
    republicanism: { era: 5, n: L("Republicanism", "共和主义"), m: { stabT: -0.3 }, c: s => idea(s, "social_contract") },
    mercantilism: { era: 5, n: L("Mercantilism", "重商主义"), m: { prospT: 0.01 }, c: s => s.econ.includes("colonization") || s.econ.includes("trade_network") },
    deism: { era: 5, n: L("Deism", "自然神论"), z: -10, m: { zealT: -1 }, c: s => has(s, "sci_method") && s.flags.reformation },
    secularism: { era: 5, n: L("Secularism", "世俗主义"), z: -20, m: { zealT: -3 }, c: s => s.flags.reformation || tag(s, "tolerant") },
    conservatism: { era: 5, n: L("Conservatism", "保守主义"), m: { stabT: 0.5, research: -0.03 }, c: s => tag(s, "revolutionary") || (s.counters.revolutions || 0) > 0 },
    laissez_faire: { era: 6, n: L("Laissez-faire Capitalism", "自由放任资本主义"), m: { prospT: 0.015, stabT: -0.3, ecoT: -1 }, c: s => s.econ.includes("factories") && s.econ.includes("exchange") },
    nationalism: { era: 6, n: L("Nationalism", "民族主义"), z: 5, m: { stabT: 0.3, mil: 0.1 }, c: s => has(s, "printing") && tag(s, "mass_school") },
    utopian_socialism: { era: 6, n: L("Utopian Socialism", "空想社会主义"), m: { stabT: 0.2 }, c: s => s.econ.includes("factories") },
    marxism: { era: 6, n: L("Marxism", "马克思主义"), m: { stabT: -0.5 }, c: s => idea(s, "utopian_socialism") && (s.flags.depression || tag(s, "laissez")) },
    anarchism: { era: 6, n: L("Anarchism", "无政府主义"), m: { stabT: -0.5 }, c: s => idea(s, "utopian_socialism") && idea(s, "liberalism") },
    utilitarianism: { era: 6, n: L("Utilitarianism", "功利主义"), m: { health: 0.03 }, c: s => idea(s, "empiricism") },
    abolitionism: { era: 5, n: L("Abolitionism", "废奴主义"), m: { stabT: 0.3 }, c: s => tag(s, "slave_economy") && (idea(s, "humanism") || idea(s, "empiricism")), special: "abolish" },
    romanticism: { era: 6, n: L("Romanticism", "浪漫主义"), m: { stabT: 0.3 }, c: s => s.econ.includes("factories") },
    feminism: { era: 6, n: L("First-wave Feminism", "第一波女性主义"), inst: "suffrage", m: { fert: -0.5 }, c: s => tag(s, "mass_school") && idea(s, "liberalism") },
    imperialism: { era: 6, n: L("Imperialism", "帝国主义"), m: { prospT: 0.01, mil: 0.1 }, c: s => tag(s, "colonial") && idea(s, "nationalism") },
    social_darwinism: { era: 6, n: L("Social Darwinism", "社会达尔文主义"), m: { mil: 0.1, stabT: -0.5 }, c: s => idea(s, "imperialism") },
    fascism: { era: 6, n: L("Fascism", "法西斯主义"), z: 10, m: { mil: 0.2, stabT: -1 }, c: s => idea(s, "nationalism") && (s.flags.depression || s.flags.defeated) },
    social_dem: { era: 6, n: L("Social Democracy", "社会民主主义"), m: { stabT: 1 }, c: s => idea(s, "utopian_socialism") && s.inst.parliament && tag(s, "unions") },
    keynesianism: { era: 7, n: L("Keynesianism", "凯恩斯主义"), m: { prospFloor: 0.1 }, c: s => s.flags.depression },
    existentialism: { era: 7, n: L("Existentialism", "存在主义"), z: -5, c: s => (s.counters.greatWars || 0) > 0 },
    anticolonial: { era: 6, n: L("Anti-colonialism", "反殖民主义"), m: { stabT: -0.3 }, c: s => tag(s, "colonial") },
    civil_rights: { era: 7, n: L("Civil Rights Movement", "民权运动"), stab: -5, m: { stabT: 0.8 }, c: s => sys(s, ["liberal_democracy", "parliamentary", "federal", "social_democracy"]) },
    environmentalism: { era: 7, n: L("Environmentalism", "环保主义"), m: { ecoT: 1, prospT: -0.003, disaster: -0.1 }, c: s => (s.counters.pollution || 0) > 0 || s.eco < 50 },
    pacifism: { era: 7, n: L("Pacifism & Anti-nuclear Movement", "和平主义与反核运动"), m: { stabT: -0.2 }, c: s => s.flags.nukesExist },
    neoliberalism: { era: 7, n: L("Neoliberalism", "新自由主义"), m: { prospT: 0.01, stabT: -0.3 }, c: s => s.flags.oilShock },
    globalism: { era: 8, n: L("Globalism", "全球主义"), m: { prospT: 0.015, stabT: -0.3 }, c: s => has(s, "internet") },
    populism: { era: 8, n: L("Populism", "民粹主义"), z: 5, m: { stabT: -0.8 }, c: s => has(s, "social") },
    techno_opt: { era: 8, n: L("Techno-optimism", "技术乐观主义"), m: { research: 0.1 }, c: s => has(s, "internet") },
    open_source: { era: 8, n: L("Open-source Movement", "开源运动"), br: { Info: 1.2 }, c: s => has(s, "internet") },
    privacy_movement: { era: 8, n: L("Digital Privacy Movement", "数字隐私运动"), m: { stabT: 0.3, prospT: -0.003 }, c: s => s.flags.dataChoice },
    ai_safety: { era: 8, n: L("AI Safety & Ethics", "AI 安全与伦理"), m: { stabT: 0.3 }, c: s => has(s, "ml") },
    transhumanism: { era: 9, n: L("Transhumanism", "超人类主义"), m: { health: 0.05 }, c: s => has(s, "gene_edit") && has(s, "llm") },
    post_work: { era: 9, n: L("Post-work Philosophy", "后工作哲学"), m: { stabT: 0.3 }, c: s => s.econ.includes("automation") }
  };

  // ---------------------------------------------------------------- Religion types
  H.REL_TYPES = {
    monotheism: { n: L("Monotheism", "一神教"), icon: "D12", z0: 20, drift: 5, d: L("One god, one universal truth. The strongest faith and the strongest zeal.", "唯一的神，唯一的普世真理。信仰最坚定，狂热也最强。"), m: { stabT: 1 } },
    polytheism: { n: L("Polytheism", "多神教"), icon: "D13", z0: 20, drift: 0, d: L("Many gods, each with a domain. Tolerant, and happy to adopt foreign gods.", "众多神祇，各司其职。宽容，乐于接纳外来的神。"), m: { stabT: 0.6 }, br: { Know: 1.05 } },
    pantheism: { n: L("Pantheism", "泛神教"), icon: "D14", z0: 15, drift: 0, d: L("The divine is everything; rivers, forests and mountains are sacred.", "神性即万物，河流、森林与山岳皆为神圣。"), m: { stabT: 0.3, ecoT: 1 }, br: { Med: 1.1, Agr: 1.05 } },
    nontheistic: { n: L("Non-theistic", "无神教"), icon: "D15", z0: 10, drift: 0, d: L("No gods; an ethical and philosophical path to a good life.", "没有神祇，以伦理与哲思通往美好人生。"), m: { stabT: 0.3 }, br: { Know: 1.15 } }
  };

  H.ZEAL_LEVELS = [
    { min: 0, n: L("Calm", "平和") }, { min: 40, n: L("Devout", "虔诚") }, { min: 60, n: L("Fervent", "炽热") }, { min: 80, n: L("Zealous", "狂热") }
  ];
  H.ECO_LEVELS = [
    { min: 80, n: L("Thriving", "繁茂") }, { min: 60, n: L("Stable", "稳定") }, { min: 40, n: L("Strained", "承压") }, { min: 20, n: L("Degraded", "退化") }, { min: 0, n: L("Collapsing", "崩溃") }
  ];
  H.RELATIONS = [
    { n: L("Irreconcilable", "势不两立"), icon: "D11" }, { n: L("Competitive", "竞争"), icon: "D10" }, { n: L("Neutral", "中立"), icon: "D09" }, { n: L("Cooperative", "合作"), icon: "D08" }
  ];
})();
