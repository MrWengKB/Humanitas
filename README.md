# Humanitas

Guide a single people from a band of a few dozen hunter-gatherers to a civilization that builds artificial intelligence. 引领一个民族，从几十人的狩猎采集部落，发展成能够创造人工智能的现代文明。

A text-based civilization game built from the Humanitas Game Design Document v0.6. Plain HTML, CSS and JavaScript; no build step. Saves are kept in the browser (localStorage) and can be exported to and imported from a file.

## Structure

- `index.html`, `style.css`, `favicon.svg`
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

## Adding images

Drop a file named by its code into the matching folder, e.g. `img/events/H02.webp`. Any illustration that is missing shows a painted placeholder, so new images appear as soon as they are added.

## Editing text

Every string is written as `L('English', '简体中文')`. After changing Chinese text, regenerate Traditional Chinese:

```
pip install opencc-python-reimplemented
node tools/build-tw.js
```
