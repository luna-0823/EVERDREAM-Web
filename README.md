# EVERDREAM — The Kingdom of Endless Play

A zero-cost bilingual browser game collection hosted on GitHub Pages.

## Play
https://luna-0823.github.io/EVERDREAM-Web/

## The Ten Realms
1. Wisdom Temple / 智慧圣殿 — Puzzle: Crystal Sudoku, Arcane 2048, Memory Match.
2. Moonlight Town / 月光小镇 — Simulation: Dream Farm.
3. Starlight Forest / 星辰森林 — Adventure: Starlight Journey.
4. Starmoon Atelier / 星月衣坊 — Creative dress-up: Starmoon Atelier.
5. Mist Archive / 迷雾档案馆 — Mystery: Midnight Case.
6. Kingdom Chess Hall / 王国棋院 — Strategy board games: Skybound Flight, Royal Reversi.
7. Lightning Arena / 闪电竞技场 — Reaction arcade: Quick Reflex.
8. Starlit Library / 星语图书馆 — Word games: Word Oracle.
9. Hall of Melody / 音律殿堂 — Music rhythm: Rhythm Stars.
10. Wonder Carnival / 欢乐嘉年华 — Local party: Wonder Party.

## AI
- Skybound Flight: optional local rule-based computer opponent added to the upstream Chinese Ludo engine. It selects moves using launch, finish and capture priorities; no paid model/API.
- Royal Reversi: reuses Pixel Arcade's existing positional AI.
- Games without opponent-style gameplay do not call a remote AI service.

## In-game language and responsive layout
- The EVERDREAM game shell has a Chinese/English switch on the game page.
- Chinese Ludo receives the selected language inside the game and has its own native language control.
- Other upstream games receive the shared language setting and a best-effort common UI translation layer. Some story-specific or long-form upstream content may remain in its original language until individually translated.
- The game shell and Ludo board are responsive for desktop and mobile layouts.

## Open-source integration
GitHub Actions downloads pinned upstream commits and stages them under `vendor/` before publishing. Licenses and source commits are listed in `licenses/THIRD-PARTY-NOTICES.md`.

No paid APIs, servers, accounts or purchased assets are used. Some upstream games use free public CDNs and require internet access.
