# Humanitas · 人类文明

Guide a single people from a band of a few dozen hunter-gatherers to a civilization that builds artificial intelligence.

引领一个民族，从几十人的狩猎采集部落，发展成能够创造人工智能的现代文明。

A text-based civilization game built from the Humanitas Game Design Document v0.6. Plain HTML, CSS and JavaScript; no build step. Saves are kept in the browser (localStorage) and can be exported to and imported from a file.

一款依据《Humanitas 游戏设计文档 v0.6》制作的文字文明游戏，使用纯 HTML、CSS 和 JavaScript，无需构建。存档保存在浏览器里（localStorage），也可以导出成文件或从文件导入。

## Structure · 文件结构

- `index.html`, `style.css`, `favicon.svg`, `privacy.html` – the page, styles, icon and privacy policy
- `index.html`、`style.css`、`favicon.svg`、`privacy.html` – 网页、样式、图标和隐私政策
- `manifest.webmanifest`, `sw.js`, `js/pwa.js`, `icons/` – web app (PWA) install and offline cache, and the "Install app" link
- `manifest.webmanifest`、`sw.js`、`js/pwa.js`、`icons/` – 网页应用（PWA）安装与离线缓存，以及「安装 App」链接
- `android/` – Android app (WebView wrapper); `play-store/` – Google Play assets
- `android/` – 安卓 App（WebView 外壳）；`play-store/` – Google Play 上架素材
- `js/i18n.js` – localization core and UI strings (English, 简体中文; 繁體中文 is generated)
- `js/i18n.js` – 多语言核心与界面文字（英文、简体中文；繁体中文自动生成）
- `js/data-world.js` – eras, environments, climates, geology, technologies, milestones, institutions, political systems, ideas, religions
- `js/data-world.js` – 时代、环境、气候、地质、科技、里程碑、制度、政体、思想、宗教
- `js/data-tags.js` – lasting traits (Tags)
- `js/data-tags.js` – 长久特质
- `js/data-decisions.js` – the decision catalogue
- `js/data-decisions.js` – 抉择列表
- `js/data-events.js` – the random event library
- `js/data-events.js` – 随机事件库
- `js/engine.js` – simulation and turn flow
- `js/engine.js` – 模拟与回合流程
- `js/storage.js` – saves, settings, export/import
- `js/storage.js` – 存档、设置、导出与导入
- `js/ui.js` – screens and menus
- `js/ui.js` – 画面与菜单
- `js/music.js` – background music (`music/bgm.mp3`, the same track as ELAdventure)
- `js/music.js` – 背景音乐（`music/bgm.mp3`，与 ELAdventure 相同）
- `js/lang-tw.js` – generated Traditional Chinese table
- `js/lang-tw.js` – 自动生成的繁体中文对照表
- `img/` – illustrations, named by their code in the image list (A brand, B era banners, C environments, D icons, E first-choice cards, F era milestones, G–K events, J endings)
- `img/` – 插图，按图片清单中的编号命名（A 品牌、B 时代横幅、C 环境、D 图标、E 首个抉择卡片、F 时代里程碑、G–K 事件、J 结局）

## Android app · 安卓 App

Download `Humanitas.apk` from the [apk-latest release](https://github.com/MrWengKB/Humanitas/releases/tag/apk-latest) and open it on an Android phone (allow installs from unknown sources). The game is bundled in the app and plays offline. At launch the APK checks for a newer build and shows its update notes; you choose to install or ignore it.

从 [apk-latest 发布页](https://github.com/MrWengKB/Humanitas/releases/tag/apk-latest) 下载 `Humanitas.apk`，在安卓手机上打开安装（需要允许安装未知来源应用）。游戏打包在 App 里，离线也能玩。APK 启动时会检查有没有更新的版本并显示更新内容，由你决定安装或忽略。

Adding a new `# What's new · 更新内容 vX.Y.Z` entry at the top of `version-history.md` and pushing to main makes GitHub Actions build two versions:

在 `version-history.md` 顶部加上新的 `# What's new · 更新内容 vX.Y.Z` 条目并推送到 main，GitHub Actions 就会构建两个版本：

- `Humanitas.apk` (direct): with the update check and Google Analytics.
- `Humanitas.apk`（direct）：包含更新检查和 Google Analytics。
- `Humanitas.aab` (play): for Google Play, with no update check and no Google Analytics.
- `Humanitas.aab`（play）：用于 Google Play，不含更新检查和 Google Analytics。

Both are signed with the upload key in the repository secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`. Store assets and Play listing instructions are in `play-store/`, and the privacy policy is `privacy.html`.

两者都用仓库密钥 `ANDROID_KEYSTORE_BASE64`、`ANDROID_KEYSTORE_PASSWORD`、`ANDROID_KEY_ALIAS` 和 `ANDROID_KEY_PASSWORD` 中的上传密钥签名。商店素材和 Play 上架说明在 `play-store/`，隐私政策是 `privacy.html`。
