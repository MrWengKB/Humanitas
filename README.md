# Humanitas

Guide a single people from a band of a few dozen hunter-gatherers to a civilization that builds artificial intelligence. 引领一个民族，从几十人的狩猎采集部落，发展成能够创造人工智能的现代文明。

A text-based civilization game built from the Humanitas Game Design Document v0.6. Plain HTML, CSS and JavaScript; no build step. Saves are kept in the browser (localStorage) and can be exported to and imported from a file.

## Structure

- `index.html`, `style.css`, `favicon.svg`, `privacy.html`
- `manifest.webmanifest`, `sw.js`, `js/pwa.js`, `icons/` – web app (PWA) install and offline cache, and the "Install app" link
- `android/` – Android app (WebView wrapper) and `play-store/` – Google Play assets
- `js/i18n.js` – localization core and UI strings (English, 简体中文; 繁體中文 is generated)
- `js/data-world.js` – eras, environments, climates, geology, technologies, milestones, institutions, political systems, ideas, religions
- `js/data-tags.js` – lasting traits (Tags)
- `js/data-decisions.js` – the decision catalogue
- `js/data-events.js` – the random event library
- `js/engine.js` – simulation and turn flow
- `js/storage.js` – saves, settings, export/import
- `js/ui.js` – screens and menus
- `js/music.js` – background music (`music/bgm.mp3`, the same track as ELAdventure)
- `js/lang-tw.js` – generated Traditional Chinese table
- `img/` – illustrations, named by their code in the image list (A brand, B era banners, C environments, D icons, E first-choice cards, F era milestones, G–I events, J endings)

## Android app

Download `Humanitas.apk` from the [apk-latest release](https://github.com/MrWengKB/Humanitas/releases/tag/apk-latest) and open it on an Android phone (allow installs from unknown sources). The game is bundled in the app and plays offline. At launch the APK checks for a newer build and shows its update notes; you choose to install or ignore it.

Adding a new `# 更新内容 vX.Y.Z` entry at the top of `version-history.md` and pushing to main makes GitHub Actions build two versions:

- `Humanitas.apk` (direct): with the update check and Google Analytics.
- `Humanitas.aab` (play): for Google Play, with no update check and no Google Analytics.

Both are signed with the upload key in the repository secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`. Store assets and Play listing instructions are in `play-store/`, and the privacy policy is `privacy.html`.

## Adding images

Drop a file named by its code into the matching folder, e.g. `img/events/H02.webp`. Any illustration that is missing shows a painted placeholder, so new images appear as soon as they are added.

## Editing text

Every string is written as `L('English', '简体中文')`. After changing Chinese text, regenerate Traditional Chinese:

```
pip install opencc-python-reimplemented
node tools/build-tw.js
```
