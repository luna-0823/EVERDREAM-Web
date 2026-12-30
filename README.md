# EVERDREAM — The Kingdom of Endless Play

A zero-cost bilingual browser game collection hosted on GitHub Pages.

## Play
https://luna-0823.github.io/EVERDREAM-Web/

## Genre classification
- **Puzzle:** Crystal Sudoku, Arcane 2048, Memory Match
- **Simulation:** Dream Farm
- **Adventure:** Starlight Journey
- **Creative dress-up:** Starmoon Atelier
- **Mystery:** Midnight Case
- **Strategy board games:** Skybound Flight, Royal Board Hall
- **Reaction arcade:** Quick Reflex
- **Word games:** Word Oracle
- **Music rhythm:** Rhythm Stars
- **Local party:** Wonder Party

## Open-source integration
GitHub Actions downloads pinned upstream commits and stages them under `vendor/` before publishing. The source/license manifest is in `licenses/THIRD-PARTY-NOTICES.md`.

The integrated set includes:
- Chinese Ludo — complete 2–4 player local board and traditional rules.
- Pixel Arcade — Sudoku, 2048, Memory, Reversi, Reaction and Wordle modules.
- Starlit Haven — floating-island farm simulation.
- QuestJS — browser interactive-fiction engine and example.
- DollMaker — canvas dress-up game.
- Midnight Mystery — clue-driven browser mystery.
- Rhythm game — MIT code with third-party soundtrack removed and replaced by an original timing chart.
- BASTA — local multiplayer word-category party game.

All sources are pinned to commits. No paid APIs, servers, accounts or purchased assets are used. Some upstream games use free public CDNs and require internet access.

## Known limitations
- Chinese Ludo upstream supports 2–4 local players; the upstream project does not include AI yet.
- Some imported game content is English-only. EVERDREAM's launcher and game-shell controls support Chinese/English; upstream game-language support varies.
- Imported games run in isolated frames to prevent CSS and JavaScript collisions.
