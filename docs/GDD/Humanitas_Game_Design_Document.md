# HUMANITAS — Game Design Document

*A text-based civilization game about decisions and their ripple effects, from the first fire to the first thinking machine.*

| | |
|---|---|
| **Genre** | Text-based strategy / narrative simulation |
| **Core mechanic** | Decision → ripple effect → random event → next decision |
| **Parameters** | Population · Technology · Economy · Politics · Ecology |
| **Span** | Dawn of Humanity → AI Age (10 eras), then the Frontier in Endless mode |
| **Platforms** | Web (installable as a PWA, plays offline) · Android APK · Google Play |
| **Win condition** | Reach the AI Age (first Large Language Model appears) |
| **Languages** | English · 简体中文 · 繁體中文 |
| **Document status** | Draft v0.7 (matches game v0.9.1) — review rounds 1–6 decisions applied (§22); numbers are first-pass and meant for balancing |

---

## Table of Contents

1. Vision & Design Pillars
2. Core Game Loop
3. The Five Parameters
4. Eras, Milestone Events & Victory
5. Starting Conditions: Environment, Geology, Climate
6. Dawn of Humanity: Opening & First Decisions
7. Decision Catalogue by Era
8. The Ripple Effect System
9. Random Events
10. Technology List by Era
11. Economy Milestones
12. Political Systems & Political Index
13. Philosophies, Ideologies & Religions
14. Population, Health & Ageing
15. Conflict & Invasion Resolution
16. Failure States & Victory
17. Realm, Conquest & Cultural Identity
18. Dynasties & Social Order
19. Fragmentation & Kin
20. Endless Mode: The Frontier
21. Sample Playthrough (excerpt)
22. Design Decisions
23. Appendix: Notation & Glossary

---

## 1. Vision & Design Pillars

**Humanitas** lets one player guide a single people from a band of a few dozen hunter-gatherers to a civilization that builds artificial intelligence. There is no map to paint and no units to move. The player reads, decides, and watches the consequences unfold — sometimes immediately, sometimes centuries later.

**Design pillars**

1. **Every choice echoes.** A decision changes one or more of the five parameters now *and* leaves a lasting trait (a *Tag*) that shapes future events, options and costs.
2. **Chance with a reason.** Random events are not purely random. They are drawn from a pool weighted by the player's environment, climate, geology, era and current state. A river delta floods; a steppe suffers drought; a dense city breeds plague.
3. **History is a guide, not a script.** Technologies and ideas have a *normal era*, but rare events can pull them forward (a steam toy in the Classical Age, iron from a meteorite in the Bronze Age). What can never happen is the impossible — no radioactivity in the Stone Age, no social democracy in the Bronze Age.
4. **No moral scoreboard.** Political systems and ideologies are trade-offs, not grades. Each has strengths, weaknesses and risks. Harsh choices (slavery, colonization, conquest) are available, because history contained them, but their long-term costs are modelled honestly.
5. **Readable at a glance.** Everything is text. Each turn shows a short narrative, the five parameters, active Tags and the decision at hand.

---

## 2. Core Game Loop

![Figure 1 — Core game loop](figures/fig01_core_loop.png)

Each **turn** has five phases:

| Phase | What happens |
|---|---|
| **1. Situation** | Narrative text describes the people's current state, recent events and visible pressures. |
| **2. Decision** | The player picks one option (usually 3–5) from the current decision card. Options may be locked or unlocked by Tags, technologies or parameters. |
| **3. Ripple** | Immediate effects apply. New Tags are added; delayed consequences are queued (see §8). |
| **4. Event** | 0–2 random events are drawn from the weighted event pool (see §9) and resolved. |
| **5. Advancement check** | Population growth, research progress and stability are updated. If a milestone event has occurred, the civilization enters a new era. |

**Turn length shrinks as history accelerates.** One turn always means one decision, but the time it represents changes:

| Era | Years per turn (approx.) | Typical turns in era |
|---|---|---|
| Paleolithic | 5,000–10,000 | 6–10 |
| Neolithic | 300–500 | 6–10 |
| Bronze Age | 100–200 | 6–9 |
| Classical / Iron Age | 50–100 | 6–9 |
| Medieval | 50 | 6–9 |
| Enlightenment | 25 | 5–8 |
| Industrial | 15 | 5–8 |
| Atomic | 10 | 4–7 |
| Information | 5 | 4–6 |
| AI Age | — (victory) | — |

A game that reaches the AI Age takes roughly **55–80 turns** (about 1–2 hours). How long a game actually lasts depends on how far the civilization survives.

---

## 3. The Five Parameters

> Population, Technology, Economy, Politics and Ecology are **parameters that describe the civilization's state**. They decide what can happen next — they are never added up into a score. There is no total score; the only victory is reaching the AI Age (§16).

![Figure 2 — How the five parameters influence each other](figures/fig02_parameter_web.png)

### 3.1 Population (P)

- Stored as a **headcount** (starts at ~40, one band).
- Secondary values: **Growth rate**, **Life expectancy**, **Fertility**, **Age structure** (young / working / elderly share).
- Raised by food surplus, medicine, sanitation, stability and peace. Lowered by famine, disease, war, disasters and (later) low fertility.
- See §14 for the full model, including ageing.

### 3.2 Technology Index (T)

The Technology Index is the **sum of the values of all technologies known**. Each technology's value is set by the era it belongs to — not the era in which the player happens to discover it.

| Era of the technology | Value per technology |
|---|---|
| Paleolithic | **10** |
| Neolithic | **15** |
| Bronze Age | **25** |
| Classical / Iron Age | **40** |
| Medieval | **60** |
| Enlightenment | **85** |
| Industrial | **115** |
| Atomic | **150** |
| Information | **190** |
| AI Age | **235** |

A technology's era is shown in the game whenever it is unlocked. A technology from a later era *can* appear early through special events (§9.5); it still carries its own era's value, which gives an early-discovery bonus.

**Research.** Each turn the civilization earns Research Points (RP) from population, economy and stability. Choices and Tags apply multipliers to *branches* (Weapons, Tools, Agriculture, Construction, Medicine, Navigation, Knowledge, Energy, Information). When a branch has enough RP and its prerequisites, its next technology is discovered.

### 3.3 Economy Index (E)

The Economy Index has two layers:

- **Milestone points** — permanent points added when an economic stage first appears (e.g. Barter +150, Currency +200, Banking +300). This is the number defined in §11.
- **Prosperity** — a multiplier from ×0.5 (collapse) to ×1.5 (boom), changed by events, harvests, trade and war.

> **Displayed Economy Index = Milestone points × Prosperity**

This lets the economy rise in stages but still crash in a depression or famine without "un-inventing" money.

### 3.4 Political Index (G)

The Political Index mirrors the Economy Index:

- **Institutional points** — permanent points for institutions that first appear (leadership, customary law, written law, bureaucracy, constitution, etc.). See §12.2.
- **Stability** — a 0–100 meter. Low stability raises the chance of revolts, coups, secession and civil war; high stability boosts research and growth.

> **Displayed Political Index = Institutional points × (0.5 + Stability / 200)**

At Stability 100 the multiplier is ×1.0; at Stability 0 it is ×0.5.

The **political system** (chiefdom, republic, absolute monarchy, etc.) is a separate *state*, not a number. Each system changes modifiers — stability, research speed, military strength, economic growth, revolt risk — but no system is simply "higher" than another. See §12.1.

### 3.5 Ecology (N)

**Ecology** measures the health of the land, water, forests and wildlife the civilization depends on. It is a 0–100 meter, shown as **N** (for Nature). It falls when the civilization takes more from nature than nature can replace, and rises again when pressure eases or the civilization restores what it damaged.

![Figure 13 — How Ecology changes, and three example paths](figures/fig13_ecology.png)

#### 3.5.1 Starting value

| Starting environment | Starting N |
|---|---|
| E8 Rainforest River Basin | 95 |
| E1, E2, E3, E4, E5, E7, E10, E11 | 85 |
| E9 Steppe River, E12 Glacial Meltwater Valley | 75 |
| E6 Desert River Corridor | 65 |

#### 3.5.2 How Ecology changes each turn

> **Change in N per turn = Natural recovery − Era footprint − Overshoot + Choices & Tags + Events**

- **Natural recovery.** Nature heals by itself when left alone: **+2 per turn** while N is below 80 (only **+1** from the Industrial Age on, because damage now outlasts a turn). No recovery while N is at 0.
- **Era footprint.** Each era's way of living takes a baseline toll:

| Era | Footprint per turn | Main pressures |
|---|---|---|
| Paleolithic | 0 | Hunting, fire |
| Neolithic | −1 | Clearing land, grazing |
| Bronze Age | −1 | Charcoal for smelting, irrigation |
| Classical / Iron Age | −2 | Forests cut for ships, fuel and building; city waste |
| Medieval | −2 | Land clearing for fields |
| Enlightenment | −2 | Plantations, timber, early mining |
| Industrial | **−5** | Coal, factory waste, urban smog |
| Atomic | **−5** | Oil, plastics, chemical farming |
| Information | −3 | Efficiency gains, but heavy consumption |
| AI *(Endless)* | −1 | Clean energy, automated recycling |

- **Overshoot.** When Population is above 90% of carrying capacity (K, §14.1), an extra **−2 per turn**.
- **Choices, Tags and ideas** add one-time changes and per-turn modifiers (§3.5.4).
- **Events** add one-time shocks (§3.5.4).

#### 3.5.3 What Ecology does to the game

| N | Level | Effects |
|---|---|---|
| 80–100 | **Thriving** | Food +10%; epidemic chance −10%; Stability +5 |
| 60–79 | **Stable** | No effect |
| 40–59 | **Strained** | Carrying capacity K −10%; floods, droughts, landslides and desertification ×1.25; new events: soil erosion, dust storms, silted harbours |
| 20–39 | **Degraded** | K −25%; those disasters ×1.5; epidemics ×1.25; Prosperity −0.1; Stability −5; from the Industrial Age on, the **human-caused warming** chain can start (§9.2) |
| 0–19 | **Collapsing** | K −50%; disasters ×2; famine and mass-migration events; Prosperity −0.2; Stability −10 |

**Ecological collapse.** If N stays at **0 for 3 turns**, the *Ecological Collapse* event fires: a famine (Population −20–40%), Stability −20, and a Dark Age (§16.1) begins even if Prosperity is still above 0.6. It is not game over by itself, but it often leads to one.

**Crisis drives innovation.** From the Industrial Age on, while N is below 40, Energy and Agriculture research gain ×1.25 — people look hard for cleaner ways to live.

#### 3.5.4 Choices, ideas and events that change Ecology

| Source | One-time | Per turn |
|---|---|---|
| Fire-stick burning (Decision 4) | −3 | −1 in dry climates (C3–C6) |
| Megafauna decline (overhunting) | −10 | — |
| *Wanderers* / remaining foragers | — | +1 |
| Full agriculture (N1) | −5 | — |
| Pastoral nomadism on steppe or savanna (N1) | — | −1 (overgrazing) |
| Terraces and cisterns (N4) | +3 | — |
| Salinization (delayed, §8.2) | −10 | — |
| Sacred groves and hunting taboos (R-Eco1) | — | +1; Food −5% |
| Bronze and iron smelting industry | — | −1 (charcoal), until coke or coal replaces charcoal |
| Cities without aqueducts or sewers (Classical+) | — | −1 (river pollution) |
| Heavy-plough land clearing (Medieval) | −5 | — |
| Crop rotation (three-field, seed drill) | — | +1 |
| Overseas colonization (R3) | −5 (plantations, invasive species) | — |
| Coal everywhere (X1) | — | −3 |
| Wood as industrial fuel (X1) | −8 | — |
| Sewers and clean water (X3) | — | +1 |
| Laissez-faire Capitalism (idea) | — | −1 |
| Green Revolution crops | −3 (pesticides) | — |
| Plastics | — | −1 |
| Staying with fossil fuels (A2) | — | −2 |
| Nuclear power (A2) | — | +1 (less coal); reactor-accident event −15 |
| Environmental regulation (A7) | — | +2 |
| Environmentalism (idea) | — | +1 |
| Pantheism (religion) | — | +1 |
| Rapid shift to renewables (D6) | — | +3 |
| Carbon pricing (D6) | — | +1 |
| Reforestation programme (R-Eco2) | +10 over 3 turns | — |
| National parks and wetland restoration (R-Eco3) | +5 | +1 |
| Volcanic eruption, great wildfire, oil spill (events) | −5 to −15 | — |
| Long peace with a small population (event) | +5 | — |

#### 3.5.5 Restoration decisions (new)

These decisions join the pool when Ecology is **Strained or worse** (N < 60), or when the matching technology exists.

**R-Eco1 — Sacred groves and taboos** *(Paleolithic–Classical)*

| Option | Effects | Ripple |
|---|---|---|
| Declare some forests and herds sacred | N +1/turn; Food −5% | *Keepers of the Land*; Pantheism more likely |
| Limit the hunt by season | N +1/turn; Hunting food −10% | Megafauna-decline chance −50% |
| Take what we need | — | — |

**R-Eco2 — The hills are bare** *(Classical–Industrial; after deforestation or erosion events)*

| Option | Effects | Ripple |
|---|---|---|
| Replant forests on the hills | N +10 over 3 turns; Prosperity −0.05 for 3 turns | Timber-crisis and landslide events −50% |
| Import timber from abroad | Prosperity −0.1; no change to N at home | Dependence on trade partners |
| Keep cutting | E + now | Erosion and flood events + |

**R-Eco3 — Saving what is left** *(Industrial+)*

| Option | Effects | Ripple |
|---|---|---|
| National parks and wetland restoration | N +5 once, +1/turn; E − slightly | *Tourism* Tag; flood damage −25% |
| Clean up rivers and air | N +3 once; Health + | Pollution events −50% |
| Growth first | E + | Pollution and warming events + |

### 3.6 Parameter interactions (summary)

| From → To | Typical link |
|---|---|
| Population → Economy | More workers, larger markets; famine risk if food runs short |
| Population → Politics | Larger, denser populations need stronger institutions; unrest if Stability is low |
| Technology → Population | Agriculture raises food; medicine raises life expectancy |
| Technology → Economy | New production methods unlock economic milestones |
| Economy → Technology | Wealth funds research (RP multiplier) |
| Economy → Politics | Prosperity raises Stability; inequality lowers it |
| Politics → Everything | Stability multiplies growth, research and military strength |
| Ideology → Politics/Tech | Ideas unlock systems and can speed or slow some research branches |
| Population → Ecology | More people and overshoot drain nature |
| Technology → Ecology | Each era's way of living has its footprint; clean technologies reduce it |
| Economy → Ecology | Industrial growth drains nature; restoration costs money |
| Politics → Ecology | Regulation, parks and taboos protect nature |
| Ecology → Population | Healthy land raises food and carrying capacity; degraded land lowers them |
| Ecology → Economy / Politics | Low Ecology brings more disasters, lower Prosperity and lower Stability |

---

## 4. Eras, Milestone Events & Victory

![Figure 3 — The ten eras, their technology values and milestone events](figures/fig03_era_timeline.png)

An era begins when its **milestone event** happens — not when a points threshold is reached. Milestone events have prerequisites, so they cannot occur too early, but they can come sooner or later depending on the player's choices.

| # | Era | Milestone event(s) — any one is enough | Key prerequisites |
|---|---|---|---|
| 0 | **Dawn of Humanity / Paleolithic** | *(start)* Bipedalism, simple tools, controlled fire | — |
| 1 | **Neolithic** | Ground/polished stone tools appear, **or** jade/gemstone ornaments appear | Hand Axe; a semi-settled or settled lifestyle, or a good stone source |
| 2 | **Bronze Age** | First bronze objects are cast | Copper Working + Pottery Kilns + access to tin (local or by trade) |
| 3 | **Classical / Iron Age** | Iron smelting, **or** the first philosopher appears | Iron: Bronze Casting + Bloomery/high-heat furnace + iron ore. Philosopher: Writing + urban surplus + Stability ≥ 40 |
| 4 | **Medieval** | Religious authority rises above royal authority, **or** the doctrine of the divine right of kings is established | An organized religion with a priesthood + a monarchy or empire (most likely with a monotheistic religion, §13.3) |
| 5 | **Enlightenment** | A religious Reformation, **or** separation of church and state | Printing (movable type) + a literate class + Medieval era |
| 6 | **Industrial** | A working steam engine | Blast Furnace + Scientific Method + coal (or another dense fuel) |
| 7 | **Atomic** | The player's civilization builds its first nuclear bomb | Radioactivity + Nuclear Fission + industrial capacity |
| 8 | **Information** | The Internet goes mainstream ("Internet boom") | Computers + Telecommunications Network + Personal Computer |
| 9 | **AI Age** | The first Large Language Model | Machine Learning + Semiconductors + Internet-scale data |

**A rival's bomb does not advance the player.** If a rival builds nuclear weapons first, the player stays in the Industrial Age and faces a deadly threat that can end the civilization (§9.4.2).

**Victory.** Reaching the AI Age means the civilization has succeeded. The game shows a final chronicle (see §16). An optional **Endless mode** (*Continue to the Frontier*) lets the player keep playing with AI-Age decisions, sixteen Frontier technologies and the space storyline (§20).

**Era transition screen.** When an era changes, the game shows a short narrative ("The first bronze blade cools in its mould…"), the newly available decision types, ideologies and political systems, and a reminder of which Tags carry forward.

---

## 5. Starting Conditions: Environment, Geology, Climate

At the start of a game the player is assigned a **random starting place**, built from three independent rolls:

1. **Environment** (terrain + water source) — must include at least one reliable fresh-water source.
2. **Geological setting** — stable ground, a plate boundary, a volcanic zone, or both.
3. **Climate** — random, but only from climates compatible with the environment.

The player sees a short description, e.g.:

> *"Your people live where a broad river splits into a hundred channels before reaching a warm sea. Rain comes in a single violent season. Far to the east, the ground sometimes trembles."*
> → **River Delta · Plate boundary (distant) · Tropical monsoon**

### 5.1 Environment list

Every environment has at least one fresh-water source. **Food** = wild food abundance at the start; **Stone** = quality of tool stone; **Defence** = natural protection; **Trade** = later trade potential.

| Code | Environment | Water source(s) | Food | Stone | Defence | Trade | Signature strengths | Signature hazards |
|---|---|---|---|---|---|---|---|---|
| **E1** | River Valley Floodplain | Large river, seasonal floods | ●●● | ●● | ● | ●●● | Fertile silt; ideal for early farming and irrigation | Floods, river shifts, drought years |
| **E2** | River Delta | Many river channels, wetlands | ●●● | ● | ● | ●●● | Richest soils; fish and waterfowl; boats come early | Floods, cyclones, storm surge, river shifts, fevers |
| **E3** | Mountain Valley | Springs, streams, snowmelt | ●● | ●●● | ●●● | ● | Excellent flint/obsidian, ores; easy to defend | Landslides, earthquakes, harsh winters, isolation |
| **E4** | Great Lakeshore | Large freshwater lake + inflowing rivers | ●●● | ●● | ●● | ●● | Year-round fishing; early settlement | Lake floods, severe winters, seiches |
| **E5** | Coastal Estuary | River mouth meeting the sea | ●●● | ●● | ● | ●●● | Shellfish, fish, sea routes; early boats | Tsunamis, cyclones, sea raiders (later) |
| **E6** | Desert River Corridor | One great river through arid land | ●● | ●● | ●●● | ●● | Predictable floods; desert as a natural wall | Drought, locusts, sandstorms, salinization |
| **E7** | Rift Valley Lakes | Chain of lakes + hot springs, volcanic highland | ●●● | ●●● | ●● | ●● | Obsidian, fertile volcanic soil, rich wildlife | Eruptions, earthquakes, toxic gas, drought |
| **E8** | Rainforest River Basin | Large river system, constant rain | ●●● | ● | ●● | ●● | Extreme biodiversity; medicinal plants | Floods, tropical diseases, poor soils for grain |
| **E9** | Steppe River | River crossing open grassland | ●● | ● | · | ●●● | Herd animals; later horses and mobility | Drought, wildfires, severe winters, no natural defence |
| **E10** | Volcanic Island Streams | Island streams and springs | ●● | ●● | ●●● | ●● | Sea isolation protects; fertile ash soils | Eruptions, tsunamis, earthquakes, cyclones |
| **E11** | Karst Springs Plateau | Springs, caves, underground rivers | ●● | ●●● | ●●● | ● | Caves for shelter; limestone for building | Flash floods, sinkholes, landslides |
| **E12** | Glacial Meltwater Valley | Glacier-fed rivers and lakes | ● | ●● | ●● | · | Very defensible; hardy people (Hard mode) | Glacial lake outbursts, avalanches, extreme winters |

**Starting resources.** Each environment also rolls hidden deposits revealed later: **copper, tin, iron, coal, oil, uranium, precious stones (jade, lapis, etc.), salt**. Mountainous and volcanic environments roll more ores; deltas and floodplains roll fewer ores but more fertile land. Missing resources must be obtained by trade or conquest — a powerful source of later decisions.

### 5.2 Geological setting

| Roll | Setting | Chance (default) | Effects |
|---|---|---|---|
| G1 | **Stable ground** | 50% | No earthquakes, eruptions or tsunamis (except rare distant events) |
| G2 | **Plate boundary** | 25% | Earthquakes ×2; tsunamis possible if coastal; mountains nearby → more ores |
| G3 | **Volcanic zone** | 15% | Eruptions possible; ash makes soil very fertile (+food); obsidian; hot springs |
| G4 | **Volcanic zone on a plate boundary** | 10% | All of G2 + G3; highest disaster risk, richest soils |

Environment E7 (Rift Valley Lakes) and E10 (Volcanic Island) always roll G3 or G4. Mountain Valleys (E3) roll G2/G4 twice as often.

### 5.3 Climate list

| Code | Climate | Typical features | Agriculture | Health | Typical hazards |
|---|---|---|---|---|---|
| **C1** | Tropical rainforest | Hot, wet all year | Tubers, fruit; grains hard | Many tropical diseases | Floods, landslides |
| **C2** | Tropical monsoon | Hot; one huge rainy season | Rice, very productive | Fevers in wet season | Monsoon failure, floods, cyclones |
| **C3** | Tropical savanna | Wet and dry seasons | Millet, sorghum, herding | Moderate | Drought, wildfire, locusts |
| **C4** | Hot desert | Very dry, hot | Only with river or oasis | Few diseases, heat stress | Drought, sandstorms, heatwaves |
| **C5** | Semi-arid steppe | Dry grassland | Herding; dry farming | Low disease | Drought, severe winters, dust |
| **C6** | Mediterranean | Dry summers, mild wet winters | Wheat, olives, vines | Good | Wildfire, drought |
| **C7** | Humid subtropical | Hot humid summers, mild winters | Rice, wheat, cotton | Moderate | Floods, cyclones, heatwaves |
| **C8** | Oceanic | Mild, wet, cloudy | Wheat, barley, pasture | Good | Storms, cool summers |
| **C9** | Humid continental | Hot summers, cold winters | Wheat, maize-like crops | Good | Severe winters, droughts |
| **C10** | Subarctic | Long cold winters, short summers | Very limited | Good (few pathogens) | Extreme cold, crop failure |
| **C11** | Highland / Alpine | Cool, thin air, variable | Terraces; hardy crops, herding | Altitude adaptation | Avalanches, frost, landslides |
| **C12** | Tundra | Frozen most of the year | Almost none (Hard mode) | Few pathogens | Extreme cold, starvation |

### 5.4 Environment × climate compatibility

The climate roll only picks from combinations that make sense. **●** = common (normal weight), **○** = rare (low weight), **—** = impossible.

| Environment | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 | C10 | C11 | C12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **E1** River Valley Floodplain | ○ | ● | ● | ○ | ● | ● | ● | ● | ● | ○ | — | — |
| **E2** River Delta | ● | ● | ● | ● | ○ | ● | ● | ○ | ○ | ○ | — | ○ |
| **E3** Mountain Valley | ○ | ○ | ○ | — | ○ | ● | ● | ● | ● | ○ | ● | — |
| **E4** Great Lakeshore | ○ | ○ | ● | — | ○ | ○ | ● | ● | ● | ● | ○ | — |
| **E5** Coastal Estuary | ● | ● | ● | ○ | ○ | ● | ● | ● | ● | ○ | — | ○ |
| **E6** Desert River Corridor | — | — | ○ | ● | ● | ○ | — | — | — | — | — | — |
| **E7** Rift Valley Lakes | ○ | ○ | ● | — | ○ | ○ | ○ | — | — | — | ● | — |
| **E8** Rainforest River Basin | ● | ● | ○ | — | — | — | — | — | — | — | — | — |
| **E9** Steppe River | — | — | ○ | ○ | ● | — | — | — | ● | ○ | — | — |
| **E10** Volcanic Island Streams | ● | ● | ○ | — | — | ○ | ● | ● | — | ○ | ○ | ○ |
| **E11** Karst Springs Plateau | ○ | ● | ○ | — | — | ● | ● | ○ | ○ | — | ○ | — |
| **E12** Glacial Meltwater Valley | — | — | — | — | — | — | — | ○ | ○ | ● | ● | ● |

![Figure 4 — Environment × climate compatibility](figures/fig04_env_climate_matrix.png)

### 5.5 Base hazard likelihood by environment

The chart below shows the **base** likelihood of each natural hazard for each environment. In play, this base is multiplied by climate and geology modifiers (§9.1). Hazards marked * depend on the geological roll: on stable ground they are near zero regardless of environment.

![Figure 5 — Base natural-hazard likelihood by environment](figures/fig05_hazard_matrix.png)

### 5.6 Difficulty

| Difficulty | Typical starts |
|---|---|
| **Gentle** | E1, E2, E4, E5 with C2, C6, C7, C8 on stable ground |
| **Standard** | Any common combination |
| **Harsh** | E6, E9, E10, E12; climates C4, C10, C11; geology G4 |
| **Brutal** (optional) | Tundra (C12) or Glacial Valley + Volcanic + Plate boundary |

---

## 6. Dawn of Humanity: Opening & First Decisions

### 6.1 Opening narrative

> *"They walk upright now, a few dozen of them, along the water's edge. They shape stones by striking one against another. They have learned to keep fire alive through the night — and the night is less frightening for it. What they do next is up to you."*

**Starting state**

| Parameter | Start value |
|---|---|
| Population | 40 (one band) |
| Technologies | Simple Stone Tools (10), Controlled Fire (10) → **T = 20** |
| Economy | Self-sufficiency (100) × Prosperity 1.0 → **E = 100** |
| Political system | Kin Band · Institutional points 10 · Stability 60 |
| Ecology | By environment: 65–95 (§3.5.1) |
| Tags | *Fire Keepers* (basic) |

### 6.2 Decision 1 — How do we feed ourselves?

This is the most important early decision. It sets the first research focus and creates a long-lasting **Livelihood Tag**.

The original concept lists three options (Hunting, Gathering, Farming). This document adds three more: **Fishing & Shoreline Foraging** (every start has water), **Following the Herds** (a mobile path that leads toward pastoralism and later horse cultures), and **Mixed Foraging** (no specialization, more resilient). Farming at this stage is renamed **Tending Wild Plants**, because true agriculture only arrives in the Neolithic.

![Figure 6 — Decision 1 and how each path ripples forward](figures/fig06_dawn_choice_tree.png)

| Option | Immediate effects | Research focus (×1.5) | Tag gained | Long-term ripple |
|---|---|---|---|---|
| **A. Hunting** | P +5% (protein); injury events more likely | **Weapons**: Wooden Spear → Stone-tipped Spear → Spear-thrower → Bow | *Hunter Tradition* | Military +; favours "strongest hunter" leadership; risk of **Overhunting** event (big game declines) if population grows; later bonus to cavalry/archery |
| **B. Gathering** | P +3%; Stability +5 (shared work) | **Everyday tools**: Baskets, Grinding Stones, Bone Needles, Cordage | *Plant Lore* | Herbal medicine unlocks early (Medicine RP +); higher chance of discovering agriculture; more egalitarian institutions |
| **C. Tending Wild Plants** (proto-farming) | P +6%, but nutrition lower (disease events +); population more settled | **Agricultural tools**: Digging Stick, Stone Sickle, Storage Pits | *Early Tillers* | Neolithic arrives sooner; drought hits harder; settled villages attract raids; earlier inequality |
| **D. Fishing & Shoreline Foraging** | P +5%; food stable year-round | **Navigation**: Harpoons, Fish Hooks, Nets, Rafts | *Water People* | Boats and sea/river trade early; flood and tsunami exposure +; first contact with distant peoples comes sooner (trade *and* disease) |
| **E. Following the Herds** | P +2%; immune to most *local* disasters (mobile) | **Tracking & animal lore**: Traps, Hide Clothing, Tents | *Wanderers* | Animal domestication and herding unlock early; horse riding (if horses exist) early; settled-life techs slower; strong nomadic military later |
| **F. Mixed Foraging** | P +3%; no penalties | All branches ×1.1 | *Generalists* | Resilient to famine (−50% famine damage); no specialization bonuses; flexible later choices |

**Availability notes**
- *Following the Herds* is strongest in E9 (Steppe), C3 (Savanna), C5 (Steppe) and C10/C12 (reindeer-like herds). In rainforest (E8) it is replaced by *Forest Roaming* (similar, but no herding bonus).
- *Fishing* gives double benefit in E2, E4, E5, E10.

### 6.3 Paleolithic decisions (Decisions 2–7)

The order of Decisions 2–7 is partly random; some only appear when conditions are met.

**Decision 2 — Who leads the band?**

| Option | Effects | Tag / Unlock |
|---|---|---|
| The strongest hunter | Military +; Stability −5 when he dies (succession) | *Chief's Rule* → leads to Chiefdom |
| A council of elders | Stability +10; Research (Knowledge) +; slower reactions to crises | *Elder Wisdom* → leads to Tribal Council |
| The one who speaks to spirits (shaman) | Stability +5; Ideology *Shamanism* unlocked | *Spirit Guides* → leads to Theocratic paths |
| No single leader; we decide together | Stability +5 now, −5 when population > 150 | *Egalitarian Band* → leads to Consensus/Assembly paths |

**Decision 3 — Do we stay or move?**

| Option | Effects | Tag / Unlock |
|---|---|---|
| Stay by the water all year | P growth +; local disasters hit fully | *Rooted* → Neolithic prerequisite met faster |
| Move between seasonal camps | Balanced; disaster damage −25% | *Seasonal Round* |
| Keep moving, follow the food | Disaster damage −50%; P growth −; settled techs slower | *Wanderers* (stacks) |

**Decision 4 — What is fire for?**

| Option | Effects | Tag / Unlock |
|---|---|---|
| Cooking and warmth | P +3% (better nutrition), Health + | Cooking tech |
| Shaping the land (fire-stick burning to drive game, clear brush) | Food +; Wildfire events + in dry climates | *Land Shapers* → agriculture easier |
| A sacred flame that must never die | Stability +10; Ideology *Fire Cult* | *Keepers of the Flame* → priesthood later |
| Hardening wood and tools | Weapons RP +; Tools RP + | Fire-hardened Spear tech |

**Decision 5 — Strangers at the river** *(appears after first contact event)*

| Option | Effects | Tag / Unlock |
|---|---|---|
| Exchange gifts | Economy: **Barter** milestone possible (+150); disease exchange risk | *Open Hands* |
| Watch, but avoid them | No change; contact repeats later | — |
| Drive them away | Military +; Stability +5; future relations hostile | *Wary of Outsiders* |
| Invite them to join us (intermarriage) | P +20–40%; Stability −5 for 2 turns; new tech chance | *Blended Kin* |

**Decision 6 — How do we treat our dead?**

| Option | Effects | Tag / Unlock |
|---|---|---|
| Bury them with goods | Stability +5; Ideology *Ancestor Veneration* | Ornament crafting RP + (→ Neolithic trigger) |
| Paint their stories on cave walls | Knowledge RP +; Cave Art tech | *Storytellers* |
| Return them to nature | No cost | — |

**Decision 7 — A good season leaves extra food**

| Option | Effects | Tag / Unlock |
|---|---|---|
| Dry and store it | Famine resistance +; Storage Pits tech | *Planners* |
| Hold a great feast | Stability +10, P +2% | *Feast Givers* (later: gift economy, chiefly power) |
| Trade it to neighbours | Economy: Barter progress; contact + | *Traders* |

### 6.4 Neolithic transition

The Neolithic begins when **Ground/Polished Stone Tools** or **Jade/Gemstone Ornaments** first appear. Either can come from research (Tools branch / Ornament crafting) or from an event, e.g.:

> *"A young woman spends a whole winter rubbing an axe-head against wet sandstone. In spring it shines like still water — and it cuts better than any flaked blade."*

On entering the Neolithic: true agriculture and animal domestication become researchable, the decision pool changes, and the Political system can move from Band to Tribe or Chiefdom.

---

## 7. Decision Catalogue by Era

Each era has a **pool of decisions**. The game picks the next decision from the pool based on what has happened (a decision about irrigation only appears once there are fields; a decision about plague only appears after a plague). Most eras play 5–9 decisions. The tables below give each option's main effects and its lasting ripple.

**Effect shorthand:** P = population · T = technology / research · E = economy (milestone or Prosperity) · G = politics (institutions or Stability) · *Tag* = lasting trait. Full notation in §23.

### 7.1 Neolithic

**N1 — The great shift: how fully do we commit to farming?**

| Option | Effects | Ripple |
|---|---|---|
| Full agriculture, settled villages | P growth ×1.5; Agriculture RP ×1.5; Stability −5 (new disputes) | *Farmers*; famine and crop disease events +; raids on granaries +; land-ownership decision follows |
| Agro-pastoral mix (fields + herds) | P growth ×1.25; resilient food base | *Mixed Farmers*; zoonotic disease risk + (animals close to people) |
| Pastoral nomadism | P growth ×1.1; mobility; Military + | *Herders*; horse domestication early (if available); conflict with farmers later |
| Remain foragers | No growth bonus; Stability +5; Health + | *Foragers* (Hard path); may later be pushed out by farming neighbours |

**N2 — Which crops do we favour?** *(options depend on climate)*

| Option | Best climates | Effects | Ripple |
|---|---|---|---|
| Wheat / barley-type grains | C5, C6, C8, C9 | Storable surplus → taxation easier | Bread, beer; early state formation |
| Rice | C2, C7 | Highest food per area; heavy labour | Water management required; dense population; fevers + |
| Millet / sorghum | C3, C5 | Drought-tolerant | Lower surplus but stable |
| Tubers and fruit trees | C1, C2, C8 | Little storage | Hard to tax → slower state formation |
| Hardy highland crops & terraces | C11, E3 | Terrace construction tech | Very stable; isolated |

**N3 — Who owns the land?**

| Option | Effects | Ripple |
|---|---|---|
| The whole village | Stability +10; Economy growth slower | *Commons*; egalitarian political paths |
| Each clan | Balanced | *Clan Lands*; clan rivalries |
| The chief allots it | G: Leadership institution; inequality + | *Chiefly Power* → Chiefdom; later aristocracy |

**N4 — Taming the water**

| Option | Effects | Ripple |
|---|---|---|
| Dig irrigation ditches | Food +30%; Construction RP + | In arid climates (C4, C5): **Salinization** event queued 3–6 turns later; requires organized labour → institutions + |
| Rely on natural floods | No cost | Flood and drought swings hit fully |
| Build terraces and cisterns | Food +15%; landslide damage −50% | Strong in E3, E11 |

**N5 — Makers and specialists**

| Option | Effects | Ripple |
|---|---|---|
| Let skilled people make pots, cloth and tools full-time | Tools RP +; Pottery Kilns tech sooner | *Artisans* → **Workshop** milestone (+80) later; inequality + |
| Everyone farms | Food security + | Slower craft tech |

**N6 — The surplus problem**

| Option | Effects | Ripple |
|---|---|---|
| Central granary under the chief | Famine resistance +; G + | *Redistributive Chief* → Chiefdom / early kingship |
| Each family keeps its own | Stability + | Market exchange grows → Barter, then Currency |
| Trade it to other villages | E: **Barter** (+150) if not yet; contacts + | Trade-route Tags; disease exposure + |

**N7 — Sacred places**

| Option | Effects | Ripple |
|---|---|---|
| Raise great stones / build a temple mound | Stability +10; Construction RP +; Astronomy RP + | *Monument Builders*; priesthood emerges |
| Household spirits and shrines | Stability +5 | Decentralized religion |
| A priesthood that reads the sky | Calendar sooner | *Priest Class* → theocratic paths, Medieval trigger later |

**N8 — Defence of the village**

| Option | Effects | Ripple |
|---|---|---|
| Palisades and ditches | Raid damage −50% | *Walled* |
| A band of full-time warriors | Military +; Stability −5 | *Warrior Elite* → aristocracy |
| Alliance with nearby villages | Stability +; contacts + | *Confederated* → tribal confederation |

### 7.2 Bronze Age

**B1 — Copper and tin are rarely found together.** *(appears if tin is not local)*

| Option | Effects | Ripple |
|---|---|---|
| Send trading expeditions | E: Prosperity +; Navigation RP + | Long-distance trade network; dependence on partners (trade collapse risk) |
| Conquer the mines | Military test; if successful, full control | *Conquerors*; resistance events |
| Use arsenical copper instead | Works, but lower quality; Health − (arsenic) | Slower metallurgy |

**B2 — What is writing for?**

| Option | Effects | Ripple |
|---|---|---|
| Counting grain and taxes | G: Bureaucracy sooner; E + | *Scribes*; strong state |
| Recording prayers and omens | Stability +; religion stronger | *Sacred Texts* |
| Recording laws | G: **Written Law** (+150) | *Rule of Law* tradition |
| Keep writing secret to an elite | Knowledge RP −; elite power + | Literacy stays low |

**B3 — Who rules the cities?**

| Option | Effects | Ripple |
|---|---|---|
| A king | Military +, efficiency +; succession crises | → Early Monarchy |
| Priest-kings | Stability +; Knowledge RP + (astronomy) | → Theocracy; Medieval trigger easier |
| A council of city elders | Stability +; slower wars | → City-state republic paths |
| A league of cities | Trade +; weaker defence | → Confederation |

**B4 — Who does the heavy work?**

| Option | Effects | Ripple |
|---|---|---|
| Seasonal labour duty for all (corvée) | Construction RP +; Stability −5 | Monumental projects possible |
| Captives and slaves | Short-term E + and Construction +; Stability −; revolt events + | *Slave Economy*: labour-saving innovation slower (Tools/Energy RP −20%) until abolished; abolition decision later |
| Paid labour (needs Currency) | E +; Stability + | Wage labour tradition; faster economic milestones |

**B5 — Expansion**

| Option | Effects | Ripple |
|---|---|---|
| Conquer neighbours, build an empire | P +, E + if successful; Stability − | → Early Empire; overstretch and rebellion events |
| Trade league and marriage alliances | E +; Stability + | Peaceful growth; vulnerable to aggressive neighbours |
| Fortify and defend | Military defence +; growth slow | *Fortress State* |

**B6 — Measuring value**

| Option | Effects | Ripple |
|---|---|---|
| Standard weights of silver | E: **Currency** (+200) | Markets and debt |
| Keep barter and gifts | Stability + | Slower economy |
| Temple-run storage and credit | G +, E + | Proto-banking (helps **Banking** milestone later) |

**B7 — The horse** *(if horses or similar mounts exist)*

| Option | Effects | Ripple |
|---|---|---|
| Breed horses for chariots | Military ×1.3 vs infantry | Chariot aristocracy |
| Breed for riding and herding | Mobility +; trade + | Cavalry later |
| Ignore | — | Vulnerable to nomad cavalry |

### 7.3 Classical / Iron Age

**I1 — Iron is cheap and everywhere. Who gets it?**

| Option | Effects | Ripple |
|---|---|---|
| Arm the common people (citizen soldiers) | Military +; Stability + | *Citizen Army* → republic/democratic paths |
| Elite professional army | Military ++; Stability −5; E − | *Standing Army* → empire / coups |
| Tools first: iron ploughs and axes | Food +20%; Agriculture RP + | Forests cleared; land expands |

**I2 — The philosophers** *(may itself be the era trigger)*

| Option | Effects | Ripple |
|---|---|---|
| Patronize schools of thought | Knowledge RP ×1.5; ideologies unlock faster | *Academies*; rulers may be criticized (Stability −5 occasionally) |
| Tolerate them | Knowledge RP ×1.2 | Balanced |
| Silence dangerous ideas | Stability +10; Knowledge RP −30% | *Orthodoxy*; brain drain events |

**I3 — The shape of the state**

| Option | Effects | Ripple |
|---|---|---|
| Republic | Stability +; E + | Factional strife events; can drift to empire |
| Direct democracy of citizens | Knowledge +; Stability volatile | Demagogue events |
| Bureaucratic empire | G ++; Military +; scale bonus | Corruption and succession crises |
| Confederation of peoples | Stability +; Military − | Secession possible |
| Rule of a strong man (tyranny) | Fast decisions; Stability −10 later | Coups |

**I4 — Law**

| Option | Effects | Ripple |
|---|---|---|
| A public written code for all | G +; Stability + | *Rule of Law* |
| Customary law held by nobles | Elite power + | Inequality + |
| Law as divine command | Stability +; Medieval trigger easier | *Sacred Law* |
| Strict legalism: harsh rewards and punishments | G ++; Stability −; efficiency + | Rebellion after ruler's death more likely |

**I5 — Great works**

| Option | Effects | Ripple |
|---|---|---|
| Road network | E +; Military mobility +; trade + | Also spreads disease faster |
| Aqueducts and baths | P +, Health + | Sanitation tradition |
| Great wall / frontier forts | Nomad raid damage −60% | E − (upkeep) |
| War and merchant fleet | Navigation RP +; sea trade + | Overseas colonies later |

**I6 — Citizenship**

| Option | Effects | Ripple |
|---|---|---|
| Extend it to conquered peoples | Stability + long-term; P + | Integration Tag |
| Keep it for the founders | Stability − among subjects | Revolts in provinces |

**I7 — A road across the world** *(after contact with distant civilizations)*

| Option | Effects | Ripple |
|---|---|---|
| Join long-distance trade (silk-road type) | E Prosperity +0.2; new crops and techs | Exotic disease events + (exogenous epidemics) |
| Control and tax it | E +; Military needed | Wars over trade routes |
| Stay apart | Safe from foreign disease | Tech diffusion slower |

### 7.4 Medieval

**M1 — Crown and altar** *(may itself be the era trigger)*

| Option | Effects | Ripple |
|---|---|---|
| The Church stands above the crown | Stability +10; Knowledge preserved in religious houses | *Theocratic Order*; investiture conflicts |
| The king rules by divine right | G +; Stability + | *Divine Right*; absolutism later |
| A balance of the two | Stability +5 | Long power struggles; easier Reformation |

**M2 — Land and loyalty**

| Option | Effects | Ripple |
|---|---|---|
| Feudal vassals hold the land | Military (knights) +; G − (decentralized) | *Feudal*; private wars |
| Central bureaucracy and exams | G ++; Knowledge + | *Scholar Officials*; resistant to change |
| Free cities with charters | E +; trade + | *Burghers* → merchant republics, banking |

**M3 — Keepers of knowledge**

| Option | Effects | Ripple |
|---|---|---|
| Monasteries and scriptoria | Knowledge preserved; slow growth | — |
| Found universities | Knowledge RP ×1.3 | *Scholastics* → Scientific Method later |
| Knowledge only for clergy | Stability +; Knowledge RP − | Reformation more violent later |

**M4 — Heresy**

| Option | Effects | Ripple |
|---|---|---|
| Tolerate and debate | Knowledge +; Stability −5 | *Tolerant* → Enlightenment easier |
| Inquisition | Stability +5 short-term; Knowledge −; brain drain | *Persecutor*; religious wars later |
| Exile the dissenters | Stability +; P − | Exiles may found a rival state |

**M5 — Merchants**

| Option | Effects | Ripple |
|---|---|---|
| Guilds control crafts | Quality +; innovation − | Stable workshops |
| Merchant banks and bills of exchange | E: **Banking** (+300) | *Financiers*; debt crises |
| Seasonal trade fairs | E Prosperity + | Contact and disease + |

**M6 — The new weapon** *(after gunpowder appears)*

| Option | Effects | Ripple |
|---|---|---|
| Adopt cannons and firearms | Military ++ ; castles obsolete | Centralization +; feudal power declines |
| Keep knights and castles | Feudal stability | Vulnerable to gunpowder armies |
| Use it for fireworks and mining | E +; Construction + | Late military adoption |

**M7 — The Great Death** *(after a plague event)*

| Option | Effects | Ripple |
|---|---|---|
| Quarantine ports and cities | Death toll −40%; E − | Public health tradition; Medicine RP + |
| Pray and hold processions | Stability +; death toll + | Faith shaken afterwards |
| Blame outsiders | Stability + briefly; P −; minorities flee | *Scapegoating*: Knowledge and E − for several turns |
| *After the plague (automatic)* | Labour scarcity: wages +, serfdom weakens | E +, G change |

### 7.5 Enlightenment

**R1 — The printed word**

| Option | Effects | Ripple |
|---|---|---|
| Free press | Knowledge RP ×1.4; Stability −5 | Revolutions more likely; science faster |
| Licensed printers | Balanced | — |
| Censorship | Stability +; Knowledge RP − | Underground press; sudden revolutions |

**R2 — Science**

| Option | Effects | Ripple |
|---|---|---|
| Royal academy of sciences | Knowledge +; G + | Steam engine prerequisites faster |
| Private patrons and societies | Knowledge +; E + | Inventor events + |
| Church oversight of natural philosophy | Stability +; Knowledge − | Conflicts with scientists |

**R3 — Beyond the sea** *(requires ocean-going ships)*

| Option | Effects | Ripple |
|---|---|---|
| Overseas colonies | E: **Overseas Colonization** (+400); P +; new crops | *Colonial Power*: resistance and revolt events; later decolonization decisions; Stability cost in Atomic Age; diseases exchanged in both directions |
| Overseas trade network (trading posts, treaties, consulates — no conquest) | E: **Overseas Trade Network** (+400); Stability +10; G: **Commercial Treaties & Consulates** (+150) | *Trusted Partner*: trade partners friendlier, war events with them −50%; diplomacy options + ; disease exchange still happens |
| Stay home | Stability + | Falls behind in navigation and trade |

> *Design note:* Both overseas paths give the same economic value (+400). Colonization adds population and resources but brings resistance, independence wars and later political costs; the trade network adds political stability and institutions instead. A civilization may take both.

**R4 — Sovereignty**

| Option | Effects | Ripple |
|---|---|---|
| Absolute monarchy | G +; Stability high while ruler is capable | Revolution risk rises with literacy |
| Constitutional monarchy | G: **Constitution** (+300); Stability + | Parliamentary politics |
| Revolution and republic | Stability −30 for 2 turns, then + | *Revolutionary Tradition*; ideologies spread |

**R5 — Wealth of nations**

| Option | Effects | Ripple |
|---|---|---|
| Mercantilism: protect, hoard gold | E short-term +; trade wars | — |
| Free trade | E Prosperity +; inequality + | — |
| Joint-stock companies and a stock exchange | E: **Exchange** (+400) | Speculative bubble events |

**R6 — Faith and the state** *(may itself be the era trigger)*

| Option | Effects | Ripple |
|---|---|---|
| Religious tolerance | Stability + long-term; Knowledge + | Immigration of skilled minorities |
| One state church | Stability +5 | Dissenters emigrate |
| Wars of religion | Stability −20, P −; then settlement | Secularism becomes likely |

### 7.6 Industrial

**X1 — Energy**

| Option | Effects | Ripple |
|---|---|---|
| Coal everywhere | E ++; Energy RP + | Pollution, lung disease; later **climate change** chain |
| Water and wind power | E +; clean | Slower growth, geography limited |
| Wood (if forests remain) | E +; deforestation | Timber crisis event |

**X2 — The factory floor**

| Option | Effects | Ripple |
|---|---|---|
| Laissez-faire | E ++; Stability −; child labour | Labour unrest; socialist ideas spread fast |
| Factory acts and inspections | E +; Stability + | Reformist tradition |
| Recognize unions | Stability +; E growth − | Social democracy available later |

**X3 — The city problem**

| Option | Effects | Ripple |
|---|---|---|
| Sewers and clean water | Cholera/typhoid −70%; P + | Public health Tag |
| Let cities grow on their own | E + now | Epidemics in slums |
| Garden cities and planning | Stability +; E − | — |

**X4 — Education**

| Option | Effects | Ripple |
|---|---|---|
| Free schooling for all | Knowledge RP ×1.4 after 2 turns; fertility − (later) | Mass politics; ageing sooner |
| Elite universities only | Knowledge +; inequality + | — |
| Church schools | Stability +; Knowledge + | — |

**X5 — Empire**

| Option | Effects | Ripple |
|---|---|---|
| Expand colonial empire | E +; Military + | Rival great-power wars; colonial uprisings |
| Free trade empire of influence | E + | Rival tensions |
| Give up colonies early | Stability −5 now; less conflict later | — |

**X6 — The red flag** *(after socialist movements appear)*

| Option | Effects | Ripple |
|---|---|---|
| Reform: pensions, insurance, votes | Stability +; E − slightly | Welfare state later; Social democracy |
| Suppress | Stability + short-term; revolution risk + | Authoritarian paths |
| Revolution | Political system → Socialist state | Planned economy options |
| A nationalist answer | Stability +; Military + | Ultranationalist / authoritarian paths; war risk ++ |

**X7 — Mass production** *(requires electricity + interchangeable parts)*

| Option | Effects | Ripple |
|---|---|---|
| Assembly lines | E: **Mass Assembly-line Production** (+400) | Consumer society |
| Craft-quality production | E + | Smaller industrial base |

### 7.7 Atomic

**A1 — The bomb** *(the era trigger — the player's own first bomb)*

| Option | Effects | Ripple |
|---|---|---|
| Build a deterrent arsenal | Military ++; E − | Arms race; **nuclear crisis** events |
| No first use + small deterrent | Balanced | — |
| Disarm and lead treaties | Stability +; G: International Treaties (+400) | Vulnerable if rivals cheat |
| Share with allies | Alliance + | Proliferation events |

**A2 — Peaceful atom?**

| Option | Effects | Ripple |
|---|---|---|
| Nuclear power programme | E +; Energy RP + | Reactor accident risk (small) |
| Stay with fossil fuels | E + | Climate change accelerates |
| Mixed portfolio | Balanced | — |

**A3 — The social contract**

| Option | Effects | Ripple |
|---|---|---|
| Welfare state | Stability +; Health +; E growth − | Social democracy; pension pressure when population ages |
| Free market with minimal state | E ++; inequality + | Booms and busts larger |
| Centrally planned economy | G ++; E stable but slow; Knowledge (state science) + | Stagnation events later |

**A4 — The world divides into blocs**

| Option | Effects | Ripple |
|---|---|---|
| Join a bloc | Security +; trade within bloc | Proxy wars |
| Non-aligned | Freedom of action; aid from both sides | Pressure events |
| Build a supranational union with neighbours | G: Supranational institutions +; E + | Sovereignty debates |

**A5 — Colonies demand freedom** *(if Colonial Power)*

| Option | Effects | Ripple |
|---|---|---|
| Grant independence peacefully | E − now; Stability + later | Friendly trade partners |
| Fight to keep them | Military −, E −, Stability −− | Long wars; moral crisis |

**A6 — The race to space**

| Option | Effects | Ripple |
|---|---|---|
| Invest heavily | Knowledge ++; E − | Satellites → GPS, computing faster |
| Modest programme | Balanced | — |
| Skip | E + | Information Age slower |

**A7 — Silent spring** *(after pollution events)*

| Option | Effects | Ripple |
|---|---|---|
| Environmental regulation | Health +; E − slightly | Clean industry |
| Ignore | E + | Pollution and climate events ++ |

### 7.8 Information

**D1 — Who governs the network?**

| Option | Effects | Ripple |
|---|---|---|
| Open internet | Knowledge ++; E ++; misinformation events + | — |
| Regulated by law | Balanced | — |
| National firewall | Stability +; Knowledge −; G + | Surveillance state path |

**D2 — Data and privacy**

| Option | Effects | Ripple |
|---|---|---|
| Strong privacy rights | Stability +; E − slightly | Trust in institutions + |
| Data as an economic resource | E ++; AI data + | Privacy scandal events |
| State data collection | G +; Stability (control) + | Dissent goes underground |

**D3 — Globalization**

| Option | Effects | Ripple |
|---|---|---|
| Embrace | E Prosperity +0.3 | Supply shocks, inequality, populism events |
| Protect local industry | Stability +; E − | Trade wars |

**D4 — Machines that work alone**

| Option | Effects | Ripple |
|---|---|---|
| Invest in automation | E: **Unmanned Automated Production** (+500) | Job displacement; Stability − unless retraining |
| Protect jobs | Stability +; E − | Slower AI Age |
| Automation + retraining / income support | Stability +; E + | Expensive; requires high E |

**D5 — An ageing society** *(when ageing conditions are met; §14.4)*

| Option | Effects | Ripple |
|---|---|---|
| Open immigration | P +; E +; Stability −/+ | Cultural integration events |
| Pro-family policies | Fertility + slowly; E − | — |
| Raise retirement age | E +; Stability − | — |
| Robots and AI for care | Requires automation; E − now | Ageing penalty −50% |

**D6 — The warming world** *(if fossil fuels were heavily used)*

| Option | Effects | Ripple |
|---|---|---|
| Rapid shift to renewables | E − now; disasters reduced later | Green tech Tags |
| Carbon pricing | Balanced | — |
| Adapt (sea walls, new crops) | E − steady | Disasters still rise |

**D7 — The road to thinking machines**

| Option | Effects | Ripple |
|---|---|---|
| Open research | Knowledge ++; AI Age sooner | Misuse events |
| Corporate labs | E ++; AI Age sooner | Concentration of power |
| State programme | G +; steady | Slower but controlled |
| Strict caution | Stability +; AI Age later | Safer transition |

When the first **Large Language Model** appears, the game is won (§16).

---

## 8. The Ripple Effect System

Ripple effects are what make a choice in turn 3 matter in turn 40. They work through three mechanisms.

### 8.1 Tags (lasting traits)

A **Tag** is a named trait attached to the civilization, such as *Hunter Tradition*, *Water People* or *Scribes*. Tags:

- **modify parameters** (e.g. *Hunter Tradition*: Military +10%);
- **change event weights** (e.g. *Water People*: sea-contact events ×2, tsunami damage ×1.2);
- **unlock or lock options** in later decisions (e.g. *Wanderers* unlocks "Ride out to meet the invaders" but locks "Build walls");
- **evolve** into stronger or different Tags (e.g. *Hunter Tradition* → *Warrior Culture* → *Martial Aristocracy*);
- **fade** if not reinforced (most Tags lose one level of strength every ~2 eras unless a later choice reinforces them).

Tags have up to **three levels** (I–III). A Tag at level III is a defining identity and is hard to change.

### 8.2 Delayed consequences

Some choices put an event in a **consequence queue** with a delay and a probability:

| Cause | Delayed consequence | Delay | Chance |
|---|---|---|---|
| Irrigation in arid climate | Soil salinization (food −25%) | 3–6 turns | 60% |
| Heavy hunting with growing population | Megafauna decline (Hunting food −40%) | 2–4 turns | 50% |
| Domesticating animals | First zoonotic epidemic | 2–5 turns | 40% |
| Slave economy | Great slave revolt | 2–8 turns | 35% per era |
| Conquest of neighbours | Rebellion in conquered lands | 1–4 turns | 50% |
| Coal-based industry | Urban smog → climate change chain | 3–10 turns | 80% |
| Colonization | Independence wars | Next era | 70% |
| Free schooling + urbanization | Falling fertility → ageing | 3–6 turns | 90% |
| Suppressing philosophers | Brain-drain event | 1–3 turns | 40% |

### 8.3 Cross-parameter cascades

Parameters push each other every turn (see Figure 2):

- **Food surplus → Population ↑ → more labour → Economy ↑ → more research → Technology ↑**
- **Population ↑ without enough food → famine → Stability ↓ → revolt → Economy ↓**
- **Density ↑ → disease risk ↑**; disease → Population ↓ but **Medicine RP ↑** (the people learn from suffering)
- **Inequality ↑ → Stability ↓**, unless institutions (G) are strong
- **Stability** is a multiplier on growth, research and military — when it falls below 30, almost everything slows.

### 8.4 Ripple display

After every decision, the game shows a short **Ripple panel**:

> *Immediate:* Population +5%, Weapons research ×1.5
> *New Tag:* Hunter Tradition I
> *Echoes:* "The great beasts will not last forever." (a delayed consequence has been queued; the player sees a hint, not the exact timing)

---

## 9. Random Events

![Figure 7 — How a random event is chosen](figures/fig07_event_generation.png)

### 9.0 How events are generated

Between two decisions, the game draws **0–2 events** (usually 1). Each event in the library has:

- an **era window** (earliest and latest era it can happen);
- **conditions** (environment, climate, geology, technologies, Tags, parameter thresholds);
- a **base weight**, multiplied by modifiers.

> **Event weight = Base × Environment × Climate × Geology × Era fit × State modifiers × Tag modifiers**

Ecology is one of the state modifiers: when it is Strained or worse, floods, droughts, landslides, desertification and epidemics become more likely (§3.5.3).

Events in the consequence queue (§8.2) are checked first. The game also guarantees variety (the same event cannot fire twice in a row) and a balance of good and bad news (after two bad events, the chance of a good event rises).

Most events offer a **small response choice** (e.g. "Flee to the hills" / "Save the granary"), so the player still feels in control during crises.

### 9.1 Natural disasters

| Event | Where it is likely | Eras | Typical effects | Mitigated by |
|---|---|---|---|---|
| **River flood** | E1, E2, E8; monsoon climates | All | P −2–10%; food −; **but** new silt: next harvest +20% | Levees, terraces, flood calendar |
| **Great flood / river course shift** | E2, E1, E8 | All | Settlements lost; E −; possible migration | Canals, engineering |
| **Drought** | E6, E9; C3, C4, C5, C6 | All | Food −20–50%; Stability −; migration | Irrigation, storage, millet |
| **Monsoon failure** | C2 | All | Famine; P −5–15% | Granaries, canals |
| **Earthquake** | G2/G4 | All | P −1–10% (more in dense stone cities); buildings lost | Timber framing, quake-resistant engineering |
| **Volcanic eruption** | G3/G4; E7, E10 | All | P −5–40% locally; later soil fertility +; possible "year without summer" | Monitoring, evacuation |
| **Tsunami** | Coast + G2/G4; E5, E10, E2 | All | Coastal P −5–30%; fleet lost | Warning systems (Information Age) |
| **Tropical cyclone / typhoon** | C1, C2, C7 coasts; E2, E5, E10 | All | P −1–5%; crops −; ships lost | Forecasting, storm shelters |
| **Wildfire** | C3, C5, C6; E9, E7 | All | Food −; Stability − | Firebreaks; *Land Shapers* Tag reduces |
| **Severe winter / blizzard** | C9, C10, C11, C12; E9, E12 | All | P −2–8%; herds lost | Clothing, housing, storage |
| **Landslide / avalanche** | E3, E12, E11 | All | Local P −; roads cut | Terraces, forestry |
| **Glacial lake outburst flood** | E12, E3 | All | Sudden devastating flood | Engineering (late) |
| **Locusts / crop pests** | C3, C4, C5; E6 | Neolithic+ | Food −30–60% | Crop diversity, pesticides (Industrial) |
| **Sandstorms / desertification** | E6, E9; C4, C5 | All | Farmland lost | Tree belts, water management |
| **Sinkhole / cave collapse** | E11 | All | Small local losses | — |
| **Salinization** (delayed) | Irrigated C4, C5, E6 | Neolithic+ | Food −25% permanently until fixed | Drainage, crop change |

**Climate and geology modifiers (examples):** monsoon climates ×2 floods; deserts ×3 droughts; stable ground ×0 earthquakes; volcanic zone ×1 eruptions per era (rare but heavy).

**Disaster responses depend on the state.** Every disaster offers basic responses; others appear with the means to carry them out:

| Response | Available with |
|---|---|
| Open the granaries | Bureaucracy |
| Send the army to help | Standing army |
| Ask for international aid | Atomic Age or later |
| Insurance payouts and rebuilding | Probability & Statistics and a financial system |
| Play the disaster down (stability now, distrust later) | Autocratic systems |

Democracies gain extra Stability from generous relief; theocracies grow more zealous after a disaster. Technologies soften losses: granaries, irrigation and aqueducts for drought; canals and concrete for floods; converter steel for earthquakes; the telegraph, radar and satellites give warning. A damaged Ecology makes wildfires, locusts, storms and glacial lake floods more frequent; terraces, canals, concrete levees, carbon capture and global rewilding lower the risks.

### 9.2 Long-term climate shifts

| Event | Eras | Effects |
|---|---|---|
| Ice-age advance | Paleolithic | Cold climates harsher; migration decision; land bridges open (contact +) |
| Warm, wet optimum | Paleolithic → Neolithic | Food +; agriculture easier (encourages the Neolithic transition) |
| Long drought cycle (centuries) | Neolithic → Classical | Collapse risk for irrigation states; nomad migrations (invasions +) |
| Cold spell after eruption | Any | One to three bad harvests |
| Little ice age | Medieval → Enlightenment | Famines, unrest; but also pushes innovation (Agriculture RP +) |
| Human-caused warming | Industrial+, can start once Ecology falls below 40 | Disasters ×1.2–2.0 per decade; sea-level rise for E2, E5, E10 |

### 9.3 Epidemics

Disease events reduce population but always give **Medicine research points** (and sometimes a technology). Surviving a disease grants a partial **immunity Tag** against future outbreaks of the same type.

| Disease type | Source | Conditions | Eras | Population effect | Medicine gain / other ripple |
|---|---|---|---|---|---|
| **Fever of the wetlands** (malaria-type) | Endogenous | C1, C2, C3, E2, E8; standing water; irrigation | All | −3–10%, recurring | Herbal remedies; later quinine-type drug; *Fever-Hardened* Tag |
| **Animal-borne pox / measles-type** | Endogenous (zoonosis) | Domesticated animals + dense villages | Neolithic+ | −10–30% first time | Variolation idea (Medieval+); later vaccines; **strong immunity** vs. future contacts |
| **Influenza-type** | Endogenous (birds, pigs) | Animal husbandry, trade | Neolithic+ | −2–10% | Quarantine; Atomic+: flu vaccines |
| **Plague** (rodent-borne) | Endogenous or exogenous | Grain stores + trade routes + cities | Bronze+ | −15–50% | Quarantine (Medieval), germ theory (Industrial); labour shortage → wages ↑ |
| **Cholera / typhoid** (water-borne) | Endogenous | Dense cities, poor sanitation, E2 | Classical+ (peak Industrial) | −5–15% | Sanitation; epidemiology tech |
| **Tuberculosis-type** | Endogenous | Crowding, poor housing | Classical+ | Slow drain −1–3%/turn | Antibiotics (Atomic) |
| **Imported epidemic** | **Exogenous** | First contact with distant people, trade, invasion | Bronze+ | −5–30% | If the civilization was isolated a long time: **"virgin soil" epidemic** up to −70% |
| **Novel pandemic** | Exogenous / global | Global trade + air travel | Information | −0.5–2% | Rapid vaccine tech; E −; Stability − (lockdown choice) |

**Response choice examples:** isolate the sick / pray / flee the city / burn the dead / blame outsiders / (later) quarantine, vaccinate, lockdown.

### 9.4 Invasions & conflicts

Outsiders are not always weaker or less advanced.

**Rivals are event actors, not simulated civilizations.** Humanitas is a strategy game, not a tactics game: there are no maps, units or battles to manage. Each rival is a short profile — **era** (usually within one era of the player), **fighting style**, **relationship**, **religion type** and **nuclear status** — that drives events and decisions. The player answers with strategic choices (§15).

**Relationship with each rival** has four states, from closest to most hostile:

| Relationship | Meaning | Typical events |
|---|---|---|
| **Cooperative** | Allies and trade partners | Trade, technology exchange, marriage or treaty alliances, joint defence |
| **Neutral** | Neither friend nor foe; open to both cooperation and competition (co-opetition) | Occasional trade, cautious diplomacy, offers of alliance, mild tension |
| **Competitive** | Rivals who compete but do not seek each other's destruction | Border tension, trade wars, arms races, limited wars, espionage |
| **Irreconcilable** | Mortal enemies | Wars of conquest, raids, religious wars, ultimatums |

Relationships change through decisions and events: the Overseas Trade Network, gifts and alliances move a rival toward *Cooperative*; conquest, religious war, broken treaties and Zeal ≥ 80 against a rival of another religion move it toward *Irreconcilable*.

| Invader type | Typical tech level vs. player | Typical strength | Conditions | Possible outcomes |
|---|---|---|---|---|
| **Raiding band** | Same | Weak | Any; settled villages | Food stolen; defended → Military + |
| **Nomad horse archers** | **Behind** (often 1–2 eras) | **Very strong** vs. infantry & farmers | Steppe (E9, C5) nearby; droughts | Tribute, sack of cities, conquest dynasty; sometimes tech exchange (stirrups, composite bows) |
| **Sea raiders** | Same or behind | Strong on coasts | Coastal (E2, E5, E10); Bronze–Medieval | Coastal towns sacked; leads to "fortify coasts" decision |
| **Mountain tribes** | Behind | Strong defenders | E3 nearby | Border wars; mercenary hire option |
| **Rival kingdom / empire** | Same | Varies | Bronze+ | War, alliance, marriage, vassalage |
| **Charioteer invaders** | Ahead (militarily) | Strong | Bronze Age | Conquest; **chariot tech transferred** |
| **Iron-armed invaders** | Ahead | Strong | Late Bronze/Classical | Conquest; **iron tech transferred** |
| **Gunpowder army** | Ahead | Very strong vs. walls | Medieval–Enlightenment | Sieges fail; adopt firearms decision |
| **Colonial expedition** | **Far ahead** | Very strong; brings disease | Enlightenment–Industrial, if player is ≥1 era behind | Colonization of the player (Stability −−, E drained); later independence chance |
| **Industrial great-power war** | Same | Massive | Industrial–Atomic | P −2–10%; E −; technology +(war research) |
| **Rival nuclear power** | Ahead (has the bomb) | Existential if *Irreconcilable* | Rival reaches Atomic while player is Industrial | Umbrella invitation / deterrence / ultimatum by relationship (§9.4.2); an ultimatum can end the civilization |
| **Nuclear standoff** | Same | Existential | Atomic+ | Crisis decision; a wrong answer can end the game |
| **Cyberattack / hybrid war** | Same or ahead | Economic & political | Information | E −, Stability −; cyber-defence research |

Conflict resolution is described in §15.

#### 9.4.2 The rival's bomb

If a rival builds nuclear weapons while the player has not, the player **does not** enter the Atomic Age.

**Who builds the bomb first?** When the player discovers **Radioactivity**, the nuclear race begins and the game rolls once for each rival:

| Rival's era compared with the player | Chance the rival builds the bomb before the player |
|---|---|
| One era ahead (already Atomic) | Already has it |
| **Same era** (Industrial) | **50%** |
| **One era behind** (Enlightenment) | **5%** — a chance event: *"A rival's scientist discovers the principle of nuclear fission."* The rival builds the bomb and jumps straight into the Atomic Age. (This event is an exception to the anachronism guard.) |
| Two or more eras behind | 0% |

If a rival wins the race, its bomb appears 1–3 turns later, before the player can finish their own. What happens next depends on the relationship with that rival:

| Relationship | Event | What it means |
|---|---|---|
| **Cooperative** | **Invitation under the nuclear umbrella** | Accept: the rival's bomb protects the player — other nuclear powers' ultimatums are blocked and invasions by others are deterred (invasion chance −50%); in return the player joins the rival's bloc (may be drawn into its wars; some decisions follow bloc policy). Decline: no protection; relationship may cool to *Competitive*. |
| **Neutral** | **Deterrence + umbrella offer (co-opetition)** | Nuclear deterrence applies (as for *Competitive*, below), **and** the rival invites the player under its umbrella. Accept: deterrence penalties end, protection as for *Cooperative*, the player joins its bloc, and the relationship moves to *Cooperative*. Decline: deterrence continues; the offer may be repeated later. |
| **Competitive** | **Nuclear deterrence** | No ultimatum. The rival's bomb is a standing threat: Stability −5 while the imbalance lasts, the player cannot start a war against this rival, arms-race pressure (nuclear research ×1.5, Prosperity −0.05/turn if the player chooses to race). If the relationship later turns *Irreconcilable*, an ultimatum becomes possible. |
| **Irreconcilable** | **Nuclear Ultimatum** | Fires within 1–3 turns. The player must answer (below). |

**Answers to a Nuclear Ultimatum**

| Response | Outcome |
|---|---|
| Submit | Civilization survives as a dependent state: political system replaced, Stability −30, Prosperity −0.3; independence possible later |
| Shelter under a cooperative nuclear power's umbrella | Only possible if another nuclear rival is *Cooperative* with the player. The ultimatum is withdrawn; the player joins that power's bloc |
| Race to build our own bomb | Nuclear research ×2; each turn a **pre-emptive strike** roll (25% per turn) until the player's bomb is built — then the situation becomes mutual deterrence |
| Defy | 60% chance of **nuclear annihilation — game over**; otherwise the rival backs down and loses prestige, relationship stays *Irreconcilable* |

### 9.5 Breakthroughs & early discoveries

Some events give a technology **earlier than its normal era**, so long as an *absolute earliest era* and its prerequisites are respected.

| Event | Normally | Can appear as early as | Conditions | Effect |
|---|---|---|---|---|
| **Iron from the sky** (meteoric iron) | Classical | Bronze | A meteorite fall event; metalworking | A few iron items; Iron Smelting RP +50% |
| **Native copper found** | Neolithic | Late Paleolithic | E3/E7 with copper | Copper Working early |
| **Wild horses tamed** | Bronze | Neolithic | Horses in environment; *Herders* | Horse Domestication early |
| **The steam toy** (aeolipile) | Industrial | Classical | Academies + Knowledge RP high | If followed by coal + metallurgy + high E, Steam Engine can come during the Enlightenment (or very late Medieval) |
| **Geared star calculator** | Enlightenment (clockwork) | Classical | Astronomy + metalwork | Mechanical Clock RP +; Navigation + |
| **Fire that burns on water** | Medieval | Classical | Oil seeps or naphtha | Naval Military + |
| **Movable type** | Enlightenment (as printing press) | Medieval | Paper + metal casting + large literate class | Reformation trigger possible earlier |
| **Gunpowder accident** | Medieval | Late Classical | Alchemy/distillation + saltpetre | Fireworks → weapons |
| **Smallpox inoculation** | Enlightenment | Medieval | Pox epidemic survived + Medicine RP | Pox deaths −50% |
| **Germ observed under glass** | Industrial | Enlightenment | Microscope + Medicine RP | Germ Theory early |
| **Genius born** | Any | — | Stability ≥ 50, Knowledge RP high | One random tech in the current era |

**Anachronism guard (hard rules):** some ideas can *never* jump more than one era early, and some never early at all. For example:

- Radioactivity requires **Electricity** + **Chemistry** → earliest: Industrial.
- Social democracy requires **industrial workers** + **socialism** + **parliament** → earliest: Industrial.
- Large Language Models require **Semiconductors** + **Internet** → never early.
- Philosophy requires **writing** + **cities** → earliest: Bronze (as an early Classical trigger).

### 9.6 Social & political events

| Event | Conditions | Effects / Response |
|---|---|---|
| Succession crisis | Monarchy, chiefdom; ruler dies | Stability −10–30; civil-war chance; choose heir |
| Peasant revolt | Stability < 40, high taxes or famine | Concede / suppress / negotiate |
| Slave revolt | *Slave Economy* | P −; E −; abolition decision |
| Religious schism | Organized religion + heresy | Stability −; possible Reformation (Enlightenment trigger) |
| Prophet appears | Neolithic–Medieval, crisis | Found a new (fictional) religion — the player picks its type (§13.3) |
| Religious war | Religious Zeal ≥ 80 (30% / 60% / 100% per turn, §13.3.1); mostly monotheism | War with a rival of another religion or with heretics at home; persecution, brain drain; Zeal −25 afterwards |
| Palace coup | *Standing Army*, low Stability | System change |
| Revolution | Literacy high + inequality high + Stability < 30 | System change; Stability crash then recovery |
| Reform movement | Industrial+ | New ideologies; pressure for votes, labour rights |
| Populist wave | Information + inequality | Stability −; policy swings |

### 9.7 Economic events

| Event | Conditions | Effects |
|---|---|---|
| Bumper harvest | Agriculture + good weather | Prosperity +0.1; P + |
| New trade partner | Contact + Trade Tags | Prosperity +; new goods/techs |
| Trade route collapse | Long-distance trade dependence | Prosperity −0.2; metal shortage (Bronze) |
| Debasement / inflation | Currency + war spending | Prosperity −; Stability − |
| Silver/gold flood | Colonies or mines | Short boom, then inflation |
| Speculative bubble | Exchange (stock market) | Boom, then crash |
| Great depression | Industrial+; laissez-faire | Prosperity ×0.6; Stability −; ideology shifts |
| Oil shock | Atomic+; oil dependence | Prosperity −; Energy RP + |
| Financial crisis | Information; deregulation | Prosperity −; populism + |

### 9.8 Good fortune

| Event | Effects |
|---|---|
| Migrants with new skills arrive | P +; random tech chance |
| A great teacher or sage | Ideology unlock; Knowledge + |
| Rich ore vein discovered | Unlocks local copper/tin/iron/coal |
| Favourable comet (omen) | Stability +10 (or −10 if priests say otherwise) |
| Peace dividend after long peace | Prosperity +0.1 |
| Medical breakthrough | Life expectancy +; P growth + |

---

## 10. Technology List by Era

Each technology belongs to one era and one research branch. ★ marks a technology that can trigger the next era. Its value is always its own era's value (§3.2).

**Branches:** Weapons (Wpn) · Tools (Tool) · Agriculture (Agr) · Construction (Con) · Medicine (Med) · Navigation (Nav) · Knowledge (Know) · Energy (Enr) · Information (Info)

![Figure 8 — Value per technology by era and cumulative index of a typical game](figures/fig08_tech_index.png)

### 10.1 Paleolithic — 10 points each

| Technology | Branch | Requires | Effect / unlocks |
|---|---|---|---|
| Simple Stone Tools *(start)* | Tool | — | Base |
| Controlled Fire *(start)* | Enr | — | Base; cooking, warmth |
| Hand Axe | Tool | Simple Stone Tools | Butchery; prerequisite for polishing |
| Fire-hardened Wooden Spear | Wpn | Fire | Hunting + |
| Stone-tipped Spear | Wpn | Hand Axe | Hunting ++ |
| Cooking | Med | Fire | Health +; P growth + |
| Cordage & Rope | Tool | — | Nets, traps, rafts |
| Traps & Snares | Tool | Cordage | Food + for gatherers |
| Hide Clothing | Tool | Hand Axe | Cold climates habitable |
| Shelters & Huts | Con | — | Severe winter damage − |
| Bone Tools & Needle | Tool | Hand Axe | Fitted clothing |
| Harpoon & Fish Hook | Nav | Bone Tools | Fishing ++ |
| Raft | Nav | Cordage | River crossing; early contact |
| Spear-thrower | Wpn | Stone-tipped Spear | Hunting +++ |
| Bow and Arrow | Wpn | Spear-thrower, Cordage | Hunting & Military + |
| Grinding Stones | Agr | — | Seeds edible; leads to agriculture |
| Baskets | Tool | Cordage | Gathering + |
| Pigments & Cave Art | Know | Fire | Stability +; storytelling |
| Herbal Lore | Med | *Plant Lore* or Gathering | Disease damage − |

### 10.2 Neolithic — 15 points each

| Technology | Branch | Requires | Effect / unlocks |
|---|---|---|---|
| ★ Ground & Polished Stone Tools | Tool | Hand Axe | **Neolithic trigger**; forest clearing |
| ★ Jade & Gemstone Ornaments | Tool | Grinding Stones / polishing | **Neolithic trigger**; status goods, trade |
| Plant Domestication (Agriculture) | Agr | Grinding Stones | Farming |
| Animal Domestication | Agr | Traps / *Herders* | Herds; milk; zoonosis risk |
| Pottery & Kilns | Tool | Fire | Storage; kilns needed for metal |
| Weaving & Loom | Tool | Cordage | Cloth; trade goods |
| Stone Sickle | Agr | Agriculture | Harvest + |
| Granary & Storage | Con | Pottery | Famine resistance |
| Mud-brick & Timber Houses | Con | Shelters | Villages |
| Irrigation Ditches | Agr | Agriculture | Food +; salinization risk |
| Dugout Canoe | Nav | Polished Stone Tools | Rivers & coasts |
| Ard (scratch plough) | Agr | Animal Domestication | Food + |
| Megalith Construction | Con | Polished Stone Tools | Monuments; astronomy |
| Fermentation | Agr | Pottery | Beer/wine; Stability + |
| Native Copper Working | Tool | Kilns | Prerequisite for bronze |
| Terrace Farming | Agr | Agriculture | Mountains farmable |

### 10.3 Bronze Age — 25 points each

| Technology | Branch | Requires | Effect / unlocks |
|---|---|---|---|
| ★ Bronze Casting | Tool | Copper Working + Kilns + tin | **Bronze trigger**; weapons & tools + |
| Writing (script) | Know | Pottery/clay or other medium; administration need | Bureaucracy, law, history |
| Wheel & Cart | Tool | Timber working | Trade +; transport |
| Potter's Wheel | Tool | Wheel | Pottery mass production |
| Sailboat | Nav | Dugout Canoe, Weaving | Sea trade |
| Calendar | Know | Megaliths / Astronomy | Agriculture + |
| Mathematics (numerals) | Know | Writing | Engineering, taxes |
| Irrigation Canals | Agr | Irrigation Ditches + organized labour | Food ++ |
| Monumental Architecture | Con | Mathematics | Stability ++; prestige |
| Standard Weights & Measures | Know | Mathematics | Currency |
| Horse Domestication & Riding | Agr | Animal Domestication + horses present | Chariots, cavalry |
| Chariot | Wpn | Wheel + Horses | Military ++ |
| Lost-wax Casting | Tool | Bronze Casting | Art, fine tools |
| Glassmaking | Tool | Kilns | Trade goods; later lenses |
| Astronomy | Know | Calendar | Navigation, religion |
| Early Medicine (surgery, remedies) | Med | Writing, Herbal Lore | Disease damage − |
| Composite Bow | Wpn | Bow, glue/horn | Military + (esp. nomads) |

### 10.4 Classical / Iron Age — 40 points each

| Technology | Branch | Requires | Effect / unlocks |
|---|---|---|---|
| ★ Iron Smelting (bloomery) | Tool | Bronze Casting + high-heat furnace + iron ore | **Classical trigger**; cheap tools & arms |
| Alphabet | Know | Writing | Literacy + |
| Coinage | Know | Weights & Measures + metal | Currency (if not yet) |
| Geometry & Logic | Know | Mathematics + *Academies* | Philosophy; engineering |
| Zero & Place-Value Numerals | Know | Mathematics | Research + |
| Iron Plough | Agr | Iron Smelting | Food ++ |
| Arch, Vault & Dome | Con | Geometry | Large buildings |
| Concrete | Con | Kilns + lime | Ports, aqueducts |
| Aqueduct | Con | Arch | Health +; cities larger |
| Road Network | Con | Concrete/stone, state | Trade & Military + |
| Water Wheel | Enr | Wheel + gears | Milling; first machine power |
| Galley / Trireme | Nav | Sailboat + iron | Naval power |
| Siege Engines | Wpn | Geometry | Take walled cities |
| Crossbow | Wpn | Iron + mechanisms | Military + |
| Crucible Steel | Tool | Iron Smelting | Quality weapons |
| Paper | Know | Fibre processing | Cheap writing |
| Cartography | Nav | Geometry, Astronomy | Exploration |
| Rational Medicine | Med | Early Medicine + Philosophy | Health +; hospitals |
| Lighthouse & Harbours | Nav | Concrete | Sea trade + |

*Note:* the "first philosopher" trigger is an event, not a technology. It requires Writing + urban surplus + Stability ≥ 40, and can be accelerated by the I2/Academy choices.

### 10.5 Medieval — 60 points each

| Technology | Branch | Requires | Effect / unlocks |
|---|---|---|---|
| Heavy Plough | Agr | Iron Plough | Heavy soils farmable |
| Horse Collar | Agr | Horse Domestication | Ploughing faster |
| Three-field Rotation | Agr | Heavy Plough | Food + |
| Stirrup & Heavy Cavalry | Wpn | Horse Riding | Knights |
| Windmill | Enr | Water Wheel | Power in dry/flat lands |
| Castles & Fortification | Con | Arch | Defence ++ |
| Magnetic Compass | Nav | Iron + lodestone | Open-sea navigation |
| Woodblock Printing | Know | Paper | Literacy + |
| Movable Type / Printing Press | Know | Paper + metal casting | Literacy ++; Reformation possible |
| Gunpowder | Wpn | Alchemy/Distillation + saltpetre | Fireworks, bombs |
| Cannon | Wpn | Gunpowder + casting | Walls obsolete |
| Mechanical Clock | Tool | Gears | Time discipline; precision |
| Eyeglasses | Med | Glassmaking | Scholars work longer |
| Algebra | Know | Mathematics | Science |
| Distillation & Alchemy | Med | Glassmaking | Medicines, chemistry roots |
| Blast Furnace | Tool | Crucible Steel + water power | Cast iron; **Industrial prerequisite** |
| Caravel / Carrack | Nav | Compass + lateen sail | Ocean voyages |
| Hospitals & Quarantine | Med | Rational Medicine | Plague damage − |

### 10.6 Enlightenment — 85 points each

| Technology | Branch | Requires | Effect / unlocks |
|---|---|---|---|
| Scientific Method | Know | Universities + Printing | All research + |
| Telescope | Know | Eyeglasses | Astronomy ++ |
| Microscope | Med | Eyeglasses | Germ discovery possible |
| Calculus | Know | Algebra | Physics |
| Probability & Statistics | Know | Algebra | Insurance; statistics (disaster responses) |
| Classical Mechanics | Know | Calculus + Telescope | Engineering ++ |
| Marine Chronometer | Nav | Mechanical Clock | Accurate navigation |
| Flintlock Musket & Bayonet | Wpn | Cannon | Infantry ++ |
| Smallpox Inoculation / Vaccination | Med | Microscope or pox experience | Pox deaths −70% |
| Seed Drill & Crop Rotation 2.0 | Agr | Three-field Rotation | Food ++ |
| Barometer & Vacuum Pump | Know | Glass + Mechanics | Steam physics |
| Encyclopedia | Know | Printing | Knowledge diffusion |
| Lightning Rod | Enr | Static electricity | Electricity research begins |
| Chemistry (elements, gases) | Know | Alchemy + Method | Industry chemicals |
| Hot-air Balloon | Nav | Chemistry | Flight curiosity |
| Coke Smelting | Enr | Blast Furnace + coal | Iron mass production |

### 10.7 Industrial — 115 points each

| Technology | Branch | Requires | Effect / unlocks |
|---|---|---|---|
| ★ Steam Engine | Enr | Blast Furnace + Vacuum/Barometer physics + coal | **Industrial trigger** |
| Non-Euclidean Geometry | Know | Calculus | Physics + |
| Mechanized Textile Mill | Tool | Steam Engine | Small Factory milestone |
| Railway | Nav | Steam Engine + rails | Trade, Military mobility ++ |
| Steamship | Nav | Steam Engine | Global trade |
| Telegraph | Info | Electricity | Instant communication |
| Bessemer Steel | Tool | Coke Smelting | Cheap steel |
| Electric Generator | Enr | Electricity | Power grids |
| Telephone | Info | Telegraph | — |
| Electric Light | Enr | Generator | Productivity + |
| Internal Combustion Engine | Enr | Steel + oil | Cars, tractors |
| Germ Theory & Antisepsis | Med | Microscope | Infection deaths −; life expectancy + |
| Anaesthesia | Med | Chemistry | Surgery + |
| Synthetic Fertilizer | Agr | Chemistry + industry | Food +++ |
| Interchangeable Parts | Tool | Machine tools | Assembly line prerequisite |
| Machine Gun | Wpn | Steel + chemistry | Military ++ |
| Automobile | Nav | Combustion Engine | — |
| Airplane | Nav | Combustion Engine | — |
| Radio | Info | Electricity | Mass media |
| Radioactivity Discovered | Know | Electricity + Chemistry | Nuclear physics path |

### 10.8 Atomic — 150 points each

| Technology | Branch | Requires | Effect / unlocks |
|---|---|---|---|
| Nuclear Fission | Enr | Radioactivity + physics | Reactors, bombs |
| ★ Nuclear Bomb | Wpn | Fission + industrial capacity | **Atomic trigger** (only the player's own bomb counts) |
| Nuclear Power | Enr | Fission | E + |
| Antibiotics | Med | Germ Theory | Life expectancy ++ |
| Jet Engine | Nav | Airplane | Air travel |
| Radar | Info | Radio | Defence + |
| Rocketry | Nav | Chemistry + engines | Space |
| Logic & Theory of Computation | Know | Non-Euclidean Geometry + Probability & Statistics | Computers |
| Electronic Computer | Info | Radio tubes + Logic & Theory of Computation | Info branch |
| Information Theory & Cryptography | Info | Logic & Theory of Computation + Radio | Packet-switched networks |
| Transistor | Info | Physics | Miniaturization |
| Television | Info | Radio | Mass culture |
| Plastics | Tool | Chemistry + oil | Consumer goods |
| Green Revolution Crops | Agr | Fertilizer + genetics | Food +++ |
| DNA Structure | Med | Chemistry + X-ray | Genetics |
| Oral Contraceptive | Med | Chemistry | Fertility − (ageing faster) |
| Artificial Satellite | Info | Rocketry | GPS, telecom |
| Integrated Circuit | Info | Transistor | Computers ++ |
| Laser | Info | Physics | Fibre optics |
| Vaccines (mass) | Med | Germ Theory | Disease deaths −− |

### 10.9 Information — 190 points each

| Technology | Branch | Requires | Effect / unlocks |
|---|---|---|---|
| Microprocessor | Info | Integrated Circuit | PCs |
| Personal Computer | Info | Microprocessor | Internet prerequisite |
| Telecommunication Network (packet switching) | Info | Computer + telecom | Internet prerequisite |
| ★ Internet Boom (World Wide Web) | Info | PC + Network | **Information trigger** |
| Mobile Phone | Info | Microprocessor + radio | — |
| Fibre Optics | Info | Laser | Bandwidth ++ |
| GPS | Nav | Satellites | Logistics + |
| Smartphone | Info | Mobile Phone + Internet | Data ++ |
| Cloud Computing | Info | Internet | AI compute |
| Genome Sequencing | Med | DNA Structure + computing | Medicine ++ |
| Gene Editing | Med | Genome Sequencing | Disease −; ethics events |
| Solar & Wind Power | Enr | Semiconductors | Clean energy |
| Industrial Robotics | Tool | Microprocessor | Automation milestone |
| Advanced Semiconductors | Info | Integrated Circuit | AI prerequisite |
| Machine Learning | Info | Computing + data | AI prerequisite |
| Social Media | Info | Internet | Mobilization, misinformation |

### 10.10 AI Age — 235 points each

| Technology | Branch | Requires | Effect |
|---|---|---|---|
| ★ Large Language Model | Info | Machine Learning + Advanced Semiconductors + Internet-scale data | **Victory** |
| *Endless mode only:* AI-designed Medicines | Med | LLM | Life expectancy ++ |
| Autonomous Vehicles | Nav | LLM/ML + robotics | — |
| General-purpose Robots | Tool | Robotics + AI | Ageing penalty −− |
| Quantum Computing | Info | Advanced physics | Research ++ |
| Fusion Power | Enr | Plasma physics | Energy abundance |
| Brain–Computer Interface | Med | Neuroscience + AI | — |
| Longevity Therapies | Med | Gene Editing + AI | Life expectancy +++ |

Machine Learning requires Probability & Statistics. The sixteen **Frontier technologies** of Endless mode are listed in §20.2.

---

## 11. Economy Milestones

Milestone points are **added** the first time each stage appears and are never lost (Prosperity handles booms and crashes). The ten core milestones come from the original concept; ✚ marks proposed extensions that can be switched on for a finer-grained economy.

![Figure 9 — Core economy milestones and their cumulative value](figures/fig09_economy_milestones.png)

| Milestone | Points | Usual era | How it appears |
|---|---|---|---|
| **Self-sufficiency** | **100** | Start | Each family/band produces what it consumes |
| **Barter** | **150** | Paleolithic–Neolithic | Gift-exchange with strangers, trading surplus (D5, D7, N6) |
| ✚ Agricultural Surplus | 100 | Neolithic | Granaries + full agriculture |
| **Small Workshops** | **80** | Neolithic–Bronze | Full-time artisans (N5) |
| **Currency** | **200** | Bronze–Classical | Standard silver weights or coinage (B6) |
| ✚ Long-distance Trade Routes | 150 | Bronze–Classical | Expeditions, caravans, B1/I7 |
| ✚ Guilds & Chartered Markets | 120 | Medieval | M5, free cities |
| **Banking** | **300** | Medieval (temple credit earlier) | Merchant banks, bills of exchange (M5) |
| **Small Factories** | **100** | Enlightenment–Industrial | Water/steam-powered mills |
| **Overseas Colonization** | **400** | Enlightenment | Colonies (R3) — heavy ripple costs |
| **Overseas Trade Network** (alternative to colonization) | **400** | Enlightenment | Trading posts and treaties without conquest (R3); also Stability +10 and the *Commercial Treaties & Consulates* institution (+150 G) |
| **Exchange (stock/commodity)** | **400** | Enlightenment | Joint-stock companies (R5) |
| ✚ Central Bank | 250 | Industrial | Financial crisis response |
| **Mass Assembly-line Production** | **400** | Industrial | Interchangeable parts + electricity (X7) |
| ✚ Welfare / Consumer Economy | 250 | Atomic | A3 |
| ✚ Digital Economy (e-commerce, platforms) | 350 | Information | Internet boom |
| **Unmanned Automated Production** | **500** | Information–AI | Robotics + AI (D4) |

**Core total:** 2,630 points with either overseas path, 3,030 if both are taken. **With extensions:** 3,850 (4,250 with both overseas paths).

**Prosperity modifiers (examples):** good harvest +0.1 · new trade partner +0.1 · war −0.1 to −0.3 · plague −0.2 · depression ×0.6 · long peace +0.1. Prosperity is clamped to 0.5–1.5.

---

## 12. Political Systems & Political Index

### 12.1 Political systems

A political system is a *state* with modifiers. No system is strictly better; each fits some situations and fails in others. Systems become available from their era onward (earlier only through rare events).

![Figure 10 — When each political system becomes available](figures/fig10_political_systems.png)

| System | Earliest era | Strengths | Weaknesses / risks |
|---|---|---|---|
| **Kin Band** | Paleolithic | High cohesion at small size | Breaks down above ~150 people |
| **Egalitarian Assembly** | Paleolithic | Stability +, consensus | Slow decisions; weak military |
| **Tribal Council** | Neolithic | Stability +; alliances | Weak central power |
| **Chiefdom** | Neolithic | Redistribution, Military + | Succession crises; inequality |
| **Theocratic Chiefdom** | Neolithic | Stability ++; monuments | Knowledge tied to religion |
| **City-State** | Bronze | Trade +, Knowledge + | Small; vulnerable to empires |
| **Early Monarchy** | Bronze | Military +, efficiency | Succession crises |
| **Theocracy (priest-kings)** | Bronze | Stability ++; astronomy | Resists change |
| **Early Empire** | Bronze | Scale, Military ++ | Overstretch, provincial revolts |
| **Republic** | Classical | E +, Stability + | Faction wars; can drift to autocracy |
| **Direct Democracy** | Classical | Knowledge +, legitimacy | Volatile; demagogues |
| **Oligarchy** | Classical | E + for elites | Inequality, unrest |
| **Tyranny / Dictatorship** | Classical | Fast decisions | Coups; Stability falls over time |
| **Bureaucratic Empire** | Classical | G ++; long-lasting | Corruption, stagnation |
| **Confederation** | Classical | Stability +; local autonomy | Secession risk |
| **Feudal Monarchy** | Medieval | Military (knights) + | Fragmentation; private wars |
| **Divine-right Monarchy** | Medieval | Stability +, G + | Reformation shock |
| **Ecclesiastical State** | Medieval | Stability ++ | Knowledge −; investiture conflicts |
| **Merchant Republic** | Medieval | E ++, Banking + | Small army; dependent on trade |
| **Nomadic Khanate** | Bronze (if *Herders*) | Military +++ (cavalry) | Fragments after the great leader dies |
| **Absolute Monarchy** | Enlightenment | G +, efficient | Revolution risk rises with literacy |
| **Constitutional Monarchy** | Enlightenment | Stability ++, E + | Slower reform |
| **Parliamentary Republic** | Enlightenment | Stability +, Knowledge + | Coalition crises |
| **Federal Republic** | Enlightenment | Scale + local autonomy | Regional conflicts |
| **Liberal Democracy** | Industrial | Knowledge ++, E + | Polarization events |
| **Socialist State** | Industrial | Planning; equality | Stagnation; Knowledge restricted |
| **Military Junta** | Industrial | Military ++ | Stability low; isolation |
| **Ultranationalist Authoritarian State** | Industrial | Mobilization ++ | War risk +++; collapse risk |
| **Colonial Empire** | Industrial (requires colonies) | E ++ | Independence wars |
| **Social Democracy** | Industrial (late) / Atomic | Stability ++, Health + | Higher taxes; E growth − |
| **One-party Developmental State** | Atomic | Fast growth, G ++ | Political freedom −; succession |
| **Supranational Union member** | Atomic | E +, peace | Sovereignty debates |
| **Digital Democracy** | Information | Participation, transparency | Misinformation risk |
| **Technocracy** | Information | Research ++ | Legitimacy questions |
| **Surveillance State** | Information | Stability (control) ++ | Innovation −; dissent |
| **AI-assisted Governance** *(Endless)* | AI | G +++ | Accountability, alignment events |
| **Interplanetary Federation** *(Endless)* | AI (space colonies) | Stability +, research +; slowest colonial independence pressure | Slow consensus |
| **Charter Company Directorate** *(Endless)* | AI (space colonies) | Prosperity ++ | Stability −; fast independence pressure |
| **Habitat Technocracy** *(Endless)* | AI (space colonies) | Research ++, Stability + | Rank by expertise |
| **Generation-ship Council** *(Endless)* | AI (colony ship) | Stability ++ | Governs the Star Kin only |
| **Planetary Union** *(Endless)* | AI (union of the home world) | Stability ++, research + | Sovereignty debates |

**System change** happens through decisions (B3, I3, R4, X6…), revolutions, coups, conquest, or reform events. A sudden change costs Stability; a gradual reform costs less.

Kingdoms and empires go through the **dynastic cycle** (§18.1); every system also sets a baseline for **social order** (§18.3). Space-age systems are described in §20.

### 12.2 Political Index — institutional milestones

| Institution | Points | Usual era |
|---|---|---|
| Recognized Leadership | 10 → 50 | Paleolithic |
| Customary Law & Elders' Courts | 80 | Paleolithic–Neolithic |
| Hereditary Authority / Chieftaincy | 80 | Neolithic |
| Organized Priesthood | 100 | Neolithic–Bronze |
| Written Law Code | 150 | Bronze |
| Professional Bureaucracy | 200 | Bronze–Classical |
| Standing Army | 120 | Bronze–Classical |
| Citizenship | 150 | Classical |
| Taxation & Census | 150 | Classical |
| Merit Examinations / Civil Service | 200 | Classical–Medieval |
| Chartered Rights (limits on rulers) | 200 | Medieval |
| Representative Assembly / Parliament | 250 | Medieval–Enlightenment |
| Commercial Treaties & Consulates | 150 | Enlightenment (Overseas Trade Network) |
| Written Constitution | 300 | Enlightenment |
| Independent Courts & Rule of Law | 300 | Enlightenment |
| Universal Suffrage | 300 | Industrial |
| Social Insurance / Welfare System | 300 | Industrial–Atomic |
| International Treaties & Organizations | 400 | Atomic |
| E-government & Digital Identity | 400 | Information |
| AI-assisted Administration *(Endless)* | 500 | AI |

Authoritarian and democratic systems can both collect many of these (e.g. a bureaucratic empire earns Bureaucracy, Census and Exams). What differs is *Stability behaviour* and modifiers, not the ceiling.

---

## 13. Philosophies, Ideologies & Religions

**Naming rule.** Political systems (§12), philosophies and ideologies use their **real historical names**. Religions are **fictional**: the game generates their names and doctrines, and classifies each one into one of four types (§13.3).

Every idea has **prerequisites** that prevent anachronisms, and **effects** on Stability, research branches and which political systems are available.

### 13.1 Philosophies & ideologies (real names)

| Philosophy / ideology | Earliest era | Prerequisites | Main effects |
|---|---|---|---|
| **Divine Kingship** | Bronze | Monarchy + organized religion | G +; Medieval trigger easier |
| **Astrology** | Bronze | Astronomy | Astronomy RP + |
| **Pre-Socratic Natural Philosophy** | Classical | Writing + *Academies* | Knowledge ++ |
| **Platonism** | Classical | Natural Philosophy | Knowledge +; favours rule by the learned |
| **Aristotelianism** | Classical | Natural Philosophy | Knowledge ++ (logic, biology); Scholasticism later |
| **Stoicism** | Classical | Natural Philosophy | Stability +; resilience to disasters |
| **Epicureanism** | Classical | Natural Philosophy | Stability +; Knowledge + (atomism) |
| **Sophism & Rhetoric** | Classical | Direct Democracy or Republic | Political debate +; demagogue events + |
| **Confucianism** | Classical | Writing + Bureaucracy | Stability ++; G + (merit exams); slower change |
| **Philosophical Daoism** | Classical | Natural Philosophy or pantheistic religion | Stability +; Medicine + |
| **Legalism** | Classical | Written Law + Monarchy | G ++, Stability − |
| **Mohism** | Classical | Writing + frequent wars | Engineering/defence +; Stability + |
| **Divine Right of Kings** | Medieval | Monarchy + organized religion | **Medieval trigger**; G + |
| **Scholasticism** | Medieval | Universities + Aristotelianism | Knowledge +; Scientific Method later |
| **Chivalry** | Medieval | Feudal Monarchy | Military +; elite cohesion |
| **Neo-Confucianism** | Medieval | Confucianism + printing | G +; Stability + |
| **Renaissance Humanism** | Medieval–Enlightenment | Printing + classical texts | Knowledge ++; arts |
| **Empiricism** | Enlightenment | Scientific Method | Knowledge ++ |
| **Rationalism** | Enlightenment | Scientific Method + mathematics | Knowledge ++ |
| **Social Contract Theory** | Enlightenment | Printing + Parliament | Constitutional systems unlock |
| **Classical Liberalism** | Enlightenment | Social Contract + markets | E +; parliamentary systems |
| **Republicanism** | Enlightenment | Social Contract | Republic / revolution paths |
| **Mercantilism** | Enlightenment | Overseas trade | E short-term + |
| **Deism** | Enlightenment | Science + Reformation | Religious Zeal −; tolerance + |
| **Secularism** | Enlightenment | Reformation or tolerance | **Enlightenment trigger** (church–state separation) |
| **Conservatism** | Enlightenment–Industrial | Reaction to revolution | Stability +; slower reform |
| **Laissez-faire Capitalism** | Industrial | Factories + Exchange | E ++; inequality + |
| **Nationalism** | Industrial | Printing + mass schooling | Stability +, Military +; war risk + |
| **Utopian Socialism** | Industrial | Industrial workers + inequality | Labour reforms |
| **Marxism** | Industrial | Socialism + industrial crisis | Socialist state path; revolution risk + |
| **Anarchism** | Industrial | Socialism + liberalism | Stability −; decentralization |
| **Utilitarianism** | Industrial | Empiricism | Reform +; public health |
| **Abolitionism** | Enlightenment–Industrial | *Slave Economy* exists + humanism | Ends *Slave Economy* penalty |
| **Romanticism** | Industrial | Industrial society | Culture +; nationalism + |
| **First-wave Feminism** | Industrial | Mass schooling + liberalism | Universal suffrage; fertility − later |
| **Imperialism** | Industrial | Colonies + nationalism | E +; war risk ++ |
| **Social Darwinism** | Industrial | Evolutionary theory + imperialism | Military +; internal Stability −; atrocity risk |
| **Fascism** | Industrial (late) | Nationalism + crisis (depression, defeat) | Mobilization ++; catastrophic war risk |
| **Social Democracy** | Industrial (late) | Socialism + Parliament + labour unions | Stability ++; welfare |
| **Keynesianism** | Atomic | Depression event + central bank | Prosperity floor raised |
| **Existentialism** | Atomic | Total-war experience | Culture +; secularism + |
| **Anti-colonialism** | Industrial–Atomic | Colonies exist | Independence wars or peaceful handover |
| **Civil Rights Movement** | Atomic | Liberal democracy + inequality | Stability − then ++ |
| **Environmentalism** | Atomic | Pollution events | Disaster risk −; E − slightly |
| **Pacifism & Anti-nuclear Movement** | Atomic | Nuclear weapons exist in the world | Disarmament choices + |
| **Neoliberalism** | Atomic (late) | Oil shock / stagflation | E +; inequality + |
| **Globalism** | Information | Internet + global trade | E ++; populism backlash |
| **Populism** | Information | Inequality + social media | Stability −; policy swings |
| **Techno-optimism** | Information | Internet boom | Research +; AI sooner |
| **Open-source Movement** | Information | Internet | Knowledge ++ |
| **Digital Privacy Movement** | Information | Data-collection choice | Stability +; E − slightly |
| **AI Safety & Ethics** | Information–AI | Machine Learning | Safer AI transition |
| **Transhumanism** | AI *(Endless)* | Gene Editing + AI | Life expectancy +; ethics events |
| **Post-work Philosophy** | AI *(Endless)* | Unmanned Automated Production | Stability depends on income policy |

### 13.2 Folk beliefs (Paleolithic–Neolithic)

Before organized religion, the people hold **folk beliefs**. These are general anthropological categories, not specific religions. Each one leans toward a religion type when an organized religion forms.

| Folk belief | Unlocked by | Effects | Leans toward |
|---|---|---|---|
| **Animism** | Start | Stability +; nature respected | Pantheism |
| **Totemism** | *Hunter Tradition* or *Wanderers* | Clan identity; alliances | Polytheism |
| **Shamanism** | Shaman leader (Decision 2) | Herbal Medicine +; theocratic paths | Polytheism |
| **Ancestor Veneration** | Burial with goods (Decision 6) | Stability +; lineage politics | Non-theistic or Polytheism |
| **Fire Cult** | Sacred flame (Decision 4) | Stability +; priesthood later | Monotheism or Polytheism |
| **Fertility / Earth-Mother Cults** | Agriculture | P growth +; Stability + | Polytheism or Pantheism |

### 13.3 Organized religions (fictional)

An organized religion is founded by a **Prophet event**, a **priesthood decision** (N7) or a **Classical/Medieval crisis**. The game generates a fictional name, e.g. *"The Faith of the Burning Sky"*, *"The Hundred Rivers Rite"*, *"The Way of the Still Lake"*. The player chooses (or confirms) its **type**:

| Type | Core idea | Zeal: start / per turn | Tolerance | Stability | Knowledge | Political links | Typical events |
|---|---|---|---|---|---|---|---|
| **Monotheism** | One god; one universal truth | **20 / +5 every turn** | Low | +++ | Preserved by clergy; conflicts with heresy and science | Medieval trigger very likely (religious authority over the crown, divine right); ecclesiastical states | **Religious wars, crusade-like expeditions, inquisitions, persecution of heretics and minorities, forced conversion**, schisms, Reformation |
| **Polytheism** | Many gods, each with a domain | 20 / random −2 to +2 | High — adopts foreign gods (syncretism) | ++ | + (temple scribes, astronomy) | Priest-kings, temple economy (proto-banking) | Festivals, temple building, merging with conquered peoples' gods |
| **Pantheism** | The divine is everything; nature is sacred | 15 / random −2 to +2 | High | + | Medicine +, Agriculture + | Weak central religious authority | Sacred groves and rivers; faster recovery after disasters; Environmentalism easier later |
| **Non-theistic** (无神教) | No gods; ethical or philosophical path to a good life | 10 / random −2 to +2 | High | + | ++ | Supports bureaucracy and merit; weak mobilization for war | Teachers and schools; easier Enlightenment and secularism |

![Figure 12 — Religious Zeal over time](figures/fig12_religion_types.png)

#### 13.3.1 Religious Zeal

**Religious Zeal** is a 0–100 meter for the strength of religious fervour. It changes every turn:

> **Zeal change per turn = Religion drift + Idea modifiers + Event shocks**

- **Religion drift.** Once a monotheistic religion appears, Zeal rises by **+5 every turn**. Polytheism, pantheism and non-theistic religions drift by a random amount from **−2 to +2** each turn.
- **Idea modifiers.** Some philosophies and ideologies slowly lower Zeal every turn; some give a sudden jump up or down when they appear (table below).
- **Event shocks.** Plagues, disasters, invasions and miracles push Zeal up; long peace and trade contact push it down.

**Zeal thresholds**

| Zeal | Level | Effects |
|---|---|---|
| 0–39 | **Calm** | No religious pressure |
| 40–59 | **Devout** | Stability +5; Military morale + |
| 60–79 | **Fervent** | Stability +5; persecution, inquisition and heresy-trial events; Knowledge RP −10%; minorities may emigrate |
| **80–100** | **Zealous** | **Religious war can be provoked.** Chance per turn: 30% at 80–89, 60% at 90–99, certain at 100. Targets: a rival of a different religion, or a heretical group at home (civil religious war) |

After a religious war ends, war weariness lowers Zeal by **−25**.

With no counter-weights, a new monotheism goes from 20 to 80 in about 12 turns, so the player must decide early whether to embrace or restrain it.

**Ideas that change Zeal**

| Idea (§13.1) | Sudden change when it appears | Change every turn afterwards |
|---|---|---|
| Divine Right of Kings | **+10** | — |
| Reformation (schism phase) | **+20** (wars of religion) | −3 for the rest of the era |
| Nationalism | +5 | — |
| Fascism | **+10** | — |
| Populism | +5 | — |
| Confucianism | — | −1 |
| Philosophical Daoism | — | −1 |
| Stoicism / Epicureanism | — | −1 |
| Renaissance Humanism | −10 | — |
| Empiricism / Rationalism | — | −1 each |
| Deism | −10 | −1 |
| Classical Liberalism | — | −1 |
| **Secularism** | **−20** | **−3** |
| Marxism (if adopted by the state) | −15 | −2 |
| Existentialism | −5 | — |

**Choices and events that change Zeal (examples):** tolerating heresy (M4) −2/turn · inquisition (M4) +10 · religious tolerance (R6) −2/turn · prophet or revival event +15 · invasion by a rival of another religion +10 · plague or great disaster +5 · religious-war victory +10 · long-distance trade contact −1/turn.

**Religion lifecycle:** founding → spread (conversion) → schism → Reformation (**Enlightenment trigger**) → secularization (Industrial+ ideas pull Zeal down and weaken religion's political power).

**Contact with rival religions.** Rivals have their own fictional religion, type and Zeal. Meeting a rival of a different type triggers interfaith events: tolerance and exchange, mutual conversion pressure, or — if either side's Zeal is 80 or more — religious war.

---

## 14. Population, Health & Ageing

### 14.1 Growth model

Each turn:

> **New P = P + P × r × (1 − P / K) − losses**

- **r (growth rate)** = Era base rate × Food factor × Health factor × Stability factor
- **K (carrying capacity)** = Environment base × Agriculture multiplier × Infrastructure multiplier × Ecology modifier (§3.5.3: ×1.0 at Stable or better, down to ×0.5 when Collapsing)
- **Losses** = famine, disease, war, disasters, emigration

| Era | Base growth per turn | Typical K multiplier | Typical population range |
|---|---|---|---|
| Paleolithic | 5–15% | ×1 | 30 – 500 |
| Neolithic | 20–40% | ×10 (farming) | 500 – 20,000 |
| Bronze | 15–30% | ×40 | 20,000 – 1 million |
| Classical | 10–25% | ×100 | 0.5 – 20 million |
| Medieval | 5–15% | ×150 | 5 – 50 million |
| Enlightenment | 5–15% | ×250 | 10 – 80 million |
| Industrial | 10–30% | ×600 | 30 – 300 million |
| Atomic | 5–20% | ×1,200 | 100 million – 1 billion |
| Information | 0–5% | ×1,500 | stable or shrinking |

### 14.2 Life expectancy

As the original concept says, better medicine means longer lives and more people — until fertility falls.

![Figure 11 — Typical life expectancy by era, and the ageing threshold](figures/fig11_life_expectancy.png)

| Era | Base life expectancy at birth | Main medical drivers |
|---|---|---|
| Paleolithic | 25–33 | Cooking, herbal lore |
| Neolithic | 24–30 | (falls: crowding, zoonoses, poorer diet) |
| Bronze | 26–32 | Early medicine, surgery |
| Classical | 28–35 | Aqueducts, rational medicine |
| Medieval | 28–35 | Hospitals, quarantine |
| Enlightenment | 32–40 | Inoculation, better food |
| Industrial | 38–55 | Sanitation, germ theory, antisepsis |
| Atomic | 55–70 | Antibiotics, mass vaccines |
| Information | 70–82 | Modern medicine, genomics |
| AI *(Endless)* | 80–90+ | AI medicine, longevity therapies |

### 14.3 Fertility

Fertility (children per woman) starts high (~5–7) and falls as:
- child mortality falls (people need fewer children for the same family size);
- cities grow (urbanization > 50%);
- schooling and women's education spread (X4, Feminism);
- contraception appears (Atomic);
- welfare/pensions replace children as old-age support.

### 14.4 Ageing

**Trigger:** life expectancy ≥ 70 **and** fertility ≤ 2.1 for two turns.

| Level | Condition | Effects |
|---|---|---|
| *Ageing Society I* | 65+ share > 14% | Prosperity −0.05; healthcare cost +; Stability −5 (pensions debate) |
| *Ageing Society II* | 65+ share > 21% | Prosperity −0.1; Research −10%; labour shortages |
| *Ageing Society III* | 65+ share > 28% | Prosperity −0.15; P shrinks each turn; Stability −10 |

Responses: decision D5 (immigration, pro-family policy, later retirement, robots/AI care). Automation (+500 milestone) and AI-Age technologies can cancel most of the penalty.

### 14.5 Disease and medicine (summary)

Every epidemic: **P −X%**, **Medicine RP +** (proportional to deaths), and a partial **immunity Tag**. Long isolation removes immunity and makes first contact more dangerous ("virgin soil"). Dense cities without sanitation raise water-borne and crowd diseases; animal husbandry raises zoonoses; long-distance trade raises imported epidemics.

---

## 15. Conflict & Invasion Resolution

When an invasion or war event happens, the player chooses a **stance** before the outcome is calculated:

| Stance | Effect |
|---|---|
| Fight | Full battle calculation |
| Fortify / retreat to strongholds | Defence ×1.5–2 (if walls/terrain); economy loses fields |
| Pay tribute | No battle; E −; Stability −; invader may return |
| Negotiate / marriage alliance | Chance to avoid war; Diplomacy Tags help |
| Hire mercenaries | Military +; E −; betrayal risk |
| Flee / migrate | P −; may change starting environment (rare, dramatic) |

**Strength** of each side:

> **Strength = √Population × Military tech factor × Economy factor × Stability factor × Tag modifiers × Matchup × Terrain**

**Matchup modifiers (examples)**

| Attacker | Defender | Modifier |
|---|---|---|
| Horse archers | Infantry on open land | Attacker ×1.6 |
| Horse archers | Walled cities without siege | Attacker ×0.6 |
| Chariots | Unarmoured infantry | Attacker ×1.4 |
| Iron arms | Bronze arms | ×1.3 |
| Siege engines / cannon | Walls | Wall bonus removed |
| Firearms | Cold weapons | ×2.0 |
| Industrial army | Pre-industrial | ×3.0 |
| Navy-backed | Coastal defender without navy | ×1.3 |
| Defender in mountains (E3) / island (E10) | Any | Defender ×1.5 |

**Outcome (Player strength ÷ Invader strength)**

| Ratio | Result |
|---|---|
| > 1.5 | Decisive victory: Military Tag +, Stability +, possible captured techs |
| 1.0 – 1.5 | Victory with losses: P −2–5% |
| 0.7 – 1.0 | Stalemate: tribute or border loss |
| 0.4 – 0.7 | Defeat: P −5–15%, E −, vassal status possible |
| < 0.4 | Conquest: political system replaced; invader's techs may be gained; strong cultural Tags can **assimilate the conquerors** over 2–4 turns |

All conflict is resolved at the **strategic level**: one stance choice and one calculation. There are no units, battle maps or tactics.

Conquest does not automatically end the game. The people survive under new rulers, and a later event can restore independence.

---

## 16. Failure States & Victory

There is **no total score**. Population, Technology, Economy, Politics and Ecology are parameters that describe the civilization and decide what can happen; they are never added up. A game ends in one of two ways: the civilization **reaches the AI Age**, or it **does not survive**. How long a game lasts depends on how far the civilization gets.

### 16.1 Failure states

| Condition | Result |
|---|---|
| **Extinction** — Population < 10 | Game over |
| **Absorption** — Cultural Identity reaches 0 under foreign rule, or all lasting traits are lost while a vassal (§17.3) | Game over (your people become part of another civilization) |
| **Nuclear annihilation** — by a rival's bomb (§9.4.2) or by losing a nuclear crisis decision | Game over |
| **Dark Age** — Stability 0 and Prosperity ≤ 0.6 for 3 turns, or an *Ecological Collapse* (§3.5.3) | **Not game over** (see below) |

**Dark Age — technologies are shelved, not lost.** The era never goes backwards. Instead:

- Technologies of the current era (and, in a deep collapse, the previous era) become **dormant**. Dormant technologies give no effects and do not count toward the Technology Index, but they are not forgotten: they survive in texts, ruins, monasteries and the memory of a few.
- Research stops while Stability stays at 0; the political system collapses to a simpler one; Prosperity falls. When Stability recovers, research and normal play resume — but the dormant technologies **stay dormant**.
- **There is no timer.** Dormant technologies are all restored at once only when one of these happens:
  1. **A new breakthrough:** the civilization gains any technology of the shelved era or a later era — usually through a chance event (e.g. iron technologies are shelved; one turn an event suddenly gives one Iron Age technology, or one from a later era). Everything dormant comes back with it.
  2. **Rediscovery of the classics:** an event in which lost texts are found, a great teacher appears, or contact with a people who kept the knowledge.
- The civilization never re-researches dormant technologies one by one.

### 16.2 Victory

**Victory:** the first Large Language Model appears.

The end screen is a **chronicle**, not a score:

- a timeline of the civilization: when each era began, the key decisions, the great disasters, wars and plagues;
- the three choices that rippled furthest;
- the final state of the five parameters;
- a **legacy title** from the strongest Tags, e.g. *"The River Scribes"*, *"Horse Lords of the Steppe"*, *"The Ocean Wanderers"*, *"The Fire Keepers"*.

Failed games end with the same chronicle, up to the point where the civilization fell.

The chronicle's paper follows the final era: ancient parchment up to the Medieval era, ledger paper in the Enlightenment and Industrial eras, and dimmed frosted glass from the Atomic Age on. After victory the chronicle previews the Frontier, and **Continue to the Frontier** starts Endless mode (§20).

---

## 17. Realm, Conquest & Cultural Identity

History is shaped not only by what a people knows, but by how much land it holds, who rules it and whether it remembers who it is. Babylon, Egypt, the Indian kingdoms, the Chinese dynasties, Britain, Japan and the Native nations of North America were each made or unmade by these forces. Humanitas models them without a map: the **Realm** is a number of lands, not territory painted on a board.

### 17.1 Realm and governing capacity

**Realm** counts the lands the people hold, starting at 1 (a homeland). It grows by settling new land or by conquest, and shrinks through defeat, treaties and breakaways.

| Realm | Name |
|---|---|
| 1 | A homeland |
| 2–3 | A region |
| 4–6 | A kingdom |
| 7–10 | An empire |
| 11+ | An empire of many peoples |

**Effects.** Each home land beyond the first raises carrying capacity by 8%, and a larger realm raises military strength. Overseas or off-world **colonies** count toward the realm but not toward home land.

**Governing capacity** is how many lands the state can hold together:

> Capacity = 1 + ⌊era ÷ 3⌋ + institutions (Bureaucracy +2; Census, Written Law, Citizenship, Standing Army +1 each) + Roads, Railway, Telegraph (+1 each) + the *Integration* tag (+1) + Feudal Monarchy (+2, by granting land to lords)

**Overreach** = home lands above capacity, plus 0.25 per colony. Overreach lowers the Stability and Prosperity targets. When the state is overstretched and Stability falls below 30, a province may **break away** and become a kin neighbour (§19); each breakaway also adds to dynastic decay (§18.1).

**Ways to grow.** The decision *Room to grow* (Neolithic–Industrial) offers sending settlers to new land, taking a neighbour's fields, or farming more intensively. A decisive victory against a rival has a 50% chance of adding a land. From the Bronze Age on, defeat and conquest cost a land (raids do not).

### 17.2 Conquest and vassalage

A people defeated in war can become a **vassal**. Under foreign rule:

- the Stability target falls by 10 and the Prosperity target by 0.15;
- each turn, lasting traits may weaken;
- **Cultural Identity** falls by 3 per turn (§17.3);
- after 5 turns, if Stability is at least 35, the people may win back their freedom (40% per turn, 60% if they resisted in secret).

The first time a people becomes a vassal, three absorption events are queued:

| Event | Choices |
|---|---|
| *A foreign dynasty* | Serve them and teach them our ways · Adopt their customs to rise at court · Resist in secret |
| *The conquerors' faith* | Convert · Keep our faith in private · Defy them openly |
| *The old language fades* | Learn the rulers' language · Keep our own scribes and schools · Write our tongue in their script |

Teaching the conquerors can lead to *The conquerors are conquered*: the rulers adopt the people's ways and the people regain their freedom, as many steppe dynasties were absorbed by the lands they took.

### 17.3 Cultural Identity

**Cultural Identity** (0–100, starts at 100) measures how far the people still know themselves as one people.

| Identity | Label |
|---|---|
| 70–100 | Unbroken |
| 40–69 | Strained |
| 15–39 | Fading |
| 0–14 | Nearly lost |

It falls by 3 per turn under foreign rule and through choices that give up language, faith or customs. In freedom it recovers by 1.5 per turn (0.5 on a reservation). **At 0 the people are absorbed** and the game ends (§16.1).

### 17.4 Losing land to newcomers

When a neighbour is far ahead in technology, its settlers press on the frontier. This chain is modelled on the experience of the Native nations of North America, retold for a fictional people.

| Event | Era | What happens |
|---|---|---|
| *Settlers on the frontier* | Medieval–Industrial | Sign a treaty and give up the frontier, resist with arms, learn their ways, or move inland. |
| *The treaty is broken* | Medieval–Atomic | Appeal to their courts, fight for the treaty line, or accept a smaller homeland. |
| *The long road* | Medieval–Atomic | Forced removal: go and keep the people together, refuse, or petition the wider world. |
| *Schools far from home* | Enlightenment–Atomic | Children taken to distant schools: hide them, let them go, or protest. Identity suffers. |
| *The land claims* | Atomic–AI | Pursue the claims to the end, or settle for compensation. Some land can return. |

Losing land this way (*dispossession*) can leave the people on a **reservation**: carrying capacity ×0.7 and slower recovery of identity. Ordinary defeats in war do not create a reservation.

### 17.5 Forced opening

A closed country can be forced open, as Japan and Qing China were in the nineteenth century.

- **Closing the country.** The decision *Foreign ships and foreign gods* (Medieval–Enlightenment) offers to close the country, trade through one licensed port only, or open all ports. Closing gives Stability and protects identity, but slows technology.
- **Ships of iron at the harbour** (Enlightenment–Industrial, only for a closed country or one with a single licensed port): open the ports, refuse and fire on them, or stall with endless talks.
- **Change or perish** follows: remake the country from top to bottom, borrow their machines and keep our ways, or return to the old ways.
- **A trade in poison** may follow: ban it and burn the stocks, legalise and tax it, or let it be.
- **Unequal treaties** lower Prosperity until they are revised (*Equal at last*), at the latest in the Atomic Age.

---

## 18. Dynasties & Social Order

### 18.1 The dynastic cycle

Kingdoms and empires rise and decay. Over generations, land gathers into fewer hands and offices are bought and sold, until the dynasty loses the right to rule. The Chinese call this the loss of the **Mandate of Heaven**; the same pattern appears in Egypt, Rome and the Mughal empire.

**Decay** (0–100) tracks this. It applies only to systems ruled by a hereditary dynasty: Early Monarchy, Early Empire, Bureaucratic Empire, Nomadic Khanate, Feudal Monarchy, Divine-right Monarchy, Absolute Monarchy and Colonial Empire. Under any other system decay falls by 2 per turn.

| Decay | Label | Effect |
|---|---|---|
| 0–44 | Healthy | — |
| 45–64 | Strained | Event *Land in a few hands*: land reform, tax the great estates, or leave it be |
| 65–84 | Corrupt | Event *A corrupt court*: purge the officials, choose officials by examination, or look the other way |
| 85–100 | Crumbling | Event *Heaven withdraws its favour* (see below) |

**Growth per turn** (from the Bronze Age): 2.5 for absolute monarchies and empires, 2.0 for other dynasties; plus 0.6 under inequality, 0.12 per land above 3, 0.5 per point of overreach, and 0.3 when Prosperity is below 0.8. Choices such as land reform and examinations lower it. High decay lowers Stability, Prosperity and military strength, and makes famines, peasant revolts and succession crises worse. Entering a new dynastic system after the Neolithic cuts decay by 15, and a Dark Age resets it to at most 20.

**Heaven withdraws its favour** offers four ways out:

1. A rebel leader founds a new dynasty (decay resets; the cycle starts again).
2. The rebels build a new government: a republic (the cycle ends).
3. Crush the rebels and hold the throne (costly; decay stays high).
4. Invite outside strongmen to restore order (risk of foreign rule).

### 18.2 Revolution

The *Revolution* event (Medieval–Information) lets the player choose what comes next: **build a republic** (a Republic, Parliamentary Republic or Liberal Democracy, depending on the era), **crown a new dynasty** (kingdoms and empires only), or **let the generals take over**.

### 18.3 Social order

A society can be **flat** or **many-layered**. Whether a ranked society is harmonious or torn by class struggle depends on whether people accept the order. Social order is shaped by the government, the type of religion and the ideas a people holds, not by geography.

**Social order** (0–100) drifts each turn 10% of the way toward a target:

- **Government:** from 5 (Kin Band, Egalitarian Assembly) to 80 (Divine-right Monarchy, Charter Company Directorate).
- **Religion type:** polytheism +8 (a priestly class), monotheism +2 (all equal before God, but with a clergy), pantheism −6.
- **Ideas:** each idea that builds rank (Confucianism, Neo-Confucianism, divine right, divine kingship, chivalry, conservatism, Platonism, social Darwinism) adds 6, up to 3; each idea of equality (Mohism, social contract, liberalism, republicanism, utopian socialism, Marxism, anarchism, feminism, civil rights, social democracy) subtracts 6, up to 3.
- **Traits** such as a slave economy, a warrior elite or rigid orders raise it; egalitarian bands, the commons, open ranks, welfare and unions lower it.

**Acceptance** (0–95%) is how far people accept the order. It starts at 35% and rises with religious zeal, ideas of order, the rule of law, ways to rise by talent (examinations, open ranks), citizenship, mass schooling and good times; ideas of equality and hard times lower it.

**Tension** = Social order × (1 − Acceptance).

| | Effect |
|---|---|
| High social order | Military +, research − |
| Flat society | Research slightly faster, military slightly weaker |
| High tension | Stability target −; peasant revolts, strikes and slave revolts more likely |

New events: *Those below rise against those above* (grant rights, open the ranks to talent, or crush the unrest), *Birth decides everything* (write the orders into sacred law, or keep some doors open), and *Shared fields, shared decisions* (keep it this way, or let able families rise).

---

## 19. Fragmentation & Kin

Peoples split. Early bands divide when they grow too large; feudal lords become kings in their own right; distant provinces drift away from the capital. A breakaway part becomes a **kin neighbour** and, over time, a separate people.

### 19.1 How kin neighbours form

| Era | Cause | Event or decision |
|---|---|---|
| Paleolithic–Bronze | Clans quarrel, or the band grows too large (population above 110) | *The clans quarrel* (let them go, hold a council of all clans, or drive them out); *The band has grown too large* (split into two bands, form an assembly, or let the elders hold court) |
| Classical–Industrial | Feudal lords grow too strong | *The lords defy the crown* (royal marriages, a royal army, or let them keep their taxes); *A duchy breaks away* when lords' loyalty reaches 15 |
| Classical–Information | Governors rule like kings | *Governors who rule like kings* (recall and rotate, give the provinces more say, or let the far provinces go) |
| Any | Overreach with Stability below 30 | A province breaks away (§17.1) |
| AI (Endless) | Space colonies declare independence | §20.4 |

At most **two kin neighbours** exist at a time. A further split joins the closest existing kin instead.

**Lords' loyalty** (Feudal Monarchy only) starts at 70 and falls each turn by 2.5 + 0.03 × decay + overreach (a standing army slows it). Disloyal lords weaken the army.

### 19.2 Kinship and reunion

Each kin neighbour has **kinship** (starting at 100) and a relationship like any rival (§9.4).

- Kinship falls by 2 per turn if the relationship is Cooperative, 3 if Neutral or Competitive, and 4 if Irreconcilable. Space kin drift twice as fast.
- While kinship is 30 or more, the neighbour is named for its direction: the *Northern*, *River*, *Hill*, *Western*, *Coast* or *Eastern Kin* (the *Martian Kin* and *Star Kin* in space).
- Below 30 they become an independent people with a name of their own.
- While kinship is 50 or more, *One people again?* can appear: unite the ruling families by marriage, propose a union of equals, bring them back by force, or let them go their own way. Reunion returns land and people.

---

## 20. Endless Mode: The Frontier

### 20.1 Entering the Frontier

After victory, the chronicle shows a preview of the Frontier: "Beyond the AI Age lies the Frontier." It lists 16 new technologies, colonies on other worlds and who governs them, a union of the home world, children born under another sky, and perhaps an answer from the stars. **Continue to the Frontier** keeps the same civilization playing in the AI Age; **Return to title** ends the game.

### 20.2 Frontier technologies

Sixteen technologies, researched only in Endless mode, each costing 6 times a normal technology (a Frontier tree takes about 34 turns): Artificial General Intelligence, Molecular Nanofabrication, Fusion Grid, Atmospheric Carbon Capture, Automated Vertical Farms, Synthetic Biology, Ageless Medicine, Planetary Rewilding, Mind Uploading, Space Elevator, Lunar Industry, Orbital Habitats, Mars Colony, Fusion Drive, Terraforming and Interstellar Probe.

The Technology tab lists every technology still to discover, and whether it can be researched now or what it still needs.

### 20.3 The space storyline

From the Atomic Age, a chain of space events can appear: satellites, *Footprints on the Moon*, *The launch that failed*, *An eye above the sky* (space telescope), *A house in the sky* (space station) and *A world like ours* (a habitable exoplanet). *A signal from the stars* can be answered, listened to in silence or kept secret, and may lead to *They answered* and *Visitors*. In Endless mode come *Mountains of metal* (asteroid mining), *Born on another world*, *The long voyage* (colony ship) and *Planetfall*. Space events are 1.5 times as frequent in Endless mode.

### 20.4 Governing the colonies

Orbital Habitats and the Mars Colony each add a colony to the realm and bring the decision **Who governs the colonies?**:

| Choice | System | Independence pressure per turn |
|---|---|---|
| An Interplanetary Federation of equal worlds | Interplanetary Federation | +1 |
| Let the companies that built them run them | Charter Company Directorate | +4 |
| Put the life-support engineers in charge | Habitat Technocracy | +2 |
| Rule them directly from home | (current system) | +6 |

Light-speed delay makes rule from home ever harder. A Planetary Union (§20.5) adds +2 per turn. At 30, **The colonies declare independence**: let them go in friendship, offer them an equal seat in a federation, or blockade their supply ships. Independent colonies become the **Martian Kin**; the colony ship's settlers become the **Star Kin**, governed by a Generation-ship Council.

### 20.5 The Planetary Union

Once there are two or more space colonies or a space kin people, the nations of the home world look alike by comparison. **One world, many worlds** offers to lead the union (friendly nations merge into yours, bringing land and people), join as an equal member (more stable), or stay sovereign.

| System | Strengths | Weaknesses / risks |
|---|---|---|
| **Interplanetary Federation** | Stability +, research + | Slow consensus across light-minutes |
| **Charter Company Directorate** | Prosperity ++ | Stability −; colonists resent company rule |
| **Habitat Technocracy** | Research ++, Stability + | Rank by expertise |
| **Generation-ship Council** | Stability ++ | Only for a ship or a new colony |
| **Planetary Union** | Stability ++, research + | Sovereignty debates |

---

## 21. Sample Playthrough (excerpt)

> **Start:** Coastal Estuary (E5) · Plate boundary (G2) · Oceanic climate (C8). Population 40.
>
> **Turn 1 — Decision 1:** *Fishing & Shoreline Foraging.* → P +5%; Navigation ×1.5; Tag *Water People I*.
> **Event:** *A whale beaches at the river mouth.* Food +; Stability +5.
>
> **Turn 2 — Decision 2:** *Council of elders.* → Stability +10; Tag *Elder Wisdom*.
> **Event:** *Earthquake.* Minor losses (P −2%) — huts are light and easily rebuilt.
>
> **Turn 3 — Decision 5:** *Strangers arrive by raft.* Player chooses *Exchange gifts.* → **Barter +150** (E = 250). Hidden roll: disease exchange.
> **Event (delayed):** *A cough spreads from the strangers' camp.* P −8%; Medicine RP +; Tag *Coughing Season Survivors*.
>
> **Turn 6 — Neolithic trigger:** *Jade ornaments* traded from the strangers inspire local polishing → **Neolithic Age begins.**
>
> **Turn 9 — Decision N4 (Taming the water):** not offered — the climate is wet; instead *N2 Crops* offers wheat/barley. *Water People II* unlocks "Fish ponds and salt pans" as a special option.
>
> **Turn 14 — Event:** *Tsunami.* Coastal villages destroyed (P −18%). Response: *Move the villages to the terraces.* Tag *Wave-wary*: future tsunami damage −40%; Construction RP +.
>
> *…the ripple from Turn 1 (fishing) leads to sailboats in the Bronze Age, an early merchant republic in the Medieval era, and — 50 turns later — a navy that decides an Industrial-age war.*

---

## 22. Design Decisions

| # | Topic | Decision |
|---|---|---|
| 1 | Political Index | Institutional milestones × Stability factor, mirroring the Economy Index (§3.4, §12.2). |
| 2 | Overseas expansion | Keep Overseas Colonization (+400). Add **Overseas Trade Network** at the same value (+400), which also gives Stability +10 and the *Commercial Treaties & Consulates* institution (§7.5, §11). |
| 3 | Rivals | Rivals are **event actors** with a short profile, not simulated civilizations. Humanitas stays strategic; there is no tactical layer (§9.4, §15). |
| 4 | Dark Age | The era never goes backwards. Technologies are **shelved (dormant)**, not lost, and are all restored at once when conditions allow (§16.1). |
| 5 | Rival's bomb | Does **not** move the player into the Atomic Age. It is an existential threat that can end the civilization (§4, §9.4.2). |
| 6 | Scoring | **No total score.** P, T, E, G are parameters only. Victory = reaching the AI Age (§16). |
| 7 | Names | Political systems, philosophies and ideologies use real names. Religions are fictional and typed as monotheism, polytheism, pantheism or non-theistic; monotheism has the strongest religious zeal (§13). |
| 8 | Languages | English, Simplified Chinese (简体中文), Traditional Chinese (繁體中文). All game text is written for localization from the start. |
| 9 | Game length | About 55–80 turns (1–2 hours) for a game that reaches the AI Age. The actual length depends on how far the civilization survives. |

### 22.1 Review Round 2

| Topic | Decision |
|---|---|
| Religious Zeal | Monotheism +5 per turn once it appears; other religions drift −2 to +2 per turn at random. Zeal ≥ 80 can provoke religious war (30% / 60% / 100% per turn by band). Some ideas lower Zeal slowly or suddenly; others raise it fast (§13.3.1). |
| Dormant technologies | No timer. Restored all at once by the next breakthrough (any technology of the shelved era or later, usually by chance event) or by rediscovery of the classics (§16.1). |
| Nuclear race | Same-era rival: 50% chance to build the bomb first. Rival one era behind: 5% chance (a scientist discovers fission) — it builds the bomb and jumps straight into the Atomic Age (§9.4.2). |

### 22.2 Review Round 3

| Topic | Decision |
|---|---|
| Rival relationships | Three states: *Cooperative*, *Competitive*, *Irreconcilable* (§9.4); extended to four in Round 4. |
| Nuclear rival behaviour | Only an *Irreconcilable* rival issues a Nuclear Ultimatum. A *Competitive* rival uses nuclear deterrence. A *Cooperative* rival invites the player under its nuclear umbrella (§9.4.2). |
| Overseas Trade Network | The institutional bonus of +150 is confirmed. |
| Zeal modifiers | The values in §13.3.1 are adopted as first-pass numbers, to be tuned in playtesting. |

### 22.3 Review Round 4

| Topic | Decision |
|---|---|
| Rival relationships | Four states: *Cooperative*, *Neutral*, *Competitive*, *Irreconcilable*. |
| Neutral nuclear rival | Co-opetition: nuclear deterrence plus an invitation to its nuclear umbrella. Accepting ends the deterrence penalties and moves the relationship to *Cooperative*. |

### 22.4 Review Round 5

| Topic | Decision |
|---|---|
| Ecology | A fifth parameter, **Ecology (N)**, 0–100. Natural recovery, an era footprint, population overshoot, choices, ideas and events move it. Its level changes food, carrying capacity, disaster and epidemic chances, Prosperity and Stability; at 0 for 3 turns it causes an Ecological Collapse (§3.5). Three restoration decisions were added. |

### 22.5 Review Round 6

Applied in game versions 0.2–0.9. These forces shaped the histories of Babylon, Egypt, India, China, Britain, Japan and the Native nations of North America but were missing from v0.6.

| Topic | Decision |
|---|---|
| Realm | Land is a count of lands, not a map. Settling and conquest enlarge it; governing capacity grows with era, institutions and roads; overreach lowers Stability and Prosperity and can cause breakaways (§17.1). |
| Absorption | Conquered peoples face a foreign dynasty, the conquerors' faith and a fading language. Cultural Identity at 0 ends the game; the conquerors can also be absorbed (§17.2–17.3). |
| Land loss | Settlers, broken treaties, forced removal and distant schools, with land claims in modern times (§17.4). |
| Forced opening | A closed country can be forced open, then chooses how to modernize; drug trade and unequal treaties may follow (§17.5). |
| Dynastic cycle | Only kingdoms and empires decay. Revolution and the loss of the Mandate let the player choose a new dynasty or a new kind of government (§18.1–18.2). |
| Social order | Shaped by government, religion type and ideas, not geography. Acceptance decides harmony or class struggle (§18.3). The extra systems lengthen a game by about 1.5 turns, which is acceptable. |
| Fragmentation | Clans, feudal lords and provinces can break away as kin neighbours, at most two at a time; kinship fades, and reunion is possible while it is high (§19). |
| Space age | Four colonial governments plus the Planetary Union; light-speed delay drives colonial independence; space kin drift twice as fast (§20.4–20.5). |
| Endless mode | Advertised on the victory chronicle as *Continue to the Frontier*; Frontier technologies cost 6× (not 10×) and space events are 1.5× as frequent (§20). |
| Platforms | Web (installable PWA), Android APK with an update check, and a Google Play build without the update check or analytics. |

### 22.6 Open items

None at design level. Remaining work is numeric tuning in playtesting.

---

## 23. Appendix: Notation & Glossary

| Term | Meaning |
|---|---|
| **P** | Population (headcount) |
| **T** | Technology Index — sum of the values of known technologies |
| **E** | Economy Index — milestone points × Prosperity |
| **G** | Political Index — institutional points × Stability factor |
| **N** | Ecology — 0–100 health of land, water and wildlife (§3.5) |
| **Religious Zeal** | 0–100 meter of religious fervour (§13.3.1) |
| **Relationship** | A rival's stance toward the player: Cooperative, Neutral, Competitive or Irreconcilable (§9.4) |
| **Dormant technology** | A shelved technology during a Dark Age; restored all at once on recovery |
| **Realm** | Number of lands the people hold; **overreach** is lands beyond governing capacity (§17.1) |
| **Cultural Identity** | 0–100; the people are absorbed at 0 (§17.3) |
| **Decay** | 0–100 dynastic decay of a kingdom or empire (§18.1) |
| **Social order / Tension** | How ranked a society is, and how much of that rank is resented (§18.3) |
| **Kin / Kinship** | A neighbour that broke away from the player's people, and how close it still is (§19) |
| **Lords' loyalty** | 0–100 loyalty of feudal lords to the crown (§19.1) |
| **Independence pressure** | Pressure for space colonies to break away (§20.4) |
| **Frontier** | The Endless-mode technologies and space storyline after victory (§20) |
| **Stability (Stab)** | 0–100 meter of internal order |
| **Prosperity (Prosp)** | 0.5–1.5 economic multiplier |
| **RP** | Research Points |
| **Branch** | Research category (Weapons, Tools, Agriculture, Construction, Medicine, Navigation, Knowledge, Energy, Information) |
| **Tag** | A lasting trait, levels I–III |
| **Ripple** | Any effect that persists or appears later as a result of a choice |
| **Milestone event** | An event that starts a new era |
| **Endogenous / exogenous epidemic** | Disease arising inside the civilization / brought in from outside |
| **Anachronism guard** | Rules that prevent technologies or ideas from appearing impossibly early |
| **●●● / ●● / ● / ·** | High / medium / low / none |
| **★** | Era-trigger technology |
| **✚** | Proposed extension (not in the original concept) |

**Figures in this package**

| File | Content |
|---|---|
| fig01_core_loop.png | Core game loop |
| fig02_parameter_web.png | Interactions between the five parameters |
| fig03_era_timeline.png | Era timeline with milestone events and technology values |
| fig04_env_climate_matrix.png | Environment × climate compatibility |
| fig05_hazard_matrix.png | Base hazard likelihood by environment |
| fig06_dawn_choice_tree.png | Decision 1 and its long-term ripples |
| fig07_event_generation.png | Event generation pipeline |
| fig08_tech_index.png | Technology value per era and cumulative index |
| fig09_economy_milestones.png | Economy milestones |
| fig10_political_systems.png | Political systems availability by era |
| fig12_religion_types.png | Religious Zeal over time: three example paths |
| fig13_ecology.png | Ecology levels and three example paths |
| fig11_life_expectancy.png | Life expectancy and ageing threshold |
