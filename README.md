# EVERDREAM — The Kingdom of Endless Play

A zero-cost bilingual browser game kingdom hosted on GitHub Pages.

## Play
https://luna-0823.github.io/EVERDREAM-Web/

## 307 games across the Ten Realms
EVERDREAM integrates the full **300-game Pixel Arcade catalogue** plus seven additional open-source games. The catalogue is loaded from the upstream manifest at build/runtime, not manually re-created as a short sample list.

| Realm | Category | Games |
|---|---|---:|
| 智慧圣殿 · Temple of Wisdom | Logic & puzzles | 77 |
| 月光小镇 · Moonlight Town | Simulation | 1 |
| 星辰森林 · Starlight Forest | Adventure | 1 |
| 星月衣坊 · Starmoon Atelier | Creative dress-up | 1 |
| 迷雾档案馆 · Mist Archive | Mystery | 1 |
| 王国棋院 · Kingdom Chess Hall | Strategy board games + Flight Chess | 58 |
| 闪电竞技场 · Lightning Arena | Arcade & reflex | 63 |
| 星语图书馆 · Starlit Library | Word + quiz | 103 |
| 音律殿堂 · Hall of Melody | Music & rhythm | 1 |
| 欢乐嘉年华 · Wonder Carnival | Local party | 1 |
| **Total** | | **307** |

The 300 Pixel Arcade games are grouped using their upstream manifest categories:
- logic: 77 → Wisdom Temple
- strategy: 57 → Kingdom Chess Hall
- arcade: 63 → Lightning Arena
- word: 57 + quiz: 46 → Starlit Library

Seven additional games fill the other realm experiences: Chinese Ludo, floating-island farm, interactive-fiction adventure, dress-up atelier, mystery investigation, rhythm challenge, and local party game. Existing games such as Sudoku, 2048, Memory, Reversi, Reaction Test and Wordle are not duplicated; they use their Pixel Arcade catalogue entries.

## Full game integration
- Pixel Arcade upstream catalogue: 300 manifest entries and 300 corresponding game scripts, pinned to a fixed commit.
- Each island has a dedicated catalogue page with search, difficulty and player-mode filters.
- Each Pixel Arcade game opens through the original upstream deep-link router inside an isolated EVERDREAM player page.
- Games marked with the upstream `ai` or `versus-ai` tags are identified in the catalogue. Flight Chess has an additional local heuristic AI opponent; Reversi keeps its upstream positional AI.
- The EVERDREAM game player includes a Chinese/English switch and a common UI translation layer. Long-form game-specific text may remain in its upstream language until individually localized.
- Layouts adapt across desktop, tablet and phone widths.

## Open-source and zero-cost policy
GitHub Actions downloads pinned upstream commits and stages the games under `vendor/` before publishing. Source commits and license notices are in `licenses/THIRD-PARTY-NOTICES.md`.

No paid API, server, account or purchased asset is required. Some upstream mini-games use free public data endpoints or public CDNs and therefore need an internet connection.

## Build verification
The Pages workflow verifies:
- the Pixel Arcade catalogue contains exactly 300 entries;
- category totals match 77 logic, 57 word, 63 arcade, 57 strategy and 46 quiz;
- all 300 corresponding `js/games/<id>.js` modules exist;
- the ten-realm catalogue pages and game player are present;
- upstream license files are retained;
- Flight Chess AI, language and responsive-board patches pass JavaScript syntax checks.


## Unified Chinese / English language
- One shared preference key (`everdream-language`) controls the homepage, all ten realm pages, the game player, the 3D preview and embedded same-origin game pages.
- `language-runtime.js` translates visible DOM text, dynamic text updates, placeholders, titles and accessibility labels.
- The language runtime uses the free public Google Translate web endpoint for text that is not already in the selected language. No paid API key or server is required. Only visible interface/game text is sent for translation; form input values are excluded.
- The page waits for its initial visible-text translation batch before revealing the interface, avoiding a flash of the previous language.
- Translation results are cached locally in the browser.
- This is an online free-endpoint integration, not an offline translation model; the endpoint may rate-limit or change. Canvas-rendered text, text baked into images, and some game-specific content drawn outside the DOM require source-level localization and are not guaranteed by the DOM translator.
