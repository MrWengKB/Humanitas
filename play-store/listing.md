# Humanitas 上架 Google Play 指南

## 1. 要上传的文件

| 项目 | 文件 | 规格 |
|---|---|---|
| App bundle | Releases 页面 `apk-latest` 里的 `Humanitas.aab` | play 版本，不含更新检查和 Google Analytics |
| 应用图标 | `play-store/icon-512.png` | 512×512 PNG |
| 置顶大图 | `play-store/feature-graphic.png` | 1024×500 PNG |
| 手机截图（英文） | `play-store/screenshots/en-1-title.png` 至 `en-5-chronicle.png` | 1080×1920，5 张 |
| 手机截图（简体中文） | `play-store/screenshots/zh-1-title.png` 至 `zh-5-chronicle.png` | 1080×1920，5 张，放在 zh-CN 语言的商店资料里 |

## 2. 商店资料

### English (en-US, default)

**App name** (max 30): `Humanitas`

**Short description** (max 80):

```
Guide one people from a band of hunters to the first thinking machine.
```

**Full description** (max 4000):

```
From the first fire to the first thinking machine.

Humanitas is a text-based civilization game. You guide a single people from a band of a few dozen hunter-gatherers, through ten ages of history, to a civilization that builds artificial intelligence.

Every turn brings a decision and the events that follow from it. Settle the river or keep moving. Raise a priesthood, a parliament or a dynasty. Trade, conquer or close your borders. Each choice leaves lasting traits on your people, and history pushes back with famines, plagues, revolutions, foreign ships and rivals of your own kin.

• Ten ages, from the Stone Age to the AI Age, each with its own painted scenes
• Hundreds of decisions and events drawn from real history, retold as a fictional people's story
• Governments from chiefdoms and empires to republics and planetary unions
• Realm size, cultural identity, dynastic decay and social hierarchy that shift with your choices
• Rival peoples, and kin who break away and drift into nations of their own
• A chronicle of your civilization at the end of every game
• Endless mode: after victory, continue to the Frontier, with colonies on other worlds and perhaps an answer from the stars
• English, Simplified Chinese and Traditional Chinese
• No account, no ads, plays offline; saves stay on your device and can be exported to a file
```

### 简体中文 (zh-CN)

**应用名称**：`人类文明 Humanitas`

**简短说明**：

```
引领一个民族，从狩猎采集部落走到第一台会思考的机器。
```

**完整说明**：

```
从第一堆篝火，到第一台会思考的机器。

《人类文明》是一款文字文明游戏。你将引领一个民族，从几十人的狩猎采集部落出发，走过十个时代，发展成能够创造人工智能的文明。

每个回合都有一个抉择，以及随之而来的事件。定居河畔还是继续迁徙？建立祭司阶层、议会还是王朝？贸易、征服还是闭关锁国？每个选择都会在你的民族身上留下长久的特质，而历史也会以饥荒、瘟疫、革命、外国舰队和同族分裂回应你。

• 十个时代，从石器时代到 AI 时代，每个时代都有手绘风格的场景
• 数百个取材自真实历史的抉择和事件，化作一个虚构民族的故事
• 从酋邦、帝国到共和国、行星联盟的各种政体
• 疆域大小、文化认同、王朝腐朽和社会阶层，随你的选择而变化
• 敌对民族，以及分离出去、逐渐自成一国的同族
• 每局结束时为你的文明写下编年史
• 无尽模式：胜利后继续前往前沿，在其他星球建立殖民地，也许还会收到来自群星的回应
• 支持英文、简体中文和繁体中文
• 无需注册，没有广告，可离线游玩；存档保存在你的设备上，也可以导出成文件
```

## 3. 应用内容（Play Console「政策 › 应用内容」）

- **隐私权政策网址**：`https://mrwengkb.github.io/Humanitas/privacy.html`
- **广告**：不含广告
- **应用访问权限**：所有功能都无需特殊权限或登录
- **目标受众**：13 岁及以上（游戏涉及战争、奴隶起义、殖民等历史题材，建议不选儿童年龄段，以免触发「家庭」政策要求）
- **内容分级问卷**：类别选「游戏」；暴力选「有，仅文字描述/不写实」，其余（性、粗话、毒品、赌博、用户互动、分享位置、数字购买）都选「否」。游戏里的「毒品贸易」事件只是历史叙述，不涉及使用毒品
- **数据安全**：
  - 是否收集或分享用户数据：**否**（Play 版本不含 Google Analytics）
  - 数据是否加密传输：是（所有网络请求都是 HTTPS）
  - 用户能否要求删除数据：不适用（不收集数据；卸载即删除本机存档）
- **新闻应用 / 政府应用 / 金融功能 / 健康**：都选「否」

## 4. 商店设置

- **应用类别**：游戏 › 策略（Strategy）
- **标签**：Strategy, Simulation, Text-based
- **联系电邮**：用你的开发者电邮
- **网站**：`https://mrwengkb.github.io/Humanitas/`

## 5. 发布步骤

1. 在 Play Console 新建应用，名称 Humanitas，类型「游戏」，免费。
2. 「测试 › 内部测试」新建版本，上传 `Humanitas.aab`，使用 Play 应用签名（Play App Signing）。
3. 填好第 2、3、4 节的资料，上传图标、置顶大图和截图。
4. 个人开发者账号需要先完成「封闭测试」（至少 12 位测试者连续 14 天）才能申请正式发布。
5. 以后每次在 `version-history.md` 顶部加新版本并推送到 main，GitHub Actions 会自动重新构建，到 Releases 页面下载新的 `Humanitas.aab` 上传即可。版本代码就是构建编号，每次都会自动递增。
