# Humanitas Image List and Generation Prompts · 图像清单与生成提示词

Nov 28, 2026 · @Kevin

## How to use · 使用说明

The game needs **147 images** in three priorities: **P1, 45 images**, required for the prototype; P2, 68 images, needed for release; P3, 34 images, nice to have. (Originally 133; the 13 space exploration images K01–K13 and I22 *A proof at last* were added later.) Every prompt is a complete English sentence and is used directly as the Canva generation instruction.

游戏一共需要 **147 张图**，分三级优先：**P1 共 45 张**，做原型时必须有；P2 共 68 张，正式版需要；P3 共 34 张，锦上添花。（原 133 张，后来新增 K01–K13 太空探索 13 张和 I22 终于得证 1 张。）每条提示词都是完整的英文句子，直接用作 Canva 的生成指令。

**Keeping one style**  
**画风统一的做法**

1.  Use Canva's AI image generation (generate-image), one image per prompt, and put the Canva media id of the reference image into the image references (imageReferences).  
    用 Canva 的 AI 生图（generate-image），每条提示词单独生成一张，并把参照图的 Canva media id 填进参照图（imageReferences）。

2.  Scene images borrow only the style of the reference, written as: Match only the painterly style, brushwork and palette of the reference image; the scene is completely different. Only when the same composition is required (the B banners) write Keep exactly the same viewpoint and composition.  
    场景图只借参照图的画风，写法：Match only the painterly style, brushwork and palette of the reference image; the scene is completely different.。只有要求同一构图时（B 组横幅），才写 Keep exactly the same viewpoint and composition。

3.  Every prompt states its own time of day and weather; otherwise Canva copies the lighting of the reference image.  
    每张都写明自己的时间和天气，否则 Canva 会照搬参照图的光线。

4.  No more than 6–7 images per batch; when “credit usage is cooling down” appears, wait about 5 minutes before continuing.  
    每批不超过 6–7 张；出现 “credit usage is cooling down” 时，等约 5 分钟再继续。

Scene style note (a short version is already at the end of every scene prompt; add it at the start of a prompt when needed):

场景画风说明（每条场景提示词末尾已含简短版；需要时可加在提示词最前面）：

Use this house style: painterly digital illustration with visible textured brushwork, like a museum diorama painting; cinematic composition; soft atmospheric light; people small and seen from a distance with no recognizable faces; historically plausible but fictional, so no real flags, coats of arms or religious symbols; absolutely no text, letters, numbers, logos or watermarks.

Icon style note (every D icon starts with this paragraph, followed by its own motif; generate on white, then remove the background):

图标画风说明（D 组全部用这段开头，再接各自的图案；白底生成，之后去背景）：

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: … Plain white background, no text or letters. Square 1:1.

**Era palettes** (era-related prompts already include their palette)  
**时代色调**（时代相关的提示词已写入对应色调）

| Era<br>时代 | Palette<br>色调 |
|-----------|------------------------|
| Paleolithic<br>旧石器 | Ochre, charcoal, firelight orange<br>赭石、炭黑、火光橙 |
| Neolithic<br>新石器 | Earthy green, clay brown<br>泥土绿、陶土棕 |
| Bronze Age<br>青铜 | Warm gold, sun-baked sand<br>暖金、晒干的沙色 |
| Classical / Iron Age<br>古典/铁器 | White stone, terracotta, Mediterranean blue<br>白石、赤陶、地中海蓝 |
| Medieval<br>中世纪 | Deep blue, crimson, gold-leaf accents<br>深蓝、绯红、金箔点缀 |
| Enlightenment<br>启蒙 | Candlelight amber, cream<br>烛光琥珀、奶油色 |
| Industrial<br>工业 | Soot grey, rust, furnace amber<br>煤烟灰、铁锈、炉火琥珀 |
| Atomic<br>原子能 | Mid-century teal and orange<br>世纪中叶的青绿与橙 |
| Information<br>信息 | Night blue, electric cyan<br>夜蓝、电光青 |
| AI | Soft white, pale cyan, dawn gold<br>柔白、浅青、晨光金 |

**Sizes and names**  
**尺寸与命名**

- Scene images: landscape 3:2 (Canva LANDSCAPE_3_2). Cards and icons: square 1:1 (1024×1024). Key art and menu background: portrait 2:3 (1024×1536).  
  场景图：横版 3:2（Canva 的 LANDSCAPE_3_2）。卡片和图标：方形 1:1（1024×1024）。主视觉和菜单背景：竖版 2:3（1024×1536）。

- Name files by item code, e.g. B03_bronze.png, G05_eruption.png, so they match the design document.  
  文件名用条目编号，例如 B03_bronze.png、G05_eruption.png，方便和设计文档对照。

**Notes**  
**注意事项**

- If an image contains text, generate it again; the game name and other text are overlaid in the app, never painted into the image.  
  图里出现文字就重新生成；游戏名等文字在应用里叠加，不画进图里。

- All religions are fictional, and the prompts forbid real religious symbols; if a result looks like a real symbol, generate it again.  
  宗教一律虚构，提示词已要求不出现任何真实宗教符号；如果生成结果像真实符号，请重来。

- Disasters, epidemics, wars and nuclear events show only the scene and mood, never casualties, to meet app store ratings.  
  灾难、疫病、战争和核事件只表现场面和气氛，不画伤亡细节，符合应用商店的分级要求。

- The disaster and conflict images of groups G and H are “generic” and shared across eras; era variants can be made later if needed.  
  G 组和 H 组的灾害、冲突图是“通用版”，多个时代共用；以后需要时再按时代做变体。

## Changes during generation (as of 2026-11-30) · 生成过程中的更动（截至 2026-11-30）

When the images were actually generated in Canva, the items below differed from the original list; this table and the updated prompts in each item take precedence.

实际用 Canva 生成时，下列条目和本清单原文不同；以这里和各条目里已更新的提示词为准。

| Item<br>条目 | Change<br>更动 |
|--------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Tool<br>工具 | Switched to Canva generate-image; reference images are given directly as Canva media ids (see the handoff file); no more than 6–7 images per batch, or a credit cooldown of about 5 minutes starts<br>改用 Canva generate-image；参照图直接填 Canva media id（见交接文件），每批不超过 6–7 张，否则会触发约 5 分钟的额度冷却 |
| Reference wording for scenes<br>场景图参照写法 | Borrow the style only: Match only the painterly style, brushwork and palette of the reference image; the scene is completely different. Every image must state its own time and weather, or it copies the golden sunset of B01<br>只借画风：Match only the painterly style, brushwork and palette of the reference image; the scene is completely different.；每张要写明自己的时间和天气，否则会照搬 B01 的金色夕阳 |
| B01 | Brightened to a golden evening<br>调亮成金色傍晚 |
| B02–B10 | The reference only fixes the viewpoint and terrain (hilltop, old tree on the left, river bend); the era's elements are the subject of the picture<br>参照图只用来定视角和地形（山顶、左边老树、河湾），时代元素写成画面主体 |
| C01–C12 | Each has its own time of day and weather; the C02 delta is now seen at eye level from the bank, with only two or three natural channels<br>每张指定不同时间和天气；C02 三角洲改为岸边平视、只有两三条自然河道 |
| A02 | Only the Paleolithic foreground and the AI city on the horizon, a natural river valley in between, the top third left as sky; the river meanders naturally<br>只画旧石器前景和地平线上的 AI 城市，中间是自然河谷，上方三分之一留天空；河流要自然蜿蜒 |
| A03 | A landscape version (2:1) with the same composition as A02, also cropped to 1024×500 for Google Play<br>与 A02 同构图的横版（2:1），另裁 1024×500 给 Google Play |
| D icons<br>D 组图标 | All changed to the copper medallion style (copper coin, hammered rim, verdigris field), generated on white and then cut out; reference D03<br>全部改为铜奖章风格（铜币、锤打边框、铜绿底），白底生成后再去背景；参照图 D03 |
| D04 Politics<br>D04 政治 | Changed to the front of an Athenian temple<br>改为雅典神殿正面 |
| D09 Neutral<br>D09 中立 | Changed to a balance scale<br>改为天平 |
| D14 Pantheism<br>D14 泛神教 | Changed to mountain, sun, stream and lake joined as one<br>改为山、太阳、溪流和湖连成一体 |
| D16–D27 Climates<br>D16–D27 气候 | Changed to the copper medallion style (prompts updated below)<br>改为铜奖章风格（提示词已在下方更新） |
| D28、G20、G21、I21 | Four images added for the new Ecology parameter<br>因新增生态参数而加入的四张 |
| F07 | Changed to an 18th-century beam engine at a mine<br>改为 18 世纪矿场摇梁蒸汽机 |
| F08 | Only a mushroom cloud on a desert horizon<br>只画沙漠地平线上的蘑菇云 |
| K01–K13 | Space exploration events, added later; prompts in group K at the end<br>太空探索事件图，后来新增；提示词见文末 K 组 |
| Credit cooldown<br>额度冷却 | At first images can be generated back to back; once credits run out a cooldown starts, about 5 minutes per image at first, then growing to 10, 15 and at most about 30 minutes per image (note)<br>一开始可以连续生成；额度用完后开始有冷却，起初约 5 分钟一张，之后冷却越来越长，变成 10 分钟、15 分钟，最长约半小时一张（备注） |
| Time and weather<br>时间和天气 | The prompts of G11, G13–G15, G18, G19, H01–H13, I01–I21 and J01–J05 now state time and weather (updated in each item)<br>G11、G13–G15、G18、G19、H01–H13、I01–I21、J01–J05 的提示词都补上了时间和天气（已更新在各条目里） |
| Rivers and religion<br>河流与宗教 | H10, I12, I17, I21 and J01–J03 state that rivers bend naturally; H10, I08, I09 and J03 add no crosses, crescents or stars<br>H10、I12、I17、I21、J01–J03 写明河流自然弯曲；H10、I08、I09、J03 加上 no crosses, crescents or stars |
| H11 | Redone: the silo came out as a domed building with a spire; changed to a round concrete hatch flush with the ground<br>重做：发射井画成了带尖顶的圆顶建筑，改为贴地的圆形混凝土井盖 |
| J01 | Reference B10, wording changed to Keep exactly the same viewpoint and composition, keeping the same old tree<br>参照 B10，写法改为 Keep exactly the same viewpoint and composition，保留同一棵老树 |
| J06 | Redone: the river illustration removed, leaving only an elegant frame<br>重做：去掉河流插画，只留典雅外框 |
| J07–J09 | Reference wording changed to borrow texture only: Match only the palette and painterly texture of the reference image; this is a plain background texture, not a scene. (J08 and J09 use J07 as reference and state a different colour)<br>参照写法改为只借质感：Match only the palette and painterly texture of the reference image; this is a plain background texture, not a scene.（J08、J09 参照 J07，并注明颜色不同） |
| I22 | New: A proof at last (a mathematical breakthrough), P3, reference G01 + B05<br>新增：终于得证（数学突破），P3，参照 G01 + B05 |
| K09 | Redone: with B10 as reference, space came out as a cloudy sky; the prompt now states black space; K11 and K13 got the same sentence<br>重做：B10 参照把太空画成了云天，改为写明黑色太空；K11、K13 也加了同一句 |

## Generation order and reference images · 生成顺序与参照图

Generate in the 21 batches below, 1–9 images each. When you hit a limit, stop between batches; finished images are not affected. The first 8 batches are exactly the 45 P1 images, enough for a prototype.

按下面 21 个批次依次生成，每批 1–9 张，碰到限额就停在批次之间，已完成的图不受影响。前 8 批正好是全部 45 张 P1，做完就能拼出原型。

**Make the three “keynote images” first.** They set the look of everything else, so generate them several times and pick the best before moving on:

**三张“定调图”最先做**，它们决定了其余所有图的样子，多生成几次、挑到满意再往下走：

1.  **B01 Paleolithic banner**: the style reference for every scene image, and the composition reference for the ten B banners.  
    **B01 旧石器时代横幅**：所有场景图的画风参照，也是 B 组十张横幅的构图参照。

2.  **D01 Population icon**: the reference for all bronze medallion icons (D01–D15).  
    **D01 人口图标**：所有青铜奖章图标（D01–D15）的参照。

3.  **D16 Tropical rainforest badge**: the reference for the twelve climate badges (D16–D27); make it in the P3 stage.  
    **D16 热带雨林徽章**：十二个气候徽章（D16–D27）的参照，等到 P3 阶段再做。

**Using reference images**: when generating in Canva, put the reference images listed in the table (Canva media ids are in the handoff file humanitas_handoff.md) into the reference field, and start the prompt with Match only the painterly style, brushwork and palette of the reference image; the scene is completely different. When the same composition is required, write Keep exactly the same viewpoint and composition as this reference image. instead.

**参照图的用法**：在 Canva 生成时，把表里列出的参照图（Canva media id 见交接文件 humanitas_handoff.md）填进参照图栏，并在提示词开头加上 Match only the painterly style, brushwork and palette of the reference image; the scene is completely different.。要求同一构图时，改写 Keep exactly the same viewpoint and composition as this reference image.。

| Batch<br>批次 | Contents<br>内容 | Images<br>张数 | Reference images to upload first<br>先上传的参照图 |
|------|--------------------------------------------|----------------|-----------------------------------------------------------------------------------------------|
| 1 | B01 (keynote)<br>B01（定调） | 1 | None<br>无 |
| 2 | D01 (keynote), A01<br>D01（定调）、A01 | 2 | None<br>无 |
| 3 | B02–B10, one after another in order<br>B02–B10，按顺序一张接一张 | 9 | B01 + the previous era banner<br>B01 + 上一张时代横幅 |
| 4 | A02 key art<br>A02 主视觉 | 1 | B01、B10 |
| 5 | C01–C12, first half: C01–C06<br>C01–C12 前半：C01–C06 | 6 | B01 |
| 6    | C07–C12                                    | 6              | B01、C01                                                                                      |
| 7    | D02–D07、D28                               | 7              | D01                                                                                           |
| 8 | E01–E06、G01、G03、G04、G05、G06、G16、G17 | 13 (can be split in two)<br>13（可拆两次） | Group E: B01; group G: B01, plus G01 once the first one is done<br>E 组：B01；G 组：B01，第一张 G01 做好后也一起上传 |
| 9    | A03、A04                                   | 2              | A02                                                                                           |
| 10   | D08–D15                                    | 8              | D01                                                                                           |
| 11 | F01–F09 | 9 | The banner of the matching era: F01→B02, F02→B03, F03 and F04→B04, F05→B05, F06→B06, F07→B07, F08→B08, F09→B09<br>对应时代的横幅：F01→B02、F02→B03、F03 与 F04→B04、F05→B05、F06→B06、F07→B07、F08→B08、F09→B09 |
| 12   | G02、G07、G08、G09、G10、G12、G20、G21     | 8              | G01                                                                                           |
| 13   | G15、G18、G19                              | 3              | G15→B09、G18→B07、G19→B09                                                                     |
| 14 | H01、H02、H03、H06、H07、H08、H10 | 7 | The banner of each matching era (H01→B02, H02→B03, H03→B05, H06→B05, H07→B06, H08→B07, H10→B05)<br>各自对应时代的横幅（H01→B02、H02→B03、H03→B05、H06→B05、H07→B06、H08→B07、H10→B05） |
| 15 | H11–H13 | 3 | B08; once H11 is done it becomes the reference for H12 and H13<br>B08；H11 做好后作为 H12、H13 的参照 |
| 16 | I04–I08、I12、I13、I15、I21、I22 | 10 | G01 (generic style), plus the matching era banner for era-specific images<br>G01（通用画风），带时代感的再加对应横幅 |
| 17 | J01–J06 | 6 | J01→B10 (the same tree), J02→B01, J05→B04, the rest use B01<br>J01→B10（同一棵树）、J02→B01、J05→B04，其余用 B01 |
| 18 | D16 (keynote), D17–D27<br>D16（定调）、D17–D27 | 12 | D16 |
| 19   | G11、G13、G14、H04、H05、H09               | 6              | G01；H04→B03、H05→B04、H09→B09                                                                |
| 20 | I01–I03、I09–I11、I14、I16–I20、J07–J09 | 15 (can be split in two)<br>15（可拆两次） | The banner of the matching era; once J07 is done it becomes the reference for J08 and J09<br>对应时代的横幅；J07 做好后作为 J08、J09 的参照 |
| 21 | K01–K13 | 13 | K01–K03→B08, K04–K08→B09, K09–K13→B10; space scenes state black space<br>K01–K03→B08、K04–K08→B09、K09–K13→B10；太空场景写明黑色太空 |

**Three places where the order matters**  
**不要打乱顺序的三处**

- Group B must be generated from B01 to B10 in order, uploading B01 and the previous image each time, so the river bend and the old tree stay in place.  
  B 组必须从 B01 到 B10 依次生成，每张都上传 B01 和上一张，河湾和老树的位置才不会漂。

- A02, A03 and J01 all use era banners, so wait until group B is complete.  
  A02、A03、J01 都要用到时代横幅，必须等 B 组全部完成。

- If a keynote image is changed midway (e.g. B01 is redone), images that used it as a reference should ideally be redone too, or the style will not match.  
  如果中途改了定调图（比如重做 B01），已经用它当参照的图最好也重做，否则画风会不一致。

## A Brand and splash screens (4 images) · A 品牌与启动画面（4 张）

The core image is “a spark + ripples”: the first fire is the starting point, and the rings of ripples stand for the chain effects of decisions.

核心意象是“火种 + 涟漪”：第一堆火是起点，一圈圈涟漪代表决策的连锁影响。

**A01 App icon** · P1 · 1:1 · App icon, Play Store 512×512  
**A01 应用图标** · P1 · 1:1 · 应用图标、Play 商店 512×512

A minimalist app icon: a single small flame burning at the centre of still dark water, with three concentric ripple rings spreading out from it, the rings turning from warm firelight orange near the flame to cool cyan at the outer edge. Deep navy background, simple bold shapes that stay readable at very small sizes, gentle painterly texture, square format, no text, no letters.

**A02 Key art / splash screen** · P1 · 2:3 portrait · Splash screen, promotional art  
**A02 主视觉 / 启动画面** · P1 · 2:3 竖版 · 启动画面、宣传图

A tall vertical painting. The upper third of the image is open, calm dawn sky with soft clouds, left empty for a title. Below it, a wide natural river flows toward the viewer from the far horizon, meandering freely in big irregular loops and bends like a real wild river seen from a hilltop, with sandbars, uneven banks, side channels and reflections — never straight, never regular. In the foreground at the bottom: a Paleolithic scene at dusk on a grassy riverbank, a small band of early humans around a campfire beneath a broad old tree, firelight glowing. The land between is open, gentle, natural country of meadows, woods and hills, with no towns in between. Far away on the horizon where the river disappears: a cluster of slender white towers wrapped in green gardens with soft cyan light, clearly visible and catching the dawn light. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no text or letters. Portrait 2:3.

**A03 Store feature banner** · P2 · 3:2, later cropped to 1024×500 · Google Play feature graphic  
**A03 商店宣传横幅** · P2 · 3:2，之后裁成 1024×500 · Google Play feature graphic

A wide panoramic version of the key art: on the far left foreground, a broad old tree on a grassy rise with a small band of early humans around a glowing campfire; from there a wide natural river flows away to the right in big irregular lazy bends, with sandbars, reeds and soft uneven banks, through open meadows, woods and gentle hills — no towns, no buildings in between. Far away on the right horizon where the river disappears, a luminous white city of slender towers and gardens, small but clearly visible, catching the dawn light. Keep the upper middle sky calm and open for a title. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Panoramic 2:1.

**A04 Main menu background** · P2 · 2:3 portrait  
**A04 主菜单背景** · P2 · 2:3 竖版

A quiet vertical night scene: a calm river under a sky full of stars, a single small campfire glowing on the near bank and its reflection rippling across the water in concentric rings. The lower half is dark and simple so menu buttons can sit on top of it. Painterly digital illustration with textured brushwork, soft atmospheric light, no people in the foreground, no text or letters. Portrait 2:3.

## B Ten era banners (10 images, all P1, 3:2) · B 十个时代横幅（10 张，全部 P1，3:2）

All ten share one composition: the same river bend seen from the same low hill, with the same old tree always on the left. Seen in sequence they form a time-lapse, shown on the transition screen when a new era begins. Generate B01 first; once you are happy with it, use it in Canva as the composition reference for the other nine.

十张图用同一个构图：从同一座小山丘俯瞰同一个河湾，左边始终有同一棵老树。连着看就是一段延时摄影，在进入新时代的过场画面使用。建议先生成 B01，满意后在 Canva 里把它当作构图参照，再生成后面九张。

**B01 Paleolithic**  
**B01 旧石器时代**

Seen from the top of a low grassy hill: a wide wild river bends from the lower left to the far right horizon, and a lone old broad-crowned tree stands on the hilltop at the left edge of the frame. Untouched wilderness at dusk; on the near riverbank a small band of early hunter-gatherers sits around a campfire beneath the tree; herds of large wild animals graze on the far plain. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no text or letters. Landscape 3:2.

**B02 Neolithic**  
**B02 新石器时代**

The same view from the top of a low hill: a wide river bending from the lower left to the far right, the same lone old tree on the hilltop at the left edge. Now a small village of round mud-and-thatch huts sits by the river, with the first strips of cultivated grain fields, a fenced pen of goats, and smoke rising from a pottery kiln, in early morning light. Palette of earthy greens and clay browns. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no text or letters. Landscape 3:2.

**B03 Bronze Age**  
**B03 青铜时代**

The same view from the top of a low hill: a wide river bending from the lower left to the far right, the same lone old tree on the hilltop at the left edge. On the far bank a mud-brick walled town with a stepped temple platform; straight irrigation canals divide golden fields; boats with square sails on the river; warm late afternoon. Palette of warm gold and sun-baked sand. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no text or letters. Landscape 3:2.

**B04 Classical / Iron Age**  
**B04 古典 / 铁器时代**

The same view from the top of a low hill: a wide river bending from the lower left to the far right, the same lone old tree on the hilltop at the left edge. A stone city with colonnaded public buildings and red-tiled roofs, an arched stone bridge carrying a paved road over the river, an aqueduct striding across the far hills, oared galleys at a stone quay, bright midday. Palette of white stone, terracotta and Mediterranean blue. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no text or letters. Landscape 3:2.

**B05 Medieval**  
**B05 中世纪**

The same view from the top of a low hill: a wide river bending from the lower left to the far right, the same lone old tree on the hilltop at the left edge. A walled town crowded with timber-framed houses, a castle on the opposite hill, a great temple with a tall fictional spire that carries no real religious symbol, a watermill turning on the river, patchwork fields under an overcast sky. Palette of deep blue, crimson and gold-leaf accents. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no text or letters. Landscape 3:2.

**B06 Enlightenment**  
**B06 启蒙时代**

The same view from the top of a low hill: a wide river bending from the lower left to the far right, the same lone old tree on the hilltop at the left edge. A larger elegant town with a domed observatory, stone townhouses with tall windows glowing in the evening, tall three-masted sailing ships moored at a busy riverside quay, warm oil-lamp light. Palette of warm candlelight amber and cream. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no text or letters. Landscape 3:2.

**B07 Industrial**  
**B07 工业时代**

The same view from the top of a low hill: a wide river bending from the lower left to the far right, the same lone old tree on the hilltop at the left edge, now with fewer leaves. Brick factories with tall smokestacks line the river, a steam train crosses an iron railway viaduct, paddle steamers on the water, the sun setting through a haze of smoke. Palette of soot grey, rust and furnace amber. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no text or letters. Landscape 3:2.

**B08 Atomic**  
**B08 原子能时代**

The same view from the top of a low hill: a wide river bending from the lower left to the far right, the same lone old tree on the hilltop at the left edge. A mid-twentieth-century city of concrete and glass high-rises, a highway suspension bridge, cars, the cooling towers of a power station in the distance, a jet contrail across a clear sky. Palette of mid-century teal and orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no brand names, no text or letters. Landscape 3:2.

**B09 Information**  
**B09 信息时代**

The same view from the top of a low hill at night: a wide river bending from the lower left to the far right, the same lone old tree on the hilltop at the left edge. Glass skyscrapers lit from within, streams of light along the bridge like data flowing, satellite dishes on rooftops, the soft glow of a data centre by the river. Palette of night blue with electric cyan glow. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no brand names, no text or letters. Landscape 3:2.

**B10 AI Age**  
**B10 AI 时代**

The same view from the top of a low hill at dawn: a wide river bending from the lower left to the far right, the same lone old tree on the hilltop at the left edge, green and full again. A calm future city of white towers wrapped in hanging gardens, solar canopies, quiet autonomous trams, a clean restored river with wetlands on its banks. Palette of soft white, pale cyan and warm dawn gold. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, fictional details only, no brand names, no text or letters. Landscape 3:2.

## C Twelve starting environments (12 images, all P1, 3:2) · C 十二种起始环境（12 张，全部 P1，3:2）

Shown when the starting environment is drawn. Each shows people at the very beginning: a small band, a fire and a clear source of water. The climate is drawn separately, so the season is mild and no particular climate is stressed.

开局抽到环境时显示。每张都画人类刚开始的样子：一小群人、一堆火、清楚的水源。气候是另外抽的，所以画面季节温和，不强调特定气候。

**C01 E1 River valley floodplain**  
**C01 E1 河谷泛滥平原**

A broad slow river winding through a wide flat valley of rich dark silt and tall grasses, old flood channels and oxbow lakes on both sides, distant low hills. On a gentle rise by the bank, a band of a few dozen early humans with a small campfire. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C02 E2 River delta**  
**C02 E2 河流三角洲**

A vast river delta seen from slightly above: the river splits into dozens of shining channels through reed marshes and green islands before reaching a warm sea on the horizon, flocks of water birds rising. On a dry island a small band of early humans with a campfire and a simple reed shelter. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C03 E3 Mountain valley (springs and streams)**  
**C03 E3 山谷（泉水与溪流）**

A steep green mountain valley with springs bursting from the rock, several clear streams and small waterfalls joining into a creek, grey cliffs streaked with flint, snow on distant peaks. A small band of early humans with a campfire on a grassy ledge under an overhanging rock. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C04 E4 Great lake shore**  
**C04 E4 大湖湖岸**

The shore of an enormous freshwater lake stretching to the horizon like a sea, a river flowing into it through a sandy beach, forested hills behind. A small band of early humans fishing with spears in the shallows and a campfire on the beach. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C05 E5 Estuary**  
**C05 E5 河口湾**

A river mouth opening into the sea: a wide estuary of mudflats, shellfish beds and tidal pools, waves breaking on a sand bar, gulls overhead. A small band of early humans gathering shellfish at low tide, a campfire with a heap of shells beside it. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C06 E6 Desert river corridor**  
**C06 E6 沙漠河廊**

A single great river cutting a narrow ribbon of green palms and reeds through an endless golden desert, sharp edge between green bank and bare sand dunes, a hard blue sky. A small band of early humans with a campfire in the shade at the edge of the green strip. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C07 E7 Rift valley lakes (volcanic highland)**  
**C07 E7 裂谷湖群（火山高地）**

A great rift valley with a chain of blue lakes on its floor, steaming hot springs along the shore, steep escarpments on both sides and a smoking volcano in the distance, herds of animals on the grassland. A small band of early humans with a campfire near a hot spring, shiny black obsidian rocks around them. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C08 E8 Rainforest river basin**  
**C08 E8 雨林河流盆地**

A wide brown river flowing through dense tropical rainforest, giant trees and hanging vines along the banks, mist rising from the canopy after rain. A small band of early humans with a campfire on a sandbank, a simple leaf shelter behind them. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C09 E9 Grassland river**  
**C09 E9 草原河流**

A river meandering across an endless open grassland under a huge sky, wind moving through the grass, a few scattered trees along the water, herds of wild horses and bison-like animals in the distance. A small band of early humans with a campfire by the river, hide tents behind them. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C10 E10 Volcanic island streams**  
**C10 E10 火山岛溪流**

A green volcanic island rising from the ocean, a dark cone at its centre with a thin plume of smoke, clear streams running down lush slopes into a black-sand cove. A small band of early humans with a campfire on the cove, a simple raft pulled up on the sand. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C11 E11 Karst spring plateau**  
**C11 E11 喀斯特泉水高原**

A plateau of limestone towers and rounded karst hills covered in greenery, a turquoise spring welling up into a pool, a river disappearing into a large cave mouth. A small band of early humans with a campfire just inside the cave entrance. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**C12 E12 Glacial meltwater valley**  
**C12 E12 冰川融水谷**

A wide U-shaped valley below a huge glacier, milky turquoise meltwater rivers braided across gravel flats, a glacial lake at the foot of the ice, sparse tundra plants. A small band of early humans in fur clothing with a campfire sheltered behind boulders. Palette of ochre, charcoal and firelight orange with cold blue ice. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

## D Icons (28 images, 1:1, transparent background) · D 图标（28 张，1:1，透明背景）

Parameters, values, relationships and religions share one “bronze medallion” style; climates use a lighter “enamel badge” style. After generation they can be scaled down to 64–128 pixels.

参数、数值、关系、宗教用同一种“青铜奖章”风格，气候用更轻的“珐琅徽章”风格。生成后可缩小到 64–128 像素使用。

### Four parameters (P1) · 四个参数（P1）

**D01 Population**  
**D01 人口**

A round embossed bronze medallion game icon seen straight on: in relief, three human figures of different heights standing side by side. Subtle aged patina, strong contrast, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D02 Technology**  
**D02 科技**

A round embossed bronze medallion game icon seen straight on: in relief, a stone hand-axe whose cutting edge turns into a gear wheel and then into a fine circuit line. Subtle aged patina, strong contrast, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D03 Economy**  
**D03 经济**

A round embossed bronze medallion game icon seen straight on: in relief, a sheaf of grain resting against a small stack of plain coins without any markings. Subtle aged patina, strong contrast, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D04 Politics**  
**D04 政治**

A round embossed bronze medallion game icon seen straight on: in relief, the front of a classical Greek temple in the Athenian style — a triangular pediment on top, a row of fluted columns beneath it, and three wide steps at the base — simple, symmetrical and clearly readable. Subtle aged patina, strong contrast, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

### Three values (P1) · 三个数值（P1）

**D05 Stability**  
**D05 稳定度**

A round embossed bronze medallion game icon seen straight on: in relief, a stone arch with a clearly marked keystone at the top. Subtle aged patina, strong contrast, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D06 Prosperity**  
**D06 繁荣度**

A round embossed bronze medallion game icon seen straight on: in relief, a woven basket overflowing with grain and fruit. Subtle aged patina, strong contrast, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D07 Religious zeal**  
**D07 宗教狂热**

A round embossed bronze medallion game icon seen straight on: in relief, a tall flame rising from a small bowl, its tip flaring sharply upward, with a hint of red enamel in the flame. Subtle aged patina, strong contrast, transparent background, readable at 64 pixels, no text, letters or religious symbols. Square 1:1.

**D28 Ecology** (the fifth parameter, P1)  
**D28 生态**（第五个参数，P1）

A round embossed bronze medallion game icon seen straight on: in relief, a single broad leaf whose veins branch out like a river and its tributaries, with a small sapling growing at the base of the leaf, a hint of green enamel on the leaf. Subtle aged patina, strong contrast, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

### Four rival relationships (P2) · 四种对手关系（P2）

**D08 Cooperative**  
**D08 合作**

A round embossed bronze medallion game icon seen straight on: in relief, two hands firmly clasped in a handshake, with a thin rim of green enamel. Subtle aged patina, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D09 Neutral**  
**D09 中立**

A round embossed bronze medallion game icon seen straight on: in relief, a simple balance scale with two pans hanging perfectly level, with a thin rim of grey enamel. Subtle aged patina, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D10 Competitive**  
**D10 竞争**

A round embossed bronze medallion game icon seen straight on: in relief, two rams standing head to head with horns locked, with a thin rim of amber enamel. Subtle aged patina, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D11 Irreconcilable**  
**D11 势不两立**

A round embossed bronze medallion game icon seen straight on: in relief, two crossed spears over a shield with a deep crack through it, with a thin rim of dark red enamel. Subtle aged patina, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

### Four fictional religious emblems (P2) · 四种虚构宗教徽记（P2）

Abstract shapes only. If a result looks like a real symbol such as a cross, crescent, six-pointed star, dharma wheel, ensō or yin-yang, generate it again.

只用抽象图形。如果生成结果像十字架、新月、六芒星、法轮、圆相、太极等真实符号，请重来。

**D12 Monotheism**  
**D12 一神教**

A round embossed bronze medallion game icon seen straight on: in relief, a single tall flame standing alone in the exact centre, with fine straight rays radiating from it to the rim. An invented emblem that does not resemble any real-world religious symbol. Subtle aged patina, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D13 Polytheism**  
**D13 多神教**

A round embossed bronze medallion game icon seen straight on: in relief, a small central hearth surrounded by a ring of seven different simple sigils — a sun, a crescent wave, a mountain, a leaf, a wing, a bolt of lightning and an ear of grain. An invented emblem that does not resemble any real-world religious symbol. Subtle aged patina, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D14 Pantheism**  
**D14 泛神教**

A round embossed bronze medallion game icon seen straight on: in relief, a single mountain peak; above it a half-sun whose rays bend down into streams that run down the slopes and pool into a small calm lake at the bottom. An invented emblem that does not resemble any real-world religious symbol. Subtle aged patina, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

**D15 Non-theistic**  
**D15 无神教**

A round embossed bronze medallion game icon seen straight on: in relief, an open scroll from which a winding path leads up to a distant horizon line, no deity or figure. An invented emblem that does not resemble any real-world religious or philosophical symbol. Subtle aged patina, transparent background, readable at 64 pixels, no text or letters. Square 1:1.

### Twelve climates (P3) · 十二种气候（P3）

Now in the copper medallion style, matching D01–D15; upload D03 as the reference for each, generate on white and then remove the background.

已改为铜奖章风格，与 D01–D15 统一；每张都上传 D03 当参照，白底生成后再去背景。

**D16 Tropical rainforest**  
**D16 热带雨林**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: dense broad tropical leaves with heavy rain falling between them. Plain white background, no text or letters. Square 1:1.

**D17 Tropical monsoon**  
**D17 热带季风**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: a towering rain cloud pouring onto stepped terraced paddy fields. Plain white background, no text or letters. Square 1:1.

**D18 Tropical savanna**  
**D18 热带稀树草原**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: a flat-topped acacia tree over tall grass under a low sun. Plain white background, no text or letters. Square 1:1.

**D19 Hot desert**  
**D19 热沙漠**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: a blazing sun with straight rays over rolling sand dunes. Plain white background, no text or letters. Square 1:1.

**D20 Semi-arid steppe**  
**D20 半干旱草原**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: short dry grass bending under curved wind lines. Plain white background, no text or letters. Square 1:1.

**D21 Mediterranean**  
**D21 地中海气候**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: an olive branch with fruit beneath a bright sun. Plain white background, no text or letters. Square 1:1.

**D22 Humid subtropical**  
**D22 亚热带湿润**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: a sun half hidden behind a heavy cloud over a broad-leaved tree. Plain white background, no text or letters. Square 1:1.

**D23 Temperate oceanic**  
**D23 温带海洋性**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: a soft cloud with light drizzle over a rounded hill. Plain white background, no text or letters. Square 1:1.

**D24 Humid continental**  
**D24 湿润大陆性**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: a design split down the middle, a summer leaf on the left and a snowflake on the right. Plain white background, no text or letters. Square 1:1.

**D25 Subarctic**  
**D25 亚寒带**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: a conifer tree with snowflakes around it. Plain white background, no text or letters. Square 1:1.

**D26 Highland**  
**D26 高山气候**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: a sharp snow-capped mountain peak above a band of cloud. Plain white background, no text or letters. Square 1:1.

**D27 Tundra**  
**D27 苔原**

A round copper-bronze medallion game icon seen straight on, like an ancient coin: a thick raised hammered rim, a slightly recessed field of mottled dark copper with patches of green verdigris, and the motif in high relief with a hammered, slightly pitted metal texture and warm copper highlights. The motif: a flat icy plain with a low sun just above the horizon. Plain white background, no text or letters. Square 1:1.

## E First-choice cards (6 images, all P1, 1:1) · E 第一个选择的卡片（6 张，全部 P1，1:1）

“How do we feed ourselves?” is the most important choice of the game; each of its six options has a square card, shown side by side in one row.

「我们靠什么吃饭」是全局最重要的选择，六个选项各配一张方形卡片，同一行并排显示。

**E01 Hunting**  
**E01 狩猎**

A square card illustration: a few early humans crouching in tall grass with fire-hardened wooden spears, closing in on a grazing herd of large wild animals at golden dusk. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Square 1:1.

**E02 Gathering**  
**E02 采集**

A square card illustration: early humans gathering berries, nuts and roots in a sunlit open woodland, woven baskets beside them, a flat grinding stone with seeds on it. Palette of ochre, charcoal and firelight orange with leaf greens. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Square 1:1.

**E03 Tending wild plants**  
**E03 照料野生植物**

A square card illustration: early humans tending a small patch of wild grasses near the river, one pulling weeds with a digging stick, another cutting ripe stalks with a stone-bladed sickle, a storage pit lined with stones nearby. Palette of ochre, charcoal and firelight orange with pale gold grain. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Square 1:1.

**E04 Fishing and shoreline foraging**  
**E04 捕鱼与岸边采集**

A square card illustration: early humans standing knee-deep in clear shallow water spearing fish with bone harpoons, another hauling a simple fibre net, a small log raft tied to the bank. Palette of ochre, charcoal and firelight orange with river blues. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Square 1:1.

**E05 Following the herds**  
**E05 追随兽群**

A square card illustration: a line of early humans in hide clothing walking across open grassland, carrying rolled hide tents and bundles, following a great migrating herd that stretches to the horizon under a wide sky. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Square 1:1.

**E06 Mixed foraging**  
**E06 混合采集**

A square card illustration: an early human camp by a river where everyone does something different — one returns with a small animal, one sorts berries in a basket, one fishes from the bank, one tends the fire — a balanced, busy scene. Palette of ochre, charcoal and firelight orange. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Square 1:1.

## F Era milestone moments (9 images, all P2, 3:2) · F 时代里程碑瞬间（9 张，全部 P2，3:2）

A close-up of the moment a milestone event happens, followed by the era banner from group B. The AI Age milestone is victory and belongs to group J.

里程碑事件发生的那一刻用近景特写，紧接着再显示 B 组的时代横幅。AI 时代的里程碑就是胜利，归入 J 组。

**F01 Polished stone and jade ornaments (entering the Neolithic)**  
**F01 磨制石器与玉饰（进入新石器时代）**

A close-up of two hands rubbing a stone axe-head against wet sandstone by a stream; the axe's polished edge gleams like still water, and beside it on a hide lies a small smooth green jade pendant on a cord. Palette of earthy greens and clay browns. Painterly digital illustration with textured brushwork, warm soft light, no faces shown, no text or letters. Landscape 3:2.

**F02 The first bronze object (entering the Bronze Age)**  
**F02 第一件青铜器（进入青铜时代）**

A close-up inside a dim workshop: glowing molten bronze pours from a clay crucible held with green wooden tongs into a carved stone mould, sparks and heat shimmer, charcoal furnace glowing behind. Palette of warm gold and sun-baked sand. Painterly digital illustration with textured brushwork, dramatic firelight, figures partly in shadow with no recognizable faces, no text or letters. Landscape 3:2.

**F03 Iron appears (entering the Classical / Iron Age)**  
**F03 铁器出现（进入古典 / 铁器时代）**

A blacksmith hammering a glowing lump of iron on a stone anvil, bright sparks flying, a clay bloomery furnace with bellows behind, newly forged iron tools hanging on the wall. Palette of white stone, terracotta and furnace orange. Painterly digital illustration with textured brushwork, dramatic firelight, figure seen from behind with no recognizable face, no text or letters. Landscape 3:2.

**F04 The first philosopher (another way into the Classical Age)**  
**F04 第一位哲学家（进入古典时代的另一种方式）**

In a sunlit colonnaded courtyard, a robed teacher seen from behind gestures toward the sky while a small circle of listeners sits on stone steps, scrolls and wax tablets in their laps, long afternoon shadows. A fictional figure, not any real historical person. Palette of white stone, terracotta and Mediterranean blue. Painterly digital illustration with textured brushwork, cinematic soft light, no recognizable faces, no text or letters. Landscape 3:2.

**F05 Religious authority above the crown / divine right of kings (entering the Medieval era)**  
**F05 神权高于王权 / 君权神授（进入中世纪）**

Inside a vast vaulted stone temple, a high priest in invented ceremonial robes places a crown on the head of a kneeling king, shafts of coloured light falling through tall windows, a hushed crowd of nobles in the shadows. All vestments, banners and decorations are invented and carry no real religious symbols. Palette of deep blue, crimson and gold-leaf accents. Painterly digital illustration with textured brushwork, cinematic light, no recognizable faces, no text or letters. Landscape 3:2.

**F06 Reformation / separation of church and state (entering the Enlightenment)**  
**F06 宗教改革 / 政教分离（进入启蒙时代）**

A busy town square at dawn: a printer lifts a freshly printed sheet from a wooden printing press set up under an archway, stacks of pamphlets beside him, townspeople crowding to read the sheets, a large temple in the background with its doors closed. No readable writing on any paper. Palette of warm candlelight amber and cream. Painterly digital illustration with textured brushwork, cinematic soft light, no recognizable faces, no text or letters. Landscape 3:2.

**F07 The steam engine (entering the Industrial era)**  
**F07 蒸汽机（进入工业时代）**

An early eighteenth-century atmospheric beam engine at a coal mine: a tall stone-and-brick engine house with a huge wooden rocking beam projecting from its upper wall, one end attached to a heavy pump rod going down into the mine shaft; a large round riveted copper boiler and a brick chimney puffing smoke and steam; water gushing out of a wooden trough. A small group of engineers in long coats and tricorn hats watches from a wooden platform. Clearly an old steam engine, not an oil pump. Palette of soot grey, rust and furnace amber. Painterly digital illustration with textured brushwork, figures from behind with no recognizable faces, no text or letters. Landscape 3:2.

**F08 The first nuclear test (entering the Atomic Age)**  
**F08 第一颗核弹试爆（进入原子能时代）**

A vast empty desert at dawn seen from very far away: a single towering mushroom cloud rises from the distant horizon, its rounded cap glowing white, orange and pink in the early light, its tall column of smoke and dust standing above the flat land, a ring of dust spreading across the desert floor. No people, no buildings, no injuries. Palette of mid-century teal and orange. Painterly digital illustration with textured brushwork, dramatic cinematic light, no text or letters. Landscape 3:2.

**F09 The Internet boom (entering the Information Age)**  
**F09 互联网繁荣（进入信息时代）**

A family living room at night lit by the glow of a beige desktop computer from the 1990s; on its screen an abstract glowing map of connected points spreads like a web; outside the window, city lights connected by faint lines of light. No brand names, no readable screen text. Palette of night blue with electric cyan glow. Painterly digital illustration with textured brushwork, cinematic soft light, figures from behind with no recognizable faces, no text or letters. Landscape 3:2.

## G Random events: natural disasters, climate change, ecology, epidemics (21 images, 3:2) · G 偶发事件：自然灾害、气候变迁、生态、疫病（21 张，3:2）

In disaster images the forces of nature are the subject; human settlements are small and vague in style (wood, reeds, mud brick), so the images work for many eras. Each epidemic image matches a typical era.

灾害图以自然力量为主角，人类聚落画得很小、样式模糊（木头、芦苇、泥砖），这样多个时代都能用。疫病图各对应一个典型时代。

### Natural disasters · 自然灾害

**G01 River flood** · P1  
**G01 河水泛滥** · P1

A swollen brown river bursting its banks across farmland, water swirling around a small settlement of simple timber and mud-brick houses, people carrying bundles to a nearby hill, heavy grey sky. Muted natural palette. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G02 Great flood / river course shift** · P2  
**G02 大洪水 / 河道改道** · P2

An aerial view of a great river that has torn a brand-new channel through the plain overnight, leaving the old riverbed a line of stranded pools and a small settlement now cut off on the wrong side of the water. Muted natural palette. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G03 Drought** · P1  
**G03 干旱** · P1

Cracked dry earth stretching to the horizon, a shrunken river reduced to a thin muddy trickle, withered crops and a lone dead tree, a small settlement of simple houses shimmering in the heat under a white-hot sky. Muted ochre palette. Painterly digital illustration with textured brushwork, harsh light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G04 Earthquake** · P1  
**G04 地震** · P1

The ground split by a long fresh crack running through a small settlement, walls of simple stone and mud-brick houses collapsed into rubble, dust rising into the air, people running into the open fields. No injuries shown. Muted natural palette. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G05 Volcanic eruption** · P1  
**G05 火山喷发** · P1

A volcano erupting at night, a towering column of ash lit from below by glowing lava, rivers of lava running down the slopes toward the sea, a small settlement far in the foreground being evacuated by boats. Palette of black, deep red and orange. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G06 Tsunami** · P1  
**G06 海啸** · P1

A colossal wave rising above a coastline, the sea drawn far back from the beach just before it, a small fishing settlement of simple houses on the shore, tiny figures running uphill toward higher ground. No injuries shown. Muted blue-grey palette. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G07 Tropical cyclone / typhoon** · P2  
**G07 热带气旋 / 台风** · P2

A tropical cyclone striking a coast, palm trees bent almost flat, sheets of rain driven sideways, huge waves crashing over a harbour of small boats, a dark spiral of cloud filling the sky. Muted grey-green palette. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G08 Wildfire** · P2  
**G08 野火** · P2

A wall of wildfire sweeping across dry grassland and scrub at dusk, orange flames and a vast plume of smoke, animals fleeing ahead of it, a small settlement on the far side protected by a freshly cleared firebreak. Palette of orange, black and smoky grey. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G09 Severe winter / blizzard** · P2  
**G09 严冬 / 暴风雪** · P2

A blizzard burying a small settlement in deep snow, only the roofs and smoke from chimneys visible, a frozen river, people in heavy furs dragging firewood on a sledge. Palette of cold blues and greys with a warm glow from one doorway. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G10 Landslide / avalanche** · P2  
**G10 山体滑坡 / 雪崩** · P2

A mountainside giving way, a huge landslide of rock, earth and broken trees pouring down into a narrow valley, a cloud of dust rising, a small mountain village on the opposite slope watching. Muted natural palette. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G11 Glacial lake outburst flood** · P3  
**G11 冰川湖溃决** · P3

A glacial lake breaking through its natural dam of rock and ice on a cold, clear late-spring afternoon, a wall of milky turquoise water and ice blocks surging down a steep, naturally winding valley toward a small settlement far below. Palette of cold turquoise, white and grey. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G12 Locusts** · P2  
**G12 蝗灾** · P2

A dark living cloud of locusts descending on golden grain fields, the sky darkened by the swarm, farmers waving cloth and beating pots in despair at the edge of the field. Muted golden-brown palette. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G13 Sandstorm / desertification** · P3  
**G13 沙尘暴 / 荒漠化** · P3

A towering wall of sand rolling across the desert toward a river oasis settlement on a hot, windy midday, the sun turned into a dim orange disc, palm trees bending, fields half buried in dunes. Palette of orange, ochre and brown. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

### Climate change · 气候变迁

**G14 Advancing ice age** · P3  
**G14 冰期推进** · P3

A vast ice sheet creeping down from the north over a tundra plain on a bitterly cold, windswept overcast day, a band of early humans in furs walking south across the frozen land with their belongings, woolly mammoths in the distance under a pale low sun. Palette of icy blue, white and ochre. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G15 Human-made warming / rising seas** · P2  
**G15 人为变暖 / 海平面上升** · P2

A modern coastal city with the sea already flooding its lower streets, water lapping at the doors of buildings, a newly built concrete sea wall, a hazy hot orange sky in the late afternoon heat, wind turbines on the horizon. No brand names. Muted orange and teal palette. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G20 Deforestation and soil erosion** (damaged ecology) · P2  
**G20 森林砍伐与水土流失**（生态受损） · P2

Bare hillsides covered in tree stumps above a river valley, deep raw gullies cut into the slopes by rain, muddy brown water carrying soil into the river, a few woodcutters with ox carts of logs, a small town below. Muted brown and grey-green palette. Painterly digital illustration with textured brushwork, overcast soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G21 River pollution** (damaged ecology) · P2  
**G21 河流污染**（生态受损） · P2

A once-clear river turned dark and murky beside a row of old factories, outflow pipes pouring discoloured water, foam and dead reeds along the bank, a dull haze in the sky, a lone fisherman looking at an empty net. No brand names. Palette of soot grey, sickly green and rust. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

### Epidemics · 疫病

**G16 Marsh fever (malaria-like)** · P1  
**G16 湿地热病（疟疾类）** · P1

A misty tropical wetland village of reed houses on stilts at dusk, clouds of tiny insects over the still water, a healer preparing herbal remedies over a small fire in a doorway, a feeling of unease. No sick bodies shown. Muted green and grey palette. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G17 Plague and quarantine** · P1  
**G17 瘟疫与隔离** · P1

An empty medieval-style town street at dusk, doors marked with strips of coloured cloth to show sickness, a guard turning travellers away at the closed town gate, a cart of belongings, smoke from purifying fires. No bodies or injuries, no religious symbols. Palette of deep blue, ash grey and dim gold. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G18 Cholera / typhoid (industrial city)** · P2  
**G18 霍乱 / 伤寒（工业城市）** · P2

A crowded industrial slum alley on a grey rainy afternoon, people queuing at a single public water pump, a doctor in a long coat inspecting the pump and pointing at it, factory chimneys behind. No sick bodies shown. Palette of soot grey, rust and furnace amber. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**G19 Modern pandemic** · P2  
**G19 现代大流行** · P2

A modern city avenue almost empty at an overcast midday, a few people walking far apart wearing face masks, closed shop shutters, an ambulance passing, a large hospital lit up at the end of the street. No brand names. Palette of pale blue and grey. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

## H Random events: conflict, invasion, nuclear events (13 images, 3:2) · H 偶发事件：冲突、入侵、核事件（13 张，3:2）

The game has only a strategic layer, so war images show the “situation”: a great army at the border, a city under siege, a fleet approaching; never close combat or casualties. All flags and emblems are fictional.

游戏只有战略层，所以战争图画的是“局势”：大军压境、兵临城下、舰队驶来，不画肉搏和伤亡。所有旗帜和徽记都是虚构的。

### Conflict and invasion · 冲突与入侵

**H01 Raiders attack a village** · P2  
**H01 劫掠者袭击村寨** · P2

A band of raiders with spears and torches approaching a village palisade of sharpened logs on a clear moonlit night, defenders on the walkway raising torches and bows, dogs barking. Fictional peoples and gear. Palette of earthy greens and firelight orange. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no gore, no text or letters. Landscape 3:2.

**H02 Nomad horse archers** · P2  
**H02 游牧骑射手** · P2

A vast host of mounted horse archers galloping across an open steppe under a dark stormy afternoon sky with rain on the horizon, dust trailing behind them, composite bows in hand, invented banners of horsetail and cloth; in the far distance the walls of a farming town. Palette of dust brown, steel grey and red. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no gore, no text or letters. Landscape 3:2.

**H03 Sea raiders** · P2  
**H03 海上劫掠者** · P2

Several long narrow oared ships with square striped sails emerging from thick grey sea mist toward a quiet coastal town at cold early dawn, armed warriors standing at the prows, invented shield designs, townspeople on the shore spotting them. Muted blue-grey palette. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no gore, no text or letters. Landscape 3:2.

**H04 Chariot army** · P3  
**H04 战车大军** · P3

A line of two-wheeled horse-drawn war chariots charging across a dry plain on a blazing, cloudless midday, each carrying a driver and an archer, a huge dust cloud rising behind them, a bronze-age army of foot soldiers with shields waiting on a low ridge. Palette of warm gold and sun-baked sand. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no gore, no text or letters. Landscape 3:2.

**H05 Iron legion** · P3  
**H05 铁甲军团** · P3

Disciplined ranks of foot soldiers in iron helmets and armour marching in tight formation along a paved road on a bright, crisp autumn morning, rectangular shields and iron-tipped spears catching the light, invented standards carried high, a conquered valley ahead. Palette of white stone, terracotta and steel grey. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no gore, no text or letters. Landscape 3:2.

**H06 Gunpowder siege** · P2  
**H06 火药攻城** · P2

A siege of a tall stone-walled castle on an overcast windy afternoon: a row of heavy bronze cannons firing from behind earthworks, smoke billowing, a section of the old wall crumbling, defenders on the battlements. Invented banners. Palette of deep blue, crimson and gunsmoke grey. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no gore, no text or letters. Landscape 3:2.

**H07 Colonial expedition fleet** · P2  
**H07 殖民远征舰队** · P2

A fleet of tall ocean-going sailing warships with rows of gun ports anchoring in a calm tropical bay on a humid, hazy late morning, longboats rowing toward the beach, local people watching from the treeline with spears and canoes. Invented flags, no real nations. A tense quiet moment before contact. Palette of warm candlelight amber and sea blue. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no gore, no text or letters. Landscape 3:2.

**H08 Industrial war** · P2  
**H08 工业化战争** · P2

A vast industrial-age battlefield seen from far away on a cold drizzly grey morning: lines of trenches and barbed wire across a ruined landscape, artillery smoke on the horizon, a column of early tanks advancing, observation balloons in a grey sky. Invented uniforms and insignia. No bodies or gore. Palette of soot grey, mud brown and rust. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**H09 Cyber attack / hybrid war** · P3  
**H09 网络攻击 / 混合战** · P3

A darkened national control room late on a clear night, wall-sized screens filled with abstract red warning patterns and cascading glitches, operators silhouetted at their desks, outside the window the city's lights going out district by district. No readable text on screens, no brand names. Palette of night blue and alarm red. Painterly digital illustration with textured brushwork, cinematic light, figures from behind with no recognizable faces, no text or letters. Landscape 3:2.

**H10 Religious war** · P2  
**H10 宗教战争** · P2

Two great armies facing each other across a naturally winding, irregular river valley at a cool misty dawn, each beneath tall banners of an invented sacred emblem — one a single flame with rays, the other a ring of small sigils — robed priests riding among the ranks, a burning temple on a distant hill. No real religious symbols, no crosses, crescents or stars, no gore. Palette of deep blue, crimson and gold. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

### Nuclear events · 核事件

**H11 Nuclear deterrence (competitive / neutral rival)** · P2  
**H11 核威慑（竞争 / 中立对手）** · P2

A flat open plain at a cold clear dusk divided by a long guarded border fence. On each side of the fence, set flush into the ground, is an underground missile silo: a round heavy concrete hatch lying flat at ground level inside a fenced gravel square, with a slim rocket nose just visible through a narrow gap, no domes, no towers, no spires, no buildings above them. A lone border watchtower stands at the fence between them, searchlights crossing in the sky, a tense stillness. Invented insignia. Palette of mid-century teal and orange. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**H12 Nuclear umbrella (offered by a cooperative / neutral rival)** · P2  
**H12 核保护伞（合作 / 中立对手招揽）** · P2

A city at a clear night beneath a vast faint translucent dome of soft blue light, like a protective umbrella reaching from the horizon, a distant allied capital glowing far away, two diplomats shaking hands on a balcony in the foreground. Invented flags. Palette of mid-century teal with soft blue glow. Painterly digital illustration with textured brushwork, cinematic soft light, figures with no recognizable faces, no text or letters. Landscape 3:2.

**H13 Nuclear ultimatum (irreconcilable rival)** · P2  
**H13 核最后通牒（势不两立的对手）** · P2

A dim government chamber late at night, a single sealed envelope with an invented wax seal lying on a long empty table under a hanging lamp, ministers standing in shadow around it, through the tall window the silhouette of a missile on a launch pad far away against a red horizon. No readable text. Palette of mid-century teal, black and alarm red. Painterly digital illustration with textured brushwork, cinematic light, figures with no recognizable faces, no text or letters. Landscape 3:2.

## I Random events: breakthroughs, society and politics, economy and good fortune (22 images, 3:2) · I 偶发事件：突破、社会政治、经济与好运（22 张，3:2）

A mix of good and bad events. I04 *Rediscovery of the classics* is the key event that revives shelved technologies in a Dark Age, so it is P2.

这组是好坏参半的事件。I04「重新发现典籍」是黑暗时代里解冻雪藏科技的关键事件，所以列为 P2。

### Breakthroughs and early technologies · 突破与提前出现的科技

**I01 Iron from the sky (meteoric iron)** · P3  
**I01 天降之铁（陨铁）** · P3

A clear night sky split by a blazing meteor streaking down over a bronze-age town; in the foreground, at a cool misty dawn, villagers and a smith gather around a smoking dark metallic rock in a fresh crater. Palette of warm gold and deep night blue. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I02 The steam toy** · P3  
**I02 蒸汽玩具** · P3

In a classical scholar's workshop on a bright sunny morning, full of scrolls and bronze instruments, a small hollow bronze sphere spins on an axle above a bowl of boiling water, jets of steam shooting from its two bent nozzles, curious students leaning in to watch. Palette of white stone, terracotta and bronze. Painterly digital illustration with textured brushwork, warm soft light, figures with no recognizable faces, no text or letters. Landscape 3:2.

**I03 A genius is born / a great teacher** · P3  
**I03 天才降生 / 伟大的导师** · P3

A lamplit study late on a clear moonlit night, a young person bent over a table covered in diagrams, models of gears and star charts, an older teacher looking over their shoulder with quiet surprise, a single beam of moonlight through the window. No readable writing. Warm candlelight palette. Painterly digital illustration with textured brushwork, cinematic soft light, figures with no recognizable faces, no text or letters. Landscape 3:2.

**I04 Rediscovery of the classics** · P2  
**I04 重新发现典籍** · P2

Explorers with lanterns stepping into a forgotten sealed library in the ruins of an old city on a still, dry afternoon, shelves of dusty scrolls and books, a shaft of daylight falling on an open volume full of diagrams, dust motes glowing in the air. No readable writing. Palette of dusty gold, brown and soft light. Painterly digital illustration with textured brushwork, cinematic light, figures from behind with no recognizable faces, no text or letters. Landscape 3:2.

### Society and politics · 社会与政治

**I05 Succession crisis** · P2  
**I05 继承危机** · P2

A throne room on a grey overcast afternoon, pale light through tall windows, an empty throne and a crown resting on a cushion before it, two rival factions of nobles glaring at each other from opposite sides of the hall, guards with hands on their weapons. Invented heraldry. Palette of deep blue, crimson and gold-leaf accents. Painterly digital illustration with textured brushwork, cinematic light, figures with no recognizable faces, no text or letters. Landscape 3:2.

**I06 Peasant revolt** · P2  
**I06 农民起义** · P2

A crowd of peasants carrying pitchforks, scythes and torches marching on a lord's manor at a cold windy dusk, smoke rising from a burnt granary, a frightened steward closing the gate. No gore. Muted earthy palette with firelight. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I07 Revolution** · P2  
**I07 革命** · P2

A city square at a hazy early dawn filled with a vast crowd, barricades of carts and furniture across the streets, plain banners of invented colours waving, a palace in the background with its gates thrown open, smoke drifting over the rooftops. No gore, no real flags. Palette of warm amber, grey and red. Painterly digital illustration with textured brushwork, dramatic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I08 A prophet appears** · P2  
**I08 先知出现** · P2

A lone robed figure standing on a rock in the desert at a calm cloudless sunrise, arms raised, a growing crowd of listeners gathering below, a single bright point of light still visible in the pale sky. A fictional prophet of an invented faith, no real religious symbols, no crosses, crescents or star shapes. Palette of warm gold, rose and sand. Painterly digital illustration with textured brushwork, cinematic light, figures with no recognizable faces, no text or letters. Landscape 3:2.

**I09 Heresy trial** · P3  
**I09 异端审判** · P3

A dark vaulted hall on a stormy grey afternoon, a row of stern judges in invented robes sits behind a high bench, a lone accused scholar standing before them clutching a book, a confiscated pile of books and instruments at the side. No torture or violence, no real religious symbols, no crosses, crescents or stars. Palette of deep blue, black and candle gold. Painterly digital illustration with textured brushwork, cinematic light, figures with no recognizable faces, no text or letters. Landscape 3:2.

**I10 Workers' strike** · P3  
**I10 工人罢工** · P3

Factory workers standing arm in arm in front of a closed iron factory gate on a cold drizzly morning, plain unmarked banners raised, smokestacks cold and silent behind them, a line of police at a distance. No readable text. Palette of soot grey, rust and furnace amber. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I11 Populist wave** · P3  
**I11 民粹浪潮** · P3

A huge rally in a modern city square on a warm clear night, a sea of raised phones glowing like stars, a distant speaker on a lit stage, giant screens showing only abstract shapes. No brand names, no readable text, no real politicians. Palette of night blue with electric cyan and red. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

### Economy and good fortune · 经济与好运

**I12 Bumper harvest** · P2  
**I12 大丰收** · P2

Golden fields at harvest time on a warm clear late afternoon stretching to the horizon along a naturally winding river, families carrying sheaves to an overflowing granary, children dancing, a festival table set under a great tree. Palette of warm gold and green. Painterly digital illustration with textured brushwork, warm soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I13 A caravan from afar** · P2  
**I13 远方商队到来** · P2

A long trade caravan of camels and pack horses winding down from desert hills toward a town gate at a clear, dry sunset, laden with bright bales of cloth, spices and ceramics, townspeople coming out to greet it. Palette of warm orange, ochre and blue dusk. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I14 Market and trade fair** · P3  
**I14 集市与商贸大会** · P3

A bustling seasonal trade fair in a meadow outside a walled town on a bright breezy summer morning, colourful tents and stalls, merchants weighing goods on scales, livestock pens, musicians and crowds. Palette of deep blue, crimson and warm gold. Painterly digital illustration with textured brushwork, cheerful soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I15 Stock market crash** · P2  
**I15 股市崩盘** · P2

The crowded trading floor of an old stone exchange hall in chaos on a grey overcast afternoon, traders throwing paper slips into the air, a giant board of abstract falling arrows, a stunned man sitting alone on the steps outside. No readable numbers or text. Palette of sepia, grey and alarm red. Painterly digital illustration with textured brushwork, dramatic light, figures with no recognizable faces, no text or letters. Landscape 3:2.

**I16 The Great Depression** · P3  
**I16 大萧条** · P3

A long line of people in worn coats queuing for bread outside a soup kitchen on a grey, bitterly cold winter afternoon, closed shops with boarded windows, a factory with no smoke behind. No readable signs. Palette of cold grey and faded brown. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I17 Immigrants bring new skills** · P3  
**I17 移民带来新技艺** · P3

A group of travellers with carts and bundles arriving at the gate of a town beside a naturally winding river on a mild hazy morning, carrying unfamiliar tools, looms and seed bags, locals curiously examining a new kind of plough they have brought. Warm natural palette. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I18 A comet (good omen or bad)** · P3  
**I18 彗星（吉兆还是凶兆）** · P3

A brilliant comet with a long glowing tail hanging over a dark valley on a cold, cloudless night, a crowd of villagers gathered on a hilltop pointing up at it, a priest of an invented faith raising a plain staff. No real religious symbols. Palette of deep night blue and silver. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I19 A rich vein of ore** · P3  
**I19 发现富矿脉** · P3

Miners with lamps in a rough mountain tunnel discovering a thick gleaming vein of green copper ore and dark metal ore running through the rock, their lamplight reflecting off it. Palette of earthy brown, copper green and lamp gold. Painterly digital illustration with textured brushwork, cinematic light, small figures seen from behind with no recognizable faces, no text or letters. Landscape 3:2.

**I20 A whale beaches** · P3  
**I20 鲸鱼搁浅** · P3

A huge whale lying on a beach at a river mouth at a calm, cool overcast dawn, a small band of early humans gathering around it in awe, gulls circling, waves washing over its tail. Palette of ochre, charcoal and soft sea blue. Painterly digital illustration with textured brushwork, cinematic soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I21 Reforestation and ecological restoration** · P2  
**I21 植树造林与生态修复** · P2

Volunteers of all ages planting rows of young saplings on a once-bare hillside above a naturally winding, irregular river on a fresh clear spring morning, a restored green wetland below with herons standing in the reeds, older replanted forest already thick on the far slopes, soft morning sunlight. Palette of fresh greens, earth brown and pale sky blue. Painterly digital illustration with textured brushwork, hopeful soft light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**I22 A proof at last (a mathematical breakthrough)** · P3 · reference G01 + B05  
**I22 终于得证（数学突破）** · P3 · 参照 G01 + B05

A quiet stone study at a clear, still dawn, a lone mathematician seen from behind at a long desk covered in hundreds of handwritten pages of diagrams and symbols that are only abstract marks, a small crowd of older scholars in the doorway leaning in to read, warm light from a tall window falling across the papers. No readable text or real symbols. Palette of candlelight amber and cream. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

## J Endings, Dark Age and interface backgrounds (9 images) · J 结局、黑暗时代与界面背景（9 张）

Ending images are the cover of the chronicle; there is no score. Interface backgrounds come in three sets that change with the era.

结局画面是编年史的封面，不打分。界面背景分三套，按时代切换。

### Endings and the Dark Age (P2, 3:2) · 结局与黑暗时代（P2，3:2）

**J01 Victory: entering the AI Age**

**J01 胜利：进入 AI 时代**

Keep exactly the same viewpoint and composition of the reference image, with the same lone old tree on the hilltop, but change the scene as follows. The same lone old tree on a hilltop at a clear, calm sunrise, now green and full, overlooking a luminous white city of gardens beside a clean, naturally winding river; beneath the tree a small modern family sits on the grass where the first campfire once burned, a faint ring of soft light hovering over the city like a thought. No robots with faces, no brand names. Palette of soft white, pale cyan and warm dawn gold. Painterly digital illustration with textured brushwork, hopeful cinematic light, figures from behind with no recognizable faces, no text or letters. Landscape 3:2.

**J02 Extinction**  
**J02 灭绝**

An empty riverbank along a naturally winding river at a cool, still overcast dusk, the cold grey remains of a long-dead campfire ringed with stones, a few abandoned tools half buried in sand, the wilderness quietly growing back, a single bird flying over the river. No bodies. Palette of muted grey, ochre and fading violet. Painterly digital illustration with textured brushwork, melancholy soft light, no people, no text or letters. Landscape 3:2.

**J03 Absorbed**  
**J03 被同化**

A once-proud town on a naturally winding river on a hazy, mild late afternoon, where the old temple and houses of the original people stand weathered and overgrown, surrounded by the larger newer buildings and invented banners of a different civilization; a child in the new style of clothing looks at a faded ancient carving on a wall. No real religious symbols. Muted golden-grey palette. Painterly digital illustration with textured brushwork, wistful soft light, figures from behind with no recognizable faces, no real flags, no text or letters. Landscape 3:2.

**J04 Nuclear annihilation**  
**J04 核毁灭**

A wide plain under a heavy, windless sky turned dull orange and grey, a distant city skyline shown only as a dark silhouette beneath a vast towering cloud on the far horizon, ash drifting like snow across an empty highway in the foreground. No people, no bodies, no injuries. Palette of ash grey, rust orange and black. Painterly digital illustration with textured brushwork, sombre cinematic light, no text or letters. Landscape 3:2.

**J05 Dark Age**  
**J05 黑暗时代**

The ruins of a great stone city reclaimed by forest and vines on a damp, misty grey morning, broken columns and a collapsed aqueduct, a few people living in simple huts built among the ruins, smoke from a single cooking fire; in the foreground a shut iron-bound chest of books lies in the dark of a ruined hall, waiting to be opened. Palette of moss green, stone grey and dim gold. Painterly digital illustration with textured brushwork, quiet cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**J06 Chronicle scroll background**  
**J06 编年史卷轴背景**

A long unrolled parchment scroll lying across a dark wooden table at night, seen from above, its surface blank and softly aged with gently curled rolled ends. The only decoration is an elegant, restrained border frame running around the edge of the parchment: thin double gold-ochre rules with small classical corner ornaments and a delicate vine-like flourish, no pictures, no scenes, no rivers, no landscapes. The large centre is completely empty for text to be added. Warm candlelight palette. Painterly digital illustration with textured brushwork, no text, letters or symbols. Portrait 2:3.

### Interface backgrounds (P3, 2:3 portrait) · 界面背景（P3，2:3 竖版）

**J07 Ancient paper (Paleolithic to Medieval)**  
**J07 古代纸张（旧石器至中世纪）**

A seamless background texture of old handmade parchment with soft fibres, faint ochre stains and gently darkened edges, very low contrast so text stays readable on top of it. No text, no letters, no images. Portrait 2:3.

**J08 Ledger paper (Enlightenment to Industrial)**  
**J08 账簿纸（启蒙至工业时代）**

A seamless background texture of cream ledger paper from the industrial age, very faint printed ruling lines, slight soot smudges at the corners, very low contrast so text stays readable on top of it. No text, no letters, no numbers. Portrait 2:3.

**J09 Digital glass (Atomic to AI Age)**  
**J09 数字玻璃（原子能至 AI 时代）**

A calm abstract background of frosted dark glass with very faint thin cyan grid lines and soft blurred points of light, very low contrast so text stays readable on top of it. No text, no letters, no numbers, no logos. Portrait 2:3.

## K Space exploration events (13 images, all P2, 3:2) · K 太空探索事件（13 张，全部 P2，3:2）

A group added later, in three parts by era: K01–K03 use B08 as reference, K04–K08 use B09, and K09–K13 use B10. B10 tends to turn the space background into a cloudy sky, so space prompts start with Set in the black vacuum of space, no clouds, no sky, no atmosphere.

后来新增的一组，按时代分三段：K01–K03 参照 B08，K04–K08 参照 B09，K09–K13 参照 B10。B10 会把太空背景画成云天，所以太空场景的提示词开头写明 Set in the black vacuum of space, no clouds, no sky, no atmosphere。

**K01 A voice from orbit (the first satellite)** · P2 · reference B08  
**K01 来自轨道的声音（第一颗人造卫星）** · P2 · 参照 B08

Rooftops of a mid-20th-century city on a clear, cold autumn night, families in silhouette pointing up at a tiny moving point of light crossing a starry sky, warm window glow below, a sense of wonder. Palette of mid-century teal and orange. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**K02 Footprints on the Moon** · P2 · reference B08  
**K02 月球上的脚印** · P2 · 参照 B08

An astronaut in a plain white suit stepping down onto grey lunar dust beside a small landing craft, the blue home world hanging in a black sky, crisp hard shadows, no flags or insignia. Palette of mid-century teal and orange. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**K03 The launch that failed** · P2 · reference B08  
**K03 失败的发射** · P2 · 参照 B08

A white plume of smoke splitting apart high in a clear blue late-morning sky after a rocket failure, a crowd on distant bleachers frozen in shock, sombre and restrained, no fire or debris detail. Palette of mid-century teal and orange. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**K04 An eye above the sky (space telescope)** · P2 · reference B09  
**K04 天空之上的眼睛（太空望远镜）** · P2 · 参照 B09

A large space telescope with gold foil panels and an open aperture drifting above the curved edge of a planet, a deep field of countless tiny galaxies behind it. Palette of night blue and electric cyan. Painterly digital illustration with textured brushwork, cinematic light, no text or letters. Landscape 3:2.

**K05 A world like ours (habitable exoplanet)** · P2 · reference B09  
**K05 一个像我们一样的世界（宜居系外行星）** · P2 · 参照 B09

A distant blue-green planet with oceans and swirling clouds orbiting a soft orange star, seen from deep space, a quiet sense of distance and hope. Palette of night blue and electric cyan. Painterly digital illustration with textured brushwork, cinematic light, no text or letters. Landscape 3:2.

**K06 A house in the sky (space station)** · P2 · reference B09  
**K06 天上的房子（空间站）** · P2 · 参照 B09

A modular space station with long solar wings above a sunlit planet, a tiny astronaut on a tether, a thin sunrise line along the horizon, no flags or logos. Palette of night blue and electric cyan. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**K07 A signal from the stars** · P2 · reference B09  
**K07 来自群星的信号** · P2 · 参照 B09

A giant radio telescope dish on a cold, perfectly clear night under the Milky Way, a single lit control-room window at its base with a lone small figure, a faint pulse of light rising from the dish into the sky. Palette of night blue and electric cyan. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**K08 They answered** · P2 · reference B09  
**K08 他们回复了** · P2 · 参照 B09

A dim control room late at night filled with glowing screens of strange geometric diagrams and unfamiliar abstract patterns, small figures of scientists gathered in awe, cool blue light, no readable symbols or letters. Palette of night blue and electric cyan. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**K09 Mountains of metal (asteroid mining)** · P2 · reference B10  
**K09 金属之山（小行星采矿）** · P2 · 参照 B10

Set in the black vacuum of space, no clouds, no sky, no atmosphere: small robotic spacecraft with thruster glows guiding a huge pitted iron asteroid past the grey cratered Moon, a field of distant stars behind, metallic glints in hard raking sunlight, industrial yet majestic. Palette of soft white, pale cyan and warm gold highlights against deep black space. Painterly digital illustration with textured brushwork, cinematic light, no text or letters. Landscape 3:2.

**K10 Born on another world (the first child on Mars)** · P2 · reference B10  
**K10 生于另一个世界（火星上的第一个孩子）** · P2 · 参照 B10

Inside a glass dome on Mars on a calm dusty afternoon, a small figure of a parent seen from behind holding a newborn, red desert and pale salmon sky outside, soft warm interior light. Palette of soft white, pale cyan and warm dawn gold. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**K11 The long voyage (interstellar colony ship)** · P2 · reference B10  
**K11 漫长的航程（星际殖民飞船）** · P2 · 参照 B10

Set in the black vacuum of space, no clouds, no sky, no atmosphere: a vast slender colony ship departing a dock in lunar orbit, the blue home world behind it, tiny silhouettes watching from a large observation window in the foreground, epic scale. Palette of soft white, pale cyan and warm dawn gold against deep black space. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**K12 Planetfall on a new world** · P2 · reference B10  
**K12 登陆新世界** · P2 · 参照 B10

Settlers in light suits stepping out of a landing craft onto an alien world with a copper-coloured sky in the soft light of early morning, strange tall vegetation and two moons, quiet and triumphant, figures seen from behind. Palette of copper, pale cyan and warm dawn gold. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.

**K13 Visitors** · P2 · reference B10  
**K13 来访者** · P2 · 参照 B10

Set in the black vacuum of space, no clouds, no sky, no atmosphere: an immense smooth alien craft of unfamiliar design hanging silently in orbit beside the Moon, a tiny human spacecraft approaching it, awe and unease, no lights spelling shapes or symbols. Palette of soft white, pale cyan and deep night blue. Painterly digital illustration with textured brushwork, cinematic light, tiny figures with no recognizable faces, no text or letters. Landscape 3:2.
