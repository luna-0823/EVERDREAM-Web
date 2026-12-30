# EVERDREAM Third-Party Notices

EVERDREAM fetches the following open-source games during GitHub Pages deployment. Every source is pinned to a commit SHA. Original license files are retained under the corresponding deployed `vendor/<project>/` directory.

| EVERDREAM titles | Upstream project | Pinned commit | License | Integration notes |
|---|---|---|---|---|
| Skybound Flight | https://github.com/netmanfisher/chinese-ludo | 0e5291fea3da2177744c9a07c6afdba1ef3a92bf | MIT | Complete 2–4 player board. EVERDREAM adds an optional local heuristic AI opponent, shared-language initialization/message bridge, and responsive board coordinate scaling. |
| Crystal Sudoku, Arcane 2048, Memory Match, Royal Reversi, Quick Reflex, Word Oracle | https://github.com/HossamBalaha/Pixel-Arcade | 13aa3a0bcaadf2babe2d853faea4fd8829c68a38 | MIT | Shared game runtime. Reversi includes a positional AI opponent. |
| Dream Farm | https://github.com/ZhuangHT-1201/starlit-haven | db57b44c75ebc3e8bd7afe53fa308d46d785e60a | MIT | Floating-island farming and management game; browser local saves. |
| Starlight Journey | https://github.com/ThePix/QuestJS | 72fef6a7315b2d977d8b4f57c358a11ba85d765a | MIT | QuestJS browser interactive-fiction engine with upstream example adventure. |
| Starmoon Atelier | https://github.com/wolfderechter/DollMaker | 4fd5adcf48640e238401bb2b4dd75c3702be644c | MIT | Dress-up canvas, drag/drop, local saves and export. |
| Midnight Case | https://github.com/Nawab-AS/murder-mystery | 322c5eac920df1642edfae8fb9fc9619161a2708 | MIT | Browser mystery game with branching investigation. |
| Rhythm Stars | https://github.com/ChloeLiang/rhythm-game | 4995fbf1573f0dbdfac00bfe99c18523b610f24d | MIT (code) | Third-party soundtrack and upstream song chart excluded; deployment uses an original generated timing chart. |
| Wonder Party | https://github.com/NullLabTests/basta-game | f89f1128b4b16698625a842c9cec6f6e0b437b0a | MIT | Local multiplayer BASTA / Scattergories word-category party game. |

## Canonical realm mapping
- 智慧圣殿: Sudoku, 2048, Memory Match
- 月光小镇: Dream Farm
- 星辰森林: Starlight Journey
- 星月衣坊: Starmoon Atelier
- 迷雾档案馆: Midnight Case
- 王国棋院: Skybound Flight, Royal Reversi
- 闪电竞技场: Quick Reflex
- 星语图书馆: Word Oracle
- 音律殿堂: Rhythm Stars
- 欢乐嘉年华: Wonder Party

## Integration modifications
- Chinese Ludo reads the EVERDREAM language preference and accepts language updates from the game shell.
- Chinese Ludo adds a local heuristic AI opponent; no cloud AI or paid API is used.
- Chinese Ludo board and pieces scale to the available viewport.
- The game shell provides Chinese/English controls and best-effort common UI translation for upstream games; story-specific text may remain upstream language.
- Rhythm Stars' commercial soundtrack is removed and replaced with an original timing chart.
- EVERDREAM's realm launcher, mapping, game shell and responsive layout are original integration code.

## Rights
Preserve each upstream LICENSE / LICENCE file and copyright notice. A code license does not automatically license unrelated third-party media.
